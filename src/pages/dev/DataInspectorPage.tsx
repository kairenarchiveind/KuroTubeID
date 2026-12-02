import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Copy,
  Database,
  Download,
  Folder,
  Mail,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { authService, dataService, UserRole, AuthUser } from '../../services';
import { COLLECTIONS, idbGetAll, idbPut, idbDelete } from '../../services/local/indexedDb';
import { seedInitialDemoData } from '../../services/seedData';
import { useWindowedItems } from '../../components/common/WindowedList';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { logger } from '../../utils/logger';
import { useT } from '../../i18n';

const DataInspectorPageInner: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { t, tf } = useT();
  const mountedRef = useRef(true);

  const [activeCollection, setActiveCollection] = useState<string>('users');
  const [collectionDocs, setCollectionDocs] = useState<any[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [allUsers, setAllUsers] = useState<AuthUser[]>([]);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const [docs, users] = await Promise.all([
        idbGetAll(activeCollection),
        idbGetAll('users'),
      ]);
      if (!mountedRef.current) return;
      const safeDocs = Array.isArray(docs) ? docs : [];
      setCollectionDocs(safeDocs);
      setSelectedDoc((prev: any) => {
        if (safeDocs.length === 0) return null;
        if (prev && safeDocs.some((d: any) => d?.id === prev?.id)) return prev;
        return safeDocs[0];
      });
      setAllUsers(Array.isArray(users) ? users : []);
      setCurrentUser(authService.getCurrentUser());
    } catch (e) {
      logger.error('DataInspectorPage', 'Failed refreshing inspector data', { err: e });
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, [activeCollection]);

  useEffect(() => {
    mountedRef.current = true;
    refreshData();
    return () => {
      mountedRef.current = false;
    };
  }, [refreshData]);

  const { visibleItems: visibleDocs, hasMore, sentinelRef } = useWindowedItems(
    collectionDocs,
    30,
    30
  );

  const formattedSelectedJson = useMemo(() => {
    if (!selectedDoc) return '';
    try {
      return JSON.stringify(selectedDoc, null, 2);
    } catch {
      return '{}';
    }
  }, [selectedDoc]);

  const handleSwitchUser = useCallback(
    async (uid: string) => {
      try {
        const u = await authService.switchUser(uid);
        if (!mountedRef.current) return;
        soundManager.playConfirm();
        setCurrentUser(u);
        addToast(tf("switchedTo", "Beralih ke @{username} ({role})", { username: u.username, role: u.role }), 'success');
        refreshData();
      } catch (err: any) {
        if (mountedRef.current) addToast(err?.message || t('Failed to switch account', 'Gagal beralih akun'), 'error');
      }
    },
    [addToast, refreshData, t]
  );

  const handleRoleChange = useCallback(
    async (uid: string, newRole: UserRole) => {
      try {
        const list = await idbGetAll('users');
        if (!mountedRef.current) return;
        const user = Array.isArray(list) ? list.find((u: any) => u?.id === uid) : null;
        if (user) {
          user.role = newRole;
          user.updatedAt = new Date().toISOString();
          await idbPut('users', user);
          if (!mountedRef.current) return;
          soundManager.playConfirm();
          addToast(tf("role", "Peran @{username} -> {newRole}", { username: user.username, newRole }), 'success');
          refreshData();
        }
      } catch (e: any) {
        if (mountedRef.current) addToast(e?.message || t('Failed to change role', 'Gagal mengubah peran'), 'error');
      }
    },
    [addToast, refreshData, t]
  );

  const handleExportJson = useCallback(async () => {
    try {
      const data = await dataService.exportAllData();
      const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', jsonString);
      downloadAnchor.setAttribute('download', `kurotube_backup_${Date.now()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      soundManager.playConfirm();
      if (mountedRef.current) {
        addToast(t('Data exported to JSON', 'Data diekspor ke JSON'), 'success');
      }
    } catch (err: any) {
      if (mountedRef.current) {
        addToast(t('Failed to export data: ', 'Gagal ekspor data: ') + (err?.message || ''), 'error');
      }
    }
  }, [addToast, t]);

  const handleResetData = useCallback(async () => {
    if (window.confirm(t('Reset the entire local database and reload demo data?', 'Reset seluruh database lokal dan muat ulang data demo?'))) {
      setLoading(true);
      try {
        await dataService.resetAllData();
        await seedInitialDemoData();
        soundManager.playCancel();
        if (!mountedRef.current) return;
        await refreshData();
        if (mountedRef.current) {
          addToast(t('Database reset to demo data', 'Database direset ke data demo'), 'info');
        }
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    }
  }, [refreshData, addToast, t]);

  const handleDeleteSelectedDoc = useCallback(async () => {
    if (!selectedDoc) return;
    if (window.confirm(tf("deleteDocument", "Hapus dokumen {path}?", { path: selectedDoc.id || selectedDoc.path }))) {
      await idbDelete(activeCollection, selectedDoc.id || selectedDoc.path);
      soundManager.playCancel();
      if (!mountedRef.current) return;
      addToast(t('Document deleted', 'Dokumen dihapus'), 'info');
      refreshData();
    }
  }, [selectedDoc, activeCollection, addToast, refreshData, t]);

  const handleCopyJson = useCallback(async () => {
    if (!formattedSelectedJson) return;
    try {
      await navigator.clipboard?.writeText(formattedSelectedJson);
      soundManager.playConfirm();
      setCopiedJson(true);
      addToast(t('JSON copied', 'JSON disalin'), 'success');
      window.setTimeout(() => {
        if (mountedRef.current) setCopiedJson(false);
      }, 1500);
    } catch {
      addToast(t('Failed to copy JSON', 'Gagal menyalin JSON'), 'error');
    }
  }, [formattedSelectedJson, addToast, t]);

  const handleGoMailbox = useCallback(() => navigate('/dev/mailbox'), [navigate]);

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#00040C] text-slate-100 pb-24 font-['KuroFont'] select-none overflow-x-hidden">
      {/* Sticky Compact Top App Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-2 px-3 py-2.5 bg-[#00040C]/95 border-b border-[#192338]">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate(-1)}
            aria-label={t('Back', 'Kembali')}
            className="kuro-press p-1.5 rounded-full hover:bg-white/10 transition-colors duration-150 text-slate-200 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.2} />
          </button>

          <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/35 text-[#38bdf8] flex items-center justify-center shrink-0">
            <Database className="w-4 h-4" strokeWidth={2.2} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm sm:text-base font-black text-white truncate">
                Dev Data Inspector
              </h1>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/35 shrink-0">
                DEV
              </span>
            </div>
            <p className="text-[11px] text-slate-400 truncate">
              {t('Local DB, role simulation & JSON export', 'DB lokal, simulasi peran & ekspor JSON')}
            </p>
          </div>
        </div>

        <button
          type="button"
          data-sfx="navigation"
          onClick={handleGoMailbox}
          className="kuro-press px-2.5 py-1.5 rounded-xl bg-[#11192b] hover:bg-[#17233b] border border-[#243454] text-xs font-bold text-[#38bdf8] inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors duration-150"
        >
          <Mail className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span>Mailbox</span>
        </button>
      </div>

      <div className="w-full min-w-0 max-w-lg mx-auto px-3 pt-3 space-y-3">
        {/* Quick Actions Strip */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            data-sfx="none"
            onClick={handleExportJson}
            className="kuro-press px-3 py-2 rounded-xl bg-emerald-950/40 border border-emerald-500/40 hover:bg-emerald-900/50 text-xs font-bold text-emerald-300 inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors duration-150"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>{t('Export JSON', 'Ekspor JSON')}</span>
          </button>

          <button
            type="button"
            data-sfx="none"
            onClick={handleResetData}
            disabled={loading}
            className="kuro-press px-3 py-2 rounded-xl bg-rose-950/40 border border-rose-500/40 hover:bg-rose-900/50 text-xs font-bold text-rose-300 disabled:opacity-50 inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors duration-150"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>Reset DB</span>
          </button>
        </div>

        {/* Active User & Quick Switcher Card */}
        <div className="p-3.5 rounded-2xl bg-[#0b1120] border border-[#1a253d] space-y-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#2596be]/20 border border-[#2596be]/40 text-[#38bdf8] flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4" strokeWidth={2.2} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-bold text-white truncate">
                  {currentUser ? `${currentUser.displayName}` : t('Guest', 'Tamu (Guest)')}
                </span>
                {currentUser && (
                  <span className="text-[11px] text-slate-400 truncate">
                    @{currentUser.username}
                  </span>
                )}
                {currentUser && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-violet-500/20 text-violet-300 border border-violet-500/35 shrink-0">
                    {currentUser.role}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-500 block truncate">
                UID: <code className="text-slate-400 font-mono">{currentUser?.id || 'guest'}</code>
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#162036]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              {t('Switch Test Account', 'Ganti Akun Uji')}
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
              {allUsers.map((u) => {
                const isActive = currentUser?.id === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    data-sfx="none"
                    onClick={() => handleSwitchUser(u.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#2596be] text-white shadow-sm'
                        : 'bg-[#121a2d] text-slate-300 hover:bg-[#19243d] border border-[#22304d]'
                    }`}
                  >
                    <span>{(u.displayName ?? 'User').split(' ')[0]}</span>
                    <span className="text-[10px] opacity-75">({u.role})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Collection Navigator Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {COLLECTIONS.map((col) => {
            const isSelected = activeCollection === col;
            return (
              <button
                key={col}
                type="button"
                data-sfx="navigation"
                onClick={() => setActiveCollection(col)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-white shadow-sm'
                    : 'bg-[#0e1526] border border-[#1d2842] text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                <Folder className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                <span>{col}</span>
              </button>
            );
          })}
        </div>

        {/* Main Grid: Document List & JSON Viewer */}
        <div className="grid grid-cols-1 gap-3">
          {/* Document List */}
          <div className="min-w-0 bg-[#0b1120] border border-[#1b253c] rounded-2xl p-3 flex flex-col max-h-[270px]">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-2 mb-2 border-b border-[#192338] shrink-0">
              <span className="font-semibold">
                {t('Documents', 'Dokumen')} ({collectionDocs.length})
              </span>
              <button
                type="button"
                data-sfx="regular"
                onClick={refreshData}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#38bdf8] hover:text-cyan-300 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                <span>{t('Refresh', 'Segarkan')}</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-0.5">
              {collectionDocs.length === 0 ? (
                <div className="py-8 text-center text-slate-500 text-xs">
                  {tf("collectionIsEmpty", "Koleksi \"{activeCollection}\" kosong.", { activeCollection })}
                </div>
              ) : (
                <>
                  {visibleDocs.map((doc, idx) => {
                    const docId = doc?.id || doc?.path || `item_${idx}`;
                    const isSelected =
                      selectedDoc?.id === doc?.id ||
                      (doc?.path && selectedDoc?.path === doc.path);
                    return (
                      <div
                        key={docId}
                        data-sfx="regular"
                        onClick={() => setSelectedDoc(doc)}
                        className={`kuro-compact-row p-2.5 rounded-xl border cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#162138] border-[#2596be]'
                            : 'bg-[#080d18] border-[#172036] hover:border-[#253352]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold text-cyan-400 truncate">
                            {docId}
                          </span>
                          {doc?.role && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 font-bold shrink-0">
                              {doc.role}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-300 truncate mt-0.5">
                          {doc?.title ||
                            doc?.name ||
                            doc?.displayName ||
                            doc?.text ||
                            doc?.subject ||
                            JSON.stringify(doc ?? {}).slice(0, 48)}
                        </p>
                      </div>
                    );
                  })}
                  {hasMore && (
                    <div
                      ref={sentinelRef}
                      className="h-8 flex items-center justify-center text-xs text-slate-500"
                    >
                      {t('Loading...', 'Memuat...')}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Document Detail Viewer */}
          <div className="min-w-0 bg-[#0b1120] border border-[#1b253c] rounded-2xl p-3 flex flex-col justify-between">
            {selectedDoc ? (
              <div className="flex flex-col flex-1 min-h-0">
                <div className="flex items-center justify-between gap-2 border-b border-[#192338] pb-2.5 mb-2.5 flex-wrap">
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      {t('Document ID', 'ID Dokumen')}
                    </span>
                    <code className="text-xs sm:text-sm font-bold text-white font-mono truncate block max-w-[200px] sm:max-w-[300px]">
                      {selectedDoc.id || selectedDoc.path}
                    </code>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {activeCollection === 'users' && (
                      <select
                        value={selectedDoc.role || 'viewer'}
                        onChange={(e) =>
                          handleRoleChange(selectedDoc.id, e.target.value as UserRole)
                        }
                        aria-label={t('Select role', 'Pilih peran')}
                        className="bg-[#070b14] border border-[#22304d] rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-200 outline-none"
                      >
                        <option value="viewer">Viewer</option>
                        <option value="creator">Creator</option>
                        <option value="moderator">Moderator</option>
                        <option value="admin">Admin</option>
                      </select>
                    )}

                    <button
                      type="button"
                      data-sfx="none"
                      onClick={handleCopyJson}
                      aria-label={t('Copy JSON', 'Salin JSON')}
                      className="p-1.5 rounded-lg bg-[#121a2d] hover:bg-[#1a2640] border border-[#22304d] text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title={t('Copy JSON', 'Salin JSON')}
                    >
                      {copiedJson ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      data-sfx="none"
                      onClick={handleDeleteSelectedDoc}
                      aria-label={t('Delete document', 'Hapus dokumen')}
                      className="px-2.5 py-1 rounded-lg bg-rose-950/40 border border-rose-700/50 text-[11px] font-bold text-rose-300 hover:bg-rose-900/50 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{t('Delete', 'Hapus')}</span>
                    </button>
                  </div>
                </div>

                {/* JSON Viewer */}
                <div className="flex-1 overflow-auto bg-[#060911] border border-[#162036] rounded-xl p-3 font-mono text-[11px] leading-relaxed text-slate-300 select-text">
                  <pre className="whitespace-pre-wrap break-words">{formattedSelectedJson}</pre>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-500 text-xs py-10">
                <Database className="w-7 h-7 mb-2 text-slate-600" />
                <span>{t('Select a document to view JSON details.', 'Pilih dokumen untuk melihat detail JSON.')}</span>
              </div>
            )}

            <div className="pt-2.5 mt-2.5 border-t border-[#162036] text-[10px] text-slate-500 flex items-center justify-between gap-2">
              <span className="truncate">DB: kurotube_local_db</span>
              <span className="inline-flex items-center gap-1 text-emerald-400/90 font-semibold shrink-0">
                <ShieldCheck className="w-3 h-3" />
                <span>Policy Guard</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DataInspectorPage = React.memo(DataInspectorPageInner);
