import React, { useState } from 'react';
import { Check, Copy, RefreshCw, Shield, Sliders, UserX, VolumeX, X } from 'lucide-react';
import { CircleDoc, CircleMemberDoc } from '../../types';
import {
  handleJoinRequest,
  muteKickBanCircleMember,
  setCircleMemberRole,
  updateCircleModerationSettings,
} from '../../services/socialService';
import { Avatar } from '../common/Displays';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface CircleModerationTabProps {
  circle: CircleDoc;
  members: CircleMemberDoc[];
  isModerator: boolean;
  isOwner: boolean;
  onRefresh: () => void;
}

export const CircleModerationTab: React.FC<CircleModerationTabProps> = ({
  circle,
  members,
  isModerator,
  isOwner,
  onRefresh,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const { t, tf } = useT();
  const [slowModeSec, setSlowModeSec] = useState(circle.slowModeSec || 0);
  const [wordFilterStr, setWordFilterStr] = useState((circle.wordFilter || []).join(', '));
  const [rulesStr, setRulesStr] = useState((circle.rules || []).join('\n'));
  const [saving, setSaving] = useState(false);

  const pendingMembers = members.filter((m) => m.status === 'pending');
  const activeMembers = members.filter((m) => m.status === 'active');
  const bannedMembers = members.filter((m) => m.status === 'banned');

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await updateCircleModerationSettings(circle.id, {
        slowModeSec,
        wordFilter: wordFilterStr
          .split(',')
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean),
        rules: rulesStr
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      soundManager.playConfirm();
      addToast(t('Circle moderation settings saved!', 'Pengaturan moderasi Circle disimpan!'), 'success');
      onRefresh();
    } catch (err: any) {
      addToast(err?.message || t('Failed to save settings.', 'Gagal menyimpan pengaturan.'), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4 font-['KuroFont']">
      {/* Invite Link & Code Box */}
      <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white">{t('Circle Invite Code', 'Kode Undangan Circle')}</span>
          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-lg bg-[#141824] border border-[#38bdf8]/40 text-xs font-black text-[#38bdf8] tracking-widest">
              {circle.inviteCode}
            </span>
            <button
              type="button"
              data-sfx="confirm"
              onClick={async () => {
                try {
                  await navigator.clipboard?.writeText(circle.inviteCode);
                } catch {}
                addToast(
                  tf("inviteCodeCopied", "Kode undangan {inviteCode} disalin!", { inviteCode: circle.inviteCode }),
                  'success'
                );
              }}
              aria-label={t('Copy invite code', 'Salin kode undangan')}
              className="p-2 rounded-lg bg-[#141824] text-slate-300 hover:text-white cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            {isModerator && (
              <button
                type="button"
                data-sfx="none"
                onClick={async () => {
                  await updateCircleModerationSettings(circle.id, { regenerateInvite: true });
                  soundManager.playConfirm();
                  addToast(t('Invite code updated.', 'Kode undangan diperbarui.'), 'info');
                  onRefresh();
                }}
                aria-label={t('Generate new code', 'Buat kode baru')}
                className="p-2 rounded-lg bg-[#141824] text-slate-300 hover:text-[#38bdf8] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Pending Join Requests (Moderators & Owners only) */}
      {isModerator && pendingMembers.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-amber-500/35 space-y-2.5">
          <h3 className="text-xs font-black text-amber-300 uppercase">
            {t('Join Requests', 'Permintaan Gabung')} ({pendingMembers.length})
          </h3>
          {pendingMembers.map((pm) => (
            <div
              key={pm.id}
              className="p-2.5 rounded-xl bg-[#141824] flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Avatar src={pm.avatarUrl} fallbackText={pm.displayName.slice(0, 2)} size="sm" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{pm.displayName}</div>
                  <div className="text-[10px] text-slate-400 truncate">@{pm.username}</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    await handleJoinRequest(circle.id, pm.uid, true);
                    soundManager.playConfirm();
                    addToast(tf("approved", "{displayName} disetujui masuk.", { displayName: pm.displayName }), 'success');
                    onRefresh();
                  }}
                  aria-label={t('Accept request', 'Terima permintaan')}
                  className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    await handleJoinRequest(circle.id, pm.uid, false);
                    soundManager.playCancel();
                    addToast(t('Request declined.', 'Permintaan ditolak.'), 'info');
                    onRefresh();
                  }}
                  aria-label={t('Decline request', 'Tolak permintaan')}
                  className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Moderation Tools: Slow Mode, Word Filter & Rules */}
      {isModerator && (
        <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3 text-xs">
          <h3 className="font-black text-white flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-[#38bdf8]" />
            <span>{t('Chat Room Moderation & Rules', 'Alat Moderasi Ruang Chat & Aturan')}</span>
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">
                {t('Slow Mode (seconds)', 'Mode Lambat (detik)')}
              </label>
              <select
                value={slowModeSec}
                onChange={(e) => setSlowModeSec(Number(e.target.value))}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-white outline-none"
              >
                <option value={0}>{t('Off (0s)', 'Mati (0 dtk)')}</option>
                <option value={5}>{t('5 seconds', '5 detik')}</option>
                <option value={15}>{t('15 seconds', '15 detik')}</option>
                <option value={30}>{t('30 seconds', '30 detik')}</option>
                <option value={60}>{t('60 seconds', '60 detik')}</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">
                {t('Word Filter (comma-separated)', 'Filter Kata (koma)')}
              </label>
              <input
                type="text"
                value={wordFilterStr}
                onChange={(e) => setWordFilterStr(e.target.value)}
                placeholder="spoiler, scam, toxic"
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-400 block mb-1">
              {t('Circle Rules (1 per line)', 'Aturan Circle (1 per baris)')}
            </label>
            <textarea
              rows={2}
              value={rulesStr}
              onChange={(e) => setRulesStr(e.target.value)}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-white outline-none resize-none"
            />
          </div>

          <button
            type="button"
            data-sfx="none"
            disabled={saving}
            onClick={handleSaveSettings}
            className="w-full py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white font-bold cursor-pointer"
          >
            {saving ? t('Saving...', 'Menyimpan...') : t('Save Moderation Settings', 'Simpan Pengaturan Moderasi')}
          </button>
        </div>
      )}

      {/* Active Members List */}
      <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5">
        <h3 className="text-xs font-black text-white uppercase">
          {t('Members List', 'Daftar Anggota')} ({activeMembers.length})
        </h3>
        <div className="space-y-2">
          {activeMembers.map((mem) => {
            const isMutedNow = Boolean(
              mem.mutedUntil && new Date(mem.mutedUntil).getTime() > Date.now()
            );
            return (
              <div
                key={mem.id}
                className="p-2.5 rounded-xl bg-[#141824] flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Avatar
                    src={mem.avatarUrl}
                    fallbackText={mem.displayName.slice(0, 2).toUpperCase()}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white truncate">
                        {mem.displayName}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                          mem.role === 'owner'
                            ? 'bg-amber-500/20 text-amber-300'
                            : mem.role === 'moderator'
                            ? 'bg-[#2596be]/20 text-[#38bdf8]'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {mem.role}
                      </span>
                      {isMutedNow && (
                        <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-bold">
                          Muted
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">@{mem.username}</span>
                  </div>
                </div>

                {isModerator && mem.role !== 'owner' && (
                  <div className="flex items-center gap-1 shrink-0">
                    {isOwner && (
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          const nextRole = mem.role === 'moderator' ? 'member' : 'moderator';
                          await setCircleMemberRole(circle.id, mem.uid, nextRole);
                          soundManager.playConfirm();
                          addToast(tf("roleChangedTo", "Peran diubah ke {nextRole}.", { nextRole }), 'info');
                          onRefresh();
                        }}
                        title={mem.role === 'moderator' ? t('Demote to member', 'Turunkan ke member') : t('Promote to Moderator', 'Angkat Moderator')}
                        className="p-1.5 rounded-lg bg-[#0c1220] text-[#38bdf8] hover:bg-[#1a2234] cursor-pointer"
                      >
                        <Shield className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        await muteKickBanCircleMember(
                          circle.id,
                          mem.uid,
                          isMutedNow ? 'unmute' : 'mute'
                        );
                        if (isMutedNow) soundManager.playToggleOff();
                        else soundManager.playToggleOn();
                        addToast(isMutedNow ? t('Mute removed.', 'Mute dicabut.') : t('Member muted for 15 minutes.', 'Anggota di-mute 15 menit.'), 'info');
                        onRefresh();
                      }}
                      title={isMutedNow ? t('Unmute', 'Cabut Mute') : t('Mute 15 minutes', 'Mute 15 menit')}
                      className="p-1.5 rounded-lg bg-[#0c1220] text-amber-300 hover:bg-[#1a2234] cursor-pointer"
                    >
                      <VolumeX className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        await muteKickBanCircleMember(circle.id, mem.uid, 'kick');
                        soundManager.playCancel();
                        addToast(t('Member kicked.', 'Anggota dikeluarkan (kick).'), 'info');
                        onRefresh();
                      }}
                      title={t('Kick member', 'Kick anggota')}
                      className="p-1.5 rounded-lg bg-[#0c1220] text-slate-300 hover:text-rose-300 cursor-pointer"
                    >
                      <UserX className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        await muteKickBanCircleMember(circle.id, mem.uid, 'ban');
                        soundManager.playCancel();
                        addToast(t('Member banned from Circle.', 'Anggota dibanned dari Circle.'), 'warning');
                        onRefresh();
                      }}
                      title={t('Ban from Circle', 'Ban dari Circle')}
                      className="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-[10px] font-bold cursor-pointer"
                    >
                      Ban
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {isModerator && bannedMembers.length > 0 && (
          <div className="pt-2 border-t border-[#242e44] space-y-1.5">
            <span className="text-[10px] font-bold text-rose-400 uppercase">
              {t('Banned Members', 'Anggota Diblokir')} ({bannedMembers.length})
            </span>
            {bannedMembers.map((bm) => (
              <div
                key={bm.id}
                className="p-2 rounded-xl bg-[#141824] flex items-center justify-between text-xs"
              >
                <span className="text-slate-300">{bm.displayName}</span>
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    await muteKickBanCircleMember(circle.id, bm.uid, 'unban');
                    soundManager.playConfirm();
                    addToast(t('Circle ban removed.', 'Blokir Circle dicabut.'), 'info');
                    onRefresh();
                  }}
                  className="text-[11px] font-bold text-[#38bdf8] cursor-pointer"
                >
                  Unban
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
