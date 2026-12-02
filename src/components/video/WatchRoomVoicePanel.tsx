import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Headphones,
  HeadphoneOff,
  Mic,
  MicOff,
  PhoneOff,
  Radio,
  Server,
  Settings2,
  ShieldCheck,
  Users,
  Volume2,
} from 'lucide-react';
import { authService } from '../../services';
import {
  AppliedMicDiagnostics,
  checkWatchRoomVoiceAccess,
  getVoiceIceConfig,
  listActiveVoicePeers,
  saveVoiceIceConfig,
  VOICE_ROOM_MAX_PEERS,
  VOICE_ROOM_MIN_PEERS,
  VoicePeerRuntimeState,
  WatchRoomVoiceController,
} from '../../services/watchRoomVoiceService';
import { CircleEventDoc, VoiceIceServerConfig } from '../../types';
import { Avatar } from '../common/Displays';
import { useT } from '../../i18n';

interface WatchRoomVoicePanelProps {
  roomId: string;
  videoId: string;
  partyEvent?: CircleEventDoc | null;
  onRemoteSpeakingChange: (speaking: boolean) => void;
}

export const WatchRoomVoicePanel: React.FC<WatchRoomVoicePanelProps> = ({
  roomId,
  videoId,
  partyEvent,
  onRemoteSpeakingChange,
}) => {
  const { t, tf } = useT();
  const currentUser = authService.getCurrentUser();
  const controllerRef = useRef<WatchRoomVoiceController | null>(null);

  const [joined, setJoined] = useState(false);
  const [joining, setJoining] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [peers, setPeers] = useState<VoicePeerRuntimeState[]>([]);
  const [previewCount, setPreviewCount] = useState(0);
  const [muted, setMuted] = useState(true);
  const [deafened, setDeafened] = useState(false);
  const [micMode, setMicMode] = useState<'ptt' | 'open'>('ptt');
  const [pttDown, setPttDown] = useState(false);
  const [diagnostics, setDiagnostics] = useState<AppliedMicDiagnostics | null>(null);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');
  const [showIceSettings, setShowIceSettings] = useState(false);

  const [iceCfg, setIceCfg] = useState<VoiceIceServerConfig>(() => getVoiceIceConfig());
  const [stunInput, setStunInput] = useState(() => iceCfg.stunUrls.join(', '));
  const [turnUrlInput, setTurnUrlInput] = useState(() => iceCfg.turnUrl || '');
  const [turnUserInput, setTurnUserInput] = useState(() => iceCfg.turnUsername || '');
  const [turnPassInput, setTurnPassInput] = useState(() => iceCfg.turnCredential || '');

  const leaveVoiceRoom = useCallback(async () => {
    const ctrl = controllerRef.current;
    controllerRef.current = null;
    if (ctrl) {
      await ctrl.leave().catch(() => {});
    }
    setJoined(false);
    setPeers([]);
    setPttDown(false);
    onRemoteSpeakingChange(false);
  }, [onRemoteSpeakingChange]);

  // Teardown strictly on room switch or unmount
  useEffect(() => {
    return () => {
      void leaveVoiceRoom();
    };
  }, [roomId, videoId, leaveVoiceRoom]);

  // Poll preview participant count when not joined
  useEffect(() => {
    if (joined) return;
    let alive = true;
    const loadCount = async () => {
      const list = await listActiveVoicePeers(roomId).catch(() => []);
      if (alive) setPreviewCount(list.length);
    };
    void loadCount();
    const timer = setInterval(() => void loadCount(), 5000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [roomId, joined]);

  // Space / V push-to-talk shortcut while joined in PTT mode (ignoring text inputs)
  useEffect(() => {
    if (!joined || micMode !== 'ptt') return;
    const isTypingTarget = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      if (!el) return false;
      const tag = el.tagName?.toLowerCase();
      return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || isTypingTarget(e.target)) return;
      if (e.code === 'KeyV') {
        setPttDown(true);
        setMuted(false);
        controllerRef.current?.setPttPressed(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'KeyV') {
        setPttDown(false);
        controllerRef.current?.setPttPressed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [joined, micMode]);

  const handleJoin = async () => {
    if (joining || joined) return;
    setErrorMsg(null);
    setJoining(true);
    try {
      const access = await checkWatchRoomVoiceAccess({ roomId, partyEvent });
      if (!access.allowed) {
        setErrorMsg(access.reason || t('Voice room access denied.', 'Akses ruang suara ditolak.'));
        return;
      }

      const uid = currentUser!.id;
      const ctrl = new WatchRoomVoiceController(roomId, videoId, uid, {
        onPeersUpdated: (list, anyRemoteSpeaking) => {
          setPeers(list);
          onRemoteSpeakingChange(anyRemoteSpeaking);
        },
        onDiagnostics: (diag) => setDiagnostics(diag),
        onError: (msg) => setErrorMsg(msg),
        onAudioDevicesChanged: (devs) => setAudioDevices(devs),
      });
      await ctrl.join(selectedDeviceId || undefined);
      controllerRef.current = ctrl;
      setJoined(true);
      setMuted(true);
      setDeafened(false);
      setMicMode('ptt');
    } catch (err: any) {
      setErrorMsg(err?.message || t('Failed to join voice chat.', 'Gagal bergabung ke obrolan suara.'));
    } finally {
      setJoining(false);
    }
  };

  const handleSaveIceConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = saveVoiceIceConfig({
      stunUrls: stunInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      turnUrl: turnUrlInput,
      turnUsername: turnUserInput,
      turnCredential: turnPassInput,
    });
    setIceCfg(saved);
    setShowIceSettings(false);
  };

  return (
    <div
      data-testid="watch_room_voice_panel"
      className="mt-2.5 p-2.5 rounded-xl bg-[#071021] border border-[#1d3156] space-y-2.5"
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Radio className={`w-4 h-4 ${joined ? 'text-emerald-400 animate-pulse' : 'text-[#38bdf8]'}`} />
          <div>
            <span className="text-xs font-extrabold text-white block">
              {t('Watch Room Voice Chat', 'Obrolan Suara Watch Room')}
            </span>
            <span className="text-[10px] text-slate-400">
              {tf("capacityParticipantsMinToTalk", "Kapasitas {previewCount}/{VOICE_ROOM_MAX_PEERS} peserta (min {VOICE_ROOM_MIN_PEERS} untuk ngobrol)", { previewCount: joined ? peers.length : previewCount, VOICE_ROOM_MAX_PEERS, VOICE_ROOM_MIN_PEERS })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-sfx="regular"
            onClick={() => setShowIceSettings((v) => !v)}
            aria-label={t('Configure ICE STUN TURN', 'Konfigurasi ICE STUN TURN')}
            className="min-h-[34px] px-2 rounded-lg bg-[#0e1b33] border border-[#22365c] text-[10px] font-bold text-slate-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>ICE / TURN</span>
          </button>

          {joined ? (
            <button
              type="button"
              data-sfx="cancel"
              data-testid="voice_leave_btn"
              onClick={() => void leaveVoiceRoom()}
              className="min-h-[34px] px-2.5 rounded-lg bg-rose-950/70 border border-rose-500/50 text-[11px] font-bold text-rose-200 inline-flex items-center gap-1 cursor-pointer"
            >
              <PhoneOff className="w-3.5 h-3.5" />
              <span>{t('Leave', 'Keluar')}</span>
            </button>
          ) : (
            <button
              type="button"
              data-sfx="confirm"
              disabled={joining}
              data-testid="voice_join_btn"
              onClick={() => void handleJoin()}
              className="min-h-[34px] px-3 rounded-lg bg-[#2596be] hover:bg-[#38bdf8] disabled:opacity-50 text-[11px] font-extrabold text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{joining ? t('Connecting...', 'Menghubungkan...') : t('Join Voice', 'Gabung Suara')}</span>
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div
          data-testid="voice_error_banner"
          className="px-2.5 py-2 rounded-lg bg-rose-950/60 border border-rose-500/40 text-[11px] text-rose-200"
        >
          {errorMsg}
        </div>
      )}

      {/* Configurable ICE/STUN/TURN drawer */}
      {showIceSettings && (
        <form
          onSubmit={handleSaveIceConfig}
          className="p-2.5 rounded-xl bg-[#050b18] border border-[#1d2e50] space-y-2 text-[11px]"
        >
          <div className="flex items-center gap-1.5 font-bold text-[#38bdf8]">
            <Server className="w-3.5 h-3.5" />
            <span>{t('ICE Server Configuration (Public STUN & Optional TURN)', 'Konfigurasi ICE Server (STUN Publik & TURN Opsional)')}</span>
          </div>
          <p className="text-[10px] text-slate-400">
            {t(
              'Uses public STUN by default for P2P. For strict NAT across networks, enter your own TURN credentials (never hardcoded in the app).',
              'Secara bawaan menggunakan STUN publik untuk P2P. Untuk NAT ketat antar jaringan berbeda, masukkan kredensial TURN milikmu (tidak pernah disimpan keras di aplikasi).'
            )}
          </p>
          <input
            type="text"
            value={stunInput}
            onChange={(e) => setStunInput(e.target.value)}
            placeholder="stun:stun.l.google.com:19302"
            className="w-full min-h-[36px] rounded-lg bg-[#0a1326] border border-[#223458] px-2.5 text-white"
          />
          <input
            type="text"
            value={turnUrlInput}
            onChange={(e) => setTurnUrlInput(e.target.value)}
            placeholder={t('turn:turn.yourdomain.com:3478 (optional)', 'turn:turn.domainanda.com:3478 (opsional)')}
            className="w-full min-h-[36px] rounded-lg bg-[#0a1326] border border-[#223458] px-2.5 text-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={turnUserInput}
              onChange={(e) => setTurnUserInput(e.target.value)}
              placeholder="TURN Username"
              className="min-h-[36px] rounded-lg bg-[#0a1326] border border-[#223458] px-2.5 text-white"
            />
            <input
              type="password"
              value={turnPassInput}
              onChange={(e) => setTurnPassInput(e.target.value)}
              placeholder="TURN Credential"
              className="min-h-[36px] rounded-lg bg-[#0a1326] border border-[#223458] px-2.5 text-white"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowIceSettings(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-bold cursor-pointer"
            >
              {t('Close', 'Tutup')}
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#2596be] text-white font-bold cursor-pointer"
            >
              {t('Save Configuration', 'Simpan Konfigurasi')}
            </button>
          </div>
        </form>
      )}

      {joined && (
        <div className="space-y-2.5">
          {/* Mic Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            {micMode === 'ptt' ? (
              <button
                type="button"
                data-testid="voice_ptt_hold_btn"
                onPointerDown={() => {
                  setPttDown(true);
                  setMuted(false);
                  controllerRef.current?.setPttPressed(true);
                }}
                onPointerUp={() => {
                  setPttDown(false);
                  controllerRef.current?.setPttPressed(false);
                }}
                onPointerLeave={() => {
                  if (pttDown) {
                    setPttDown(false);
                    controllerRef.current?.setPttPressed(false);
                  }
                }}
                className={`min-h-[40px] px-3 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer select-none ${
                  pttDown && !deafened
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                    : 'bg-[#101e38] border-[#253a63] text-slate-200'
                }`}
              >
                <Mic className="w-3.5 h-3.5" />
                <span>{pttDown ? t('Speaking (Release to mute)', 'Sedang Bicara (Lepas untuk diam)') : t('Hold PTT (or V key)', 'Tahan PTT (atau tombol V)')}</span>
              </button>
            ) : (
              <button
                type="button"
                data-sfx="none"
                data-testid="voice_mute_btn"
                onClick={() => {
                  const nextMuted = !muted;
                  setMuted(nextMuted);
                  controllerRef.current?.setMuted(nextMuted);
                }}
                className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  muted
                    ? 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                    : 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                }`}
              >
                {muted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                <span>{muted ? t('Mic Muted', 'Mikrofon Bisu') : t('Mic Active', 'Mikrofon Aktif')}</span>
              </button>
            )}

            <button
              type="button"
              data-sfx="regular"
              data-testid="voice_mode_toggle_btn"
              onClick={() => {
                const next = micMode === 'ptt' ? 'open' : 'ptt';
                setMicMode(next);
                controllerRef.current?.setMicMode(next);
                if (next === 'ptt') {
                  setMuted(true);
                } else {
                  setMuted(false);
                }
              }}
              className="min-h-[40px] px-2.5 rounded-xl bg-[#0e1a30] border border-[#24375c] text-[11px] font-bold text-slate-200 cursor-pointer"
            >
              Mode: {micMode === 'ptt' ? 'Push-to-Talk' : 'Open Mic'}
            </button>

            <button
              type="button"
              data-sfx="regular"
              data-testid="voice_deafen_btn"
              onClick={() => {
                const next = !deafened;
                setDeafened(next);
                if (next) setMuted(true);
                controllerRef.current?.setDeafened(next);
              }}
              className={`min-h-[40px] px-2.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                deafened
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : 'bg-[#0e1a30] border-[#24375c] text-slate-300'
              }`}
            >
              {deafened ? <HeadphoneOff className="w-3.5 h-3.5" /> : <Headphones className="w-3.5 h-3.5" />}
              <span>{deafened ? 'Deafened' : t('Listen', 'Dengar')}</span>
            </button>
          </div>

          {/* Device selector + honest applied constraints badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
            {diagnostics && (
              <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                <ShieldCheck className="w-3 h-3" />
                <span>
                  EC:{diagnostics.echoCancellation === true ? 'On' : String(diagnostics.echoCancellation)} •
                  NS:{diagnostics.noiseSuppression === true ? 'On' : String(diagnostics.noiseSuppression)} •
                  AGC:{diagnostics.autoGainControl === true ? 'On' : String(diagnostics.autoGainControl)}
                </span>
              </span>
            )}
            {audioDevices.length > 1 && (
              <select
                value={selectedDeviceId}
                onChange={async (e) => {
                  const nextId = e.target.value;
                  setSelectedDeviceId(nextId);
                  await leaveVoiceRoom();
                }}
                aria-label={t('Select microphone', 'Pilih mikrofon')}
                className="rounded-lg bg-[#0a1324] border border-[#223557] px-2 py-1 text-[10px] text-slate-200 max-w-[160px]"
              >
                <option value="">{t('Default Microphone', 'Mikrofon Default')}</option>
                {audioDevices.map((d, idx) => (
                  <option key={d.deviceId || idx} value={d.deviceId}>
                    {d.label || tf("microphone", "Mikrofon {value1}", { value1: idx + 1 })}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Participants list with speaking indicators & per-peer volume */}
          <div className="space-y-1.5">
            {peers.length === 1 && (
              <p className="text-[10px] text-slate-400 flex items-center gap-1">
                <Users className="w-3 h-3 text-[#38bdf8]" />
                <span>
                  {tf("waitingForOtherParticipantsToJoin", "Menunggu peserta lain bergabung (min {VOICE_ROOM_MIN_PEERS} peserta untuk panggilan aktif).", { VOICE_ROOM_MIN_PEERS })}
                </span>
              </p>
            )}
            {peers.map((item) => {
              const isSelf = item.peer.uid === currentUser?.id;
              const speaking = isSelf ? item.peer.speaking : item.isRemoteSpeaking;
              const volPercent = Math.round(item.volumeGain * 100);
              return (
                <div
                  key={item.peer.uid}
                  className={`p-2 rounded-xl border flex items-center justify-between gap-2 ${
                    speaking
                      ? 'bg-emerald-950/35 border-emerald-400/60'
                      : 'bg-[#0b1529] border-[#1c2d4d]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`rounded-full p-0.5 ${
                        speaking ? 'ring-2 ring-emerald-400' : ''
                      }`}
                    >
                      <Avatar src={item.peer.avatarUrl} alt={item.peer.displayName} size="sm" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-white truncate block">
                        {item.peer.displayName} {isSelf ? t('(You)', '(Anda)') : ''}
                      </span>
                      <span className="text-[9px] text-slate-400">
                        {item.peer.deafened
                          ? 'Deafened'
                          : item.peer.muted
                            ? t('Muted', 'Bisu')
                            : speaking
                              ? t('Speaking', 'Sedang bicara')
                              : isSelf
                                ? t('Ready to talk', 'Siap bicara')
                                : item.connectionState}
                      </span>
                    </div>
                  </div>

                  {!isSelf && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Volume2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                      <input
                        type="range"
                        min={0}
                        max={200}
                        step={5}
                        value={volPercent}
                        onChange={(e) =>
                          controllerRef.current?.setPeerVolume(item.peer.uid, Number(e.target.value))
                        }
                        aria-label={`Volume ${item.peer.displayName}`}
                        className="w-20 accent-[#38bdf8]"
                      />
                      <span className="text-[10px] font-mono text-slate-300 w-8 text-right">
                        {volPercent}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
