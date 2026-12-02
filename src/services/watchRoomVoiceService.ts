import { authService, dataService } from './index';
import { idbDelete, idbGet, idbGetAll, idbPut } from './local/indexedDb';
import { acquireSharedAudioContext, releaseSharedAudioContext } from '../utils/sharedAudioContext';
import {
  CircleDoc,
  CircleEventDoc,
  CircleMemberDoc,
  VoiceIceServerConfig,
  WatchRoomVoicePeerDoc,
  WatchRoomVoiceSignalDoc,
} from '../types';
import { lt } from '../i18n/langHelper';

export const VOICE_ROOM_MIN_PEERS = 2;
export const VOICE_ROOM_MAX_PEERS = 6;
const ICE_CONFIG_STORAGE_KEY = 'kurotube_voice_ice_config_v1';
const PEER_STALE_MS = 25_000;

export const DEFAULT_PUBLIC_STUN_URLS = [
  'stun:stun.l.google.com:19302',
  'stun:stun1.l.google.com:19302',
];

export function clamp01(val: number): number {
  if (!Number.isFinite(val)) return 1;
  return Math.max(0, Math.min(1, val));
}

/**
 * Pure non-cumulative ducking calculator.
 * Never multiplies previous ducked volumes repeatedly; always computes cleanly from baseline.
 */
export function computeEffectivePlaybackVolume(params: {
  userBaselineVolume: number;
  aiDubActive: boolean;
  voiceDuckActive: boolean;
  voiceDuckFactor?: number;
}): number {
  const base = clamp01(params.userBaselineVolume);
  const aiFactor = params.aiDubActive ? 0.2 : 1;
  const voiceFactor = params.voiceDuckActive ? clamp01(params.voiceDuckFactor ?? 0.28) : 1;
  return clamp01(Number((base * Math.min(aiFactor, voiceFactor)).toFixed(3)));
}

export function getVoiceIceConfig(): VoiceIceServerConfig {
  const globalOverride =
    typeof globalThis !== 'undefined' ? (globalThis as any).__KUROTUBE_ICE_SERVERS__ : null;
  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(ICE_CONFIG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as VoiceIceServerConfig;
        if (parsed && Array.isArray(parsed.stunUrls) && parsed.stunUrls.length > 0) {
          return parsed;
        }
      }
    } catch {}
  }
  if (globalOverride && Array.isArray(globalOverride.stunUrls)) {
    return globalOverride as VoiceIceServerConfig;
  }
  return {
    stunUrls: [...DEFAULT_PUBLIC_STUN_URLS],
  };
}

export function saveVoiceIceConfig(cfg: VoiceIceServerConfig): VoiceIceServerConfig {
  const sanitized: VoiceIceServerConfig = {
    stunUrls: (cfg.stunUrls || [])
      .map((s) => s.trim())
      .filter((s) => s.startsWith('stun:') || s.startsWith('stuns:'))
      .slice(0, 4),
    turnUrl: cfg.turnUrl?.trim() || '',
    turnUsername: cfg.turnUsername?.trim() || '',
    turnCredential: cfg.turnCredential || '',
    updatedAt: new Date().toISOString(),
  };
  if (sanitized.stunUrls.length === 0) {
    sanitized.stunUrls = [...DEFAULT_PUBLIC_STUN_URLS];
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(ICE_CONFIG_STORAGE_KEY, JSON.stringify(sanitized));
    } catch {}
  }
  return sanitized;
}

export function buildRtcIceServers(cfg: VoiceIceServerConfig = getVoiceIceConfig()): RTCIceServer[] {
  const servers: RTCIceServer[] = [];
  if (cfg.stunUrls.length > 0) {
    servers.push({ urls: cfg.stunUrls });
  }
  if (cfg.turnUrl && (cfg.turnUrl.startsWith('turn:') || cfg.turnUrl.startsWith('turns:'))) {
    const turnEntry: RTCIceServer = { urls: cfg.turnUrl };
    if (cfg.turnUsername) turnEntry.username = cfg.turnUsername;
    if (cfg.turnCredential) turnEntry.credential = cfg.turnCredential;
    servers.push(turnEntry);
  }
  return servers;
}

export async function listActiveVoicePeers(
  roomId: string,
  nowMs = Date.now()
): Promise<WatchRoomVoicePeerDoc[]> {
  const all = await idbGetAll<WatchRoomVoicePeerDoc>('watch_room_voice_peers').catch(() => []);
  return all
    .filter((p) => {
      if (p.roomId !== roomId) return false;
      const hb = Date.parse(p.lastHeartbeatAt || p.joinedAt || '');
      return Number.isFinite(hb) && nowMs - hb <= PEER_STALE_MS;
    })
    .sort((a, b) => Date.parse(a.joinedAt) - Date.parse(b.joinedAt));
}

export interface VoiceAccessCheckResult {
  allowed: boolean;
  reason?: string;
  activePeersCount: number;
}

export async function checkWatchRoomVoiceAccess(params: {
  roomId: string;
  partyEvent?: CircleEventDoc | null;
  nowMs?: number;
}): Promise<VoiceAccessCheckResult> {
  const user = authService.getCurrentUser();
  if (!user) {
    return {
      allowed: false,
      reason: lt(
        'Sign in to join Watch Room Voice Chat.',
        'Masuk ke akun untuk bergabung ke Obrolan Suara Watch Room.'
      ),
      activePeersCount: 0,
    };
  }
  if (user.isBanned) {
    return {
      allowed: false,
      reason: lt(
        'Your account is restricted from accessing voice chat.',
        'Akun Anda sedang dibatasi untuk mengakses obrolan suara.'
      ),
      activePeersCount: 0,
    };
  }

  if (params.partyEvent?.circleId) {
    const circle = await idbGet<CircleDoc>('circles', params.partyEvent.circleId).catch(() => null);
    if (circle && circle.visibility !== 'public') {
      if (circle.ownerUid !== user.id && user.role !== 'admin') {
        const members = await idbGetAll<CircleMemberDoc>('circle_members').catch(() => []);
        const isMember = members.some(
          (m) =>
            m.circleId === circle.id &&
            m.uid === user.id &&
            m.status === 'active'
        );
        if (!isMember) {
          return {
            allowed: false,
            reason: lt(
              'This private Circle Watch Party room can only be accessed by Circle members.',
              'Ruang Watch Party Circle privat ini hanya dapat diakses oleh anggota Circle.'
            ),
            activePeersCount: 0,
          };
        }
      }
    }
  }

  const activePeers = await listActiveVoicePeers(params.roomId, params.nowMs);
  const alreadyInRoom = activePeers.some((p) => p.uid === user.id);
  if (!alreadyInRoom && activePeers.length >= VOICE_ROOM_MAX_PEERS) {
    return {
      allowed: false,
      reason: lt(
        `Voice room is full (${VOICE_ROOM_MAX_PEERS}/${VOICE_ROOM_MAX_PEERS} participants).`,
        `Ruang suara penuh (${VOICE_ROOM_MAX_PEERS}/${VOICE_ROOM_MAX_PEERS} peserta).`
      ),
      activePeersCount: activePeers.length,
    };
  }

  return { allowed: true, activePeersCount: activePeers.length };
}

export interface AppliedMicDiagnostics {
  echoCancellation: boolean | 'unsupported';
  noiseSuppression: boolean | 'unsupported';
  autoGainControl: boolean | 'unsupported';
  deviceLabel: string;
  sampleRate?: number;
}

export interface VoicePeerRuntimeState {
  peer: WatchRoomVoicePeerDoc;
  connectionState: string;
  isRemoteSpeaking: boolean;
  volumeGain: number; // 0..2
}

export interface VoiceRoomControllerCallbacks {
  onPeersUpdated: (peers: VoicePeerRuntimeState[], anyRemoteSpeaking: boolean) => void;
  onDiagnostics: (diag: AppliedMicDiagnostics | null) => void;
  onError: (msg: string | null) => void;
  onAudioDevicesChanged: (devices: MediaDeviceInfo[]) => void;
}

interface PeerConnectionSlot {
  remoteUid: string;
  pc: RTCPeerConnection;
  makingOffer: boolean;
  ignoreOffer: boolean;
  remoteAudioEl?: HTMLAudioElement;
  gainNode?: GainNode;
  sourceNode?: MediaStreamAudioSourceNode;
  analyser?: AnalyserNode;
  speaking: boolean;
  volumeGain: number;
}

export class WatchRoomVoiceController {
  private readonly roomId: string;
  private readonly videoId: string;
  private readonly uid: string;
  private readonly callbacks: VoiceRoomControllerCallbacks;

  private localStream: MediaStream | null = null;
  private audioCtx: AudioContext | null = null;
  private localAnalyser: AnalyserNode | null = null;
  private bc: BroadcastChannel | null = null;
  private peerSlots = new Map<string, PeerConnectionSlot>();
  private peerVolumePrefs = new Map<string, number>();

  private muted = true;
  private deafened = false;
  private micMode: 'ptt' | 'open' = 'ptt';
  private pttPressed = false;
  private localSpeaking = false;
  private disposed = false;

  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private vadTimer: ReturnType<typeof setInterval> | null = null;
  private signalPollTimer: ReturnType<typeof setInterval> | null = null;
  private lastSignalCursorMs = 0;
  private seenSignalIds = new Set<string>();
  private deviceChangeHandler: (() => void) | null = null;

  constructor(
    roomId: string,
    videoId: string,
    uid: string,
    callbacks: VoiceRoomControllerCallbacks
  ) {
    this.roomId = roomId;
    this.videoId = videoId;
    this.uid = uid;
    this.callbacks = callbacks;
  }

  async join(selectedDeviceId?: string): Promise<void> {
    if (this.disposed) return;
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      throw new Error(lt('This device/browser does not support WebRTC microphone input.', 'Perangkat / browser ini tidak mendukung input mikrofon WebRTC.'));
    }
    if (typeof RTCPeerConnection === 'undefined') {
      throw new Error(lt('RTCPeerConnection is unavailable in this WebView environment.', 'RTCPeerConnection tidak tersedia di lingkungan WebView ini.'));
    }

    const baseAudioConstraints: MediaTrackConstraints = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
      ...(selectedDeviceId ? { deviceId: { exact: selectedDeviceId } } : {}),
    };

    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        audio: baseAudioConstraints,
        video: false,
      });
    } catch (err: any) {
      if (selectedDeviceId && err?.name === 'OverconstrainedError') {
        this.localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      } else if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        throw new Error(lt('Microphone permission denied. Enable RECORD_AUDIO in Android/browser settings.', 'Izin mikrofon ditolak. Aktifkan izin RECORD_AUDIO di pengaturan Android/browser.'));
      } else {
        throw new Error(err?.message || lt('Failed to open microphone.', 'Gagal membuka mikrofon.'));
      }
    }

    const track = this.localStream.getAudioTracks()[0];
    if (track) {
      const settings = typeof track.getSettings === 'function' ? track.getSettings() : ({} as any);
      this.callbacks.onDiagnostics({
        echoCancellation:
          typeof settings.echoCancellation === 'boolean' ? settings.echoCancellation : 'unsupported',
        noiseSuppression:
          typeof settings.noiseSuppression === 'boolean' ? settings.noiseSuppression : 'unsupported',
        autoGainControl:
          typeof settings.autoGainControl === 'boolean' ? settings.autoGainControl : 'unsupported',
        deviceLabel: track.label || lt('Default Microphone', 'Mikrofon Default'),
        sampleRate: settings.sampleRate,
      });
    }

    this.applyMicTrackEnabled();
    this.setupAudioContextAndLocalVad();
    this.setupBroadcastAndPolling();
    await this.upsertSelfPeerDoc();
    await this.refreshAudioDevices();

    if (navigator.mediaDevices.addEventListener) {
      this.deviceChangeHandler = () => {
        void this.refreshAudioDevices();
      };
      navigator.mediaDevices.addEventListener('devicechange', this.deviceChangeHandler);
    }

    this.heartbeatTimer = setInterval(() => {
      void this.upsertSelfPeerDoc();
      void this.syncMeshPeers();
    }, 3000);

    this.signalPollTimer = setInterval(() => {
      void this.pollIdbSignals();
    }, 900);

    await this.syncMeshPeers();
  }

  private async refreshAudioDevices(): Promise<void> {
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      this.callbacks.onAudioDevicesChanged(list.filter((d) => d.kind === 'audioinput'));
    } catch {}
  }

  private setupAudioContextAndLocalVad(): void {
    if (!this.localStream) return;
    try {
      this.audioCtx = acquireSharedAudioContext('watch-room-voice');
      if (!this.audioCtx) return;
      const src = this.audioCtx!.createMediaStreamSource(this.localStream);
      this.localAnalyser = this.audioCtx!.createAnalyser();
      this.localAnalyser.fftSize = 256;
      src.connect(this.localAnalyser);

      const buf = new Float32Array(this.localAnalyser.fftSize);
      this.vadTimer = setInterval(() => {
        if (this.disposed) return;
        let nextLocalSpeak = false;
        const micLive = this.isMicTransmitting();
        if (micLive && this.localAnalyser) {
          this.localAnalyser.getFloatTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          const rms = Math.sqrt(sum / buf.length);
          nextLocalSpeak = rms > 0.035;
        }
        const speakChanged = nextLocalSpeak !== this.localSpeaking;
        this.localSpeaking = nextLocalSpeak;
        if (speakChanged) {
          void this.upsertSelfPeerDoc();
        }

        // Check remote peers VAD
        let anyRemoteChanged = false;
        this.peerSlots.forEach((slot) => {
          if (!slot.analyser || this.deafened) {
            if (slot.speaking) {
              slot.speaking = false;
              anyRemoteChanged = true;
            }
            return;
          }
          const rBuf = new Float32Array(slot.analyser.fftSize);
          slot.analyser.getFloatTimeDomainData(rBuf);
          let sum = 0;
          for (let i = 0; i < rBuf.length; i++) sum += rBuf[i] * rBuf[i];
          const rms = Math.sqrt(sum / rBuf.length);
          const sp = rms > 0.035;
          if (sp !== slot.speaking) {
            slot.speaking = sp;
            anyRemoteChanged = true;
          }
        });

        if (anyRemoteChanged || speakChanged) {
          void this.emitPeersState();
        }
      }, 140);
    } catch {}
  }

  private setupBroadcastAndPolling(): void {
    this.lastSignalCursorMs = Date.now() - 5000;
    if (typeof BroadcastChannel !== 'undefined') {
      this.bc = new BroadcastChannel(`kurotube_voice_${this.roomId}`);
      (this.bc as unknown as { unref?: () => void }).unref?.();
      this.bc.onmessage = (ev) => {
        const sig = ev.data as WatchRoomVoiceSignalDoc;
        if (sig && sig.roomId === this.roomId) {
          void this.handleIncomingSignal(sig);
        }
      };
    }
  }

  private isMicTransmitting(): boolean {
    if (this.muted || this.deafened) return false;
    return this.micMode === 'open' || this.pttPressed;
  }

  private applyMicTrackEnabled(): void {
    const active = this.isMicTransmitting();
    if (this.localStream) {
      this.localStream.getAudioTracks().forEach((t) => {
        t.enabled = active;
      });
    }
  }

  setMicMode(mode: 'ptt' | 'open'): void {
    this.micMode = mode;
    if (mode === 'open' && this.muted) {
      this.muted = false;
    }
    this.applyMicTrackEnabled();
    void this.upsertSelfPeerDoc();
  }

  setPttPressed(pressed: boolean): void {
    if (this.pttPressed === pressed) return;
    this.pttPressed = pressed;
    if (pressed && this.micMode === 'ptt') {
      this.muted = false;
    }
    this.applyMicTrackEnabled();
    void this.upsertSelfPeerDoc();
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyMicTrackEnabled();
    void this.upsertSelfPeerDoc();
  }

  setDeafened(deafened: boolean): void {
    this.deafened = deafened;
    if (deafened) {
      this.muted = true;
    }
    this.applyMicTrackEnabled();
    this.peerSlots.forEach((slot) => {
      if (slot.gainNode && this.audioCtx) {
        slot.gainNode.gain.setTargetAtTime(
          deafened ? 0 : slot.volumeGain,
          this.audioCtx.currentTime,
          0.03
        );
      }
      if (slot.remoteAudioEl) {
        slot.remoteAudioEl.muted = deafened;
      }
    });
    void this.upsertSelfPeerDoc();
  }

  setPeerVolume(remoteUid: string, percent: number): void {
    const clampedGain = Math.max(0, Math.min(2, percent / 100));
    this.peerVolumePrefs.set(remoteUid, clampedGain);
    const slot = this.peerSlots.get(remoteUid);
    if (slot) {
      slot.volumeGain = clampedGain;
      if (slot.gainNode && this.audioCtx && !this.deafened) {
        slot.gainNode.gain.setTargetAtTime(clampedGain, this.audioCtx.currentTime, 0.03);
      }
    }
    void this.emitPeersState();
  }

  private async upsertSelfPeerDoc(): Promise<void> {
    if (this.disposed) return;
    const user = authService.getCurrentUser();
    if (!user) return;
    const nowIso = new Date().toISOString();
    const docId = `${this.roomId}_${this.uid}`;
    const existing = await idbGet<WatchRoomVoicePeerDoc>('watch_room_voice_peers', docId).catch(() => null);
    const doc: WatchRoomVoicePeerDoc = {
      id: docId,
      roomId: this.roomId,
      videoId: this.videoId,
      uid: this.uid,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl || '',
      muted: !this.isMicTransmitting(),
      deafened: this.deafened,
      speaking: this.localSpeaking,
      micMode: this.micMode,
      joinedAt: existing?.joinedAt || nowIso,
      lastHeartbeatAt: nowIso,
    };
    await dataService.setDocument('watch_room_voice_peers', docId, doc).catch(() => idbPut('watch_room_voice_peers', doc));
  }

  private async sendSignal(toUid: string, kind: WatchRoomVoiceSignalDoc['kind'], payloadObj: any): Promise<void> {
    if (this.disposed) return;
    const nowIso = new Date().toISOString();
    const sig: WatchRoomVoiceSignalDoc = {
      id: `sig_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      roomId: this.roomId,
      fromUid: this.uid,
      toUid,
      kind,
      payload: JSON.stringify(payloadObj),
      createdAt: nowIso,
    };
    this.seenSignalIds.add(sig.id);
    try {
      this.bc?.postMessage(sig);
    } catch {}
    await idbPut('watch_room_voice_signals', sig).catch(() => {});
  }

  private async pollIdbSignals(): Promise<void> {
    if (this.disposed) return;
    const signals = await idbGetAll<WatchRoomVoiceSignalDoc>('watch_room_voice_signals').catch(() => []);
    for (const sig of signals) {
      if (sig.roomId !== this.roomId) continue;
      if (sig.fromUid === this.uid) continue;
      if (sig.toUid !== this.uid && sig.toUid !== '*') continue;
      if (this.seenSignalIds.has(sig.id)) continue;
      const ts = Date.parse(sig.createdAt);
      if (Number.isFinite(ts) && ts < this.lastSignalCursorMs) continue;
      this.seenSignalIds.add(sig.id);
      await this.handleIncomingSignal(sig);
    }
  }

  private getOrCreatePeerSlot(remoteUid: string): PeerConnectionSlot {
    const existing = this.peerSlots.get(remoteUid);
    if (existing) return existing;

    const pc = new RTCPeerConnection({ iceServers: buildRtcIceServers() });
    const slot: PeerConnectionSlot = {
      remoteUid,
      pc,
      makingOffer: false,
      ignoreOffer: false,
      speaking: false,
      volumeGain: this.peerVolumePrefs.get(remoteUid) ?? 1,
    };

    if (this.localStream) {
      for (const track of this.localStream.getTracks()) {
        pc.addTrack(track, this.localStream);
      }
    }

    pc.onicecandidate = (e) => {
      if (e.candidate) {
        void this.sendSignal(remoteUid, 'ice', e.candidate);
      }
    };

    pc.onnegotiationneeded = async () => {
      try {
        slot.makingOffer = true;
        await pc.setLocalDescription();
        if (pc.localDescription) {
          await this.sendSignal(remoteUid, 'offer', pc.localDescription);
        }
      } catch {} finally {
        slot.makingOffer = false;
      }
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
        slot.speaking = false;
      }
      void this.emitPeersState();
    };

    pc.ontrack = (e) => {
      const stream = e.streams[0] || new MediaStream([e.track]);
      this.attachRemoteStream(slot, stream);
    };

    this.peerSlots.set(remoteUid, slot);
    return slot;
  }

  private attachRemoteStream(slot: PeerConnectionSlot, stream: MediaStream): void {
    try {
      if (!slot.remoteAudioEl && typeof Audio !== 'undefined') {
        const audio = new Audio();
        audio.autoplay = true;
        audio.srcObject = stream;
        audio.muted = this.deafened;
        slot.remoteAudioEl = audio;
      }
      if (this.audioCtx) {
        if (this.audioCtx.state === 'suspended') {
          void this.audioCtx.resume().catch(() => {});
        }
        const source = this.audioCtx.createMediaStreamSource(stream);
        const gain = this.audioCtx.createGain();
        const analyser = this.audioCtx.createAnalyser();
        analyser.fftSize = 256;
        gain.gain.value = this.deafened ? 0 : slot.volumeGain;
        source.connect(analyser);
        analyser.connect(gain);
        gain.connect(this.audioCtx.destination);
        slot.sourceNode = source;
        slot.gainNode = gain;
        slot.analyser = analyser;
        // Mute raw HTMLAudioElement when routed through Web Audio GainNode to prevent double playback
        if (slot.remoteAudioEl) slot.remoteAudioEl.muted = true;
      }
    } catch {}
  }

  private async handleIncomingSignal(sig: WatchRoomVoiceSignalDoc): Promise<void> {
    if (this.disposed || sig.fromUid === this.uid) return;
    if (sig.toUid !== this.uid && sig.toUid !== '*') return;

    if (sig.kind === 'leave') {
      this.closePeerSlot(sig.fromUid);
      await this.emitPeersState();
      return;
    }

    const slot = this.getOrCreatePeerSlot(sig.fromUid);
    const pc = slot.pc;
    const polite = this.uid < sig.fromUid;

    try {
      const data = JSON.parse(sig.payload);
      if (sig.kind === 'offer' || sig.kind === 'answer') {
        const offerCollision = sig.kind === 'offer' && (slot.makingOffer || pc.signalingState !== 'stable');
        slot.ignoreOffer = !polite && offerCollision;
        if (slot.ignoreOffer) return;
        await pc.setRemoteDescription(data);
        if (sig.kind === 'offer') {
          await pc.setLocalDescription();
          if (pc.localDescription) {
            await this.sendSignal(sig.fromUid, 'answer', pc.localDescription);
          }
        }
      } else if (sig.kind === 'ice') {
        try {
          await pc.addIceCandidate(data);
        } catch (err) {
          if (!slot.ignoreOffer) throw err;
        }
      }
    } catch {}
  }

  private closePeerSlot(remoteUid: string): void {
    const slot = this.peerSlots.get(remoteUid);
    if (!slot) return;
    try {
      slot.sourceNode?.disconnect();
      slot.gainNode?.disconnect();
      slot.analyser?.disconnect();
      if (slot.remoteAudioEl) {
        slot.remoteAudioEl.pause();
        slot.remoteAudioEl.srcObject = null;
      }
      slot.pc.close();
    } catch {}
    this.peerSlots.delete(remoteUid);
  }

  private async syncMeshPeers(): Promise<void> {
    if (this.disposed) return;
    const activePeers = await listActiveVoicePeers(this.roomId);
    const activeIds = new Set(activePeers.map((p) => p.uid));

    for (const peer of activePeers) {
      if (peer.uid === this.uid) continue;
      if (!this.peerSlots.has(peer.uid) && this.uid < peer.uid) {
        this.getOrCreatePeerSlot(peer.uid);
      }
    }

    Array.from(this.peerSlots.keys()).forEach((remoteUid) => {
      if (!activeIds.has(remoteUid)) {
        this.closePeerSlot(remoteUid);
      }
    });

    await this.emitPeersState(activePeers);
  }

  private async emitPeersState(preloadedPeers?: WatchRoomVoicePeerDoc[]): Promise<void> {
    const peers = preloadedPeers || (await listActiveVoicePeers(this.roomId));
    let anyRemoteSpeaking = false;
    const runtimeList: VoicePeerRuntimeState[] = peers.map((peer) => {
      if (peer.uid === this.uid) {
        return {
          peer: {
            ...peer,
            muted: !this.isMicTransmitting(),
            deafened: this.deafened,
            speaking: this.localSpeaking,
            micMode: this.micMode,
          },
          connectionState: 'connected',
          isRemoteSpeaking: false,
          volumeGain: 1,
        };
      }
      const slot = this.peerSlots.get(peer.uid);
      const remoteSpeaking = Boolean((slot?.speaking || peer.speaking) && !peer.muted && !this.deafened);
      if (remoteSpeaking) anyRemoteSpeaking = true;
      return {
        peer,
        connectionState: slot?.pc.connectionState || 'connecting',
        isRemoteSpeaking: remoteSpeaking,
        volumeGain: slot?.volumeGain ?? (this.peerVolumePrefs.get(peer.uid) ?? 1),
      };
    });
    this.callbacks.onPeersUpdated(runtimeList, anyRemoteSpeaking);
  }

  async leave(): Promise<void> {
    if (this.disposed) return;
    this.disposed = true;

    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    if (this.vadTimer) clearInterval(this.vadTimer);
    if (this.signalPollTimer) clearInterval(this.signalPollTimer);
    if (this.deviceChangeHandler && navigator.mediaDevices?.removeEventListener) {
      navigator.mediaDevices.removeEventListener('devicechange', this.deviceChangeHandler);
    }

    await this.sendSignal('*', 'leave', { uid: this.uid }).catch(() => {});

    Array.from(this.peerSlots.keys()).forEach((id) => this.closePeerSlot(id));

    if (this.localStream) {
      this.localStream.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {}
      });
      this.localStream = null;
    }

    if (this.audioCtx) {
      this.audioCtx = null;
      releaseSharedAudioContext('watch-room-voice');
    }

    if (this.bc) {
      try {
        this.bc.close();
      } catch {}
      this.bc = null;
    }

    await idbDelete('watch_room_voice_peers', `${this.roomId}_${this.uid}`).catch(() => {});
  }
}
