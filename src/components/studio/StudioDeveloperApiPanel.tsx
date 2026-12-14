import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  KeyRound,
  Play,
  Plus,
  RefreshCw,
  RotateCw,
  Send,
  ShieldAlert,
  Trash2,
  Webhook,
} from 'lucide-react';
import {
  ALLOWED_API_SCOPES,
  ALLOWED_WEBHOOK_EVENTS,
  ApiUsageDashboardSummary,
  createCreatorApiKey,
  createWebhookSubscription,
  dispatchCreatorApiRequest,
  getApiUsageDashboard,
  getCreatorApiDocumentation,
  listCreatorApiKeys,
  listWebhookDeliveries,
  listWebhookSubscriptions,
  retryWebhookDelivery,
  revokeCreatorApiKey,
  revokeWebhookSubscription,
  rotateCreatorApiKey,
  rotateWebhookSecret,
  toggleWebhookSubscription,
  triggerWebhookEvent,
} from '../../services/creatorApiService';
import {
  ApiKeyDoc,
  AuthUser,
  CreatorApiScope,
  WebhookDeliveryDoc,
  WebhookEventType,
  WebhookSubscriptionDoc,
} from '../../types';
import { useToastStore } from '../../store/useToastStore';
import { getIntlLocale, useT } from '../../i18n';

interface StudioDeveloperApiPanelProps {
  currentUser: AuthUser;
}

type DevSubTab = 'keys' | 'webhooks' | 'dashboard' | 'docs';

export const StudioDeveloperApiPanel: React.FC<StudioDeveloperApiPanelProps> = ({ currentUser }) => {
  const { addToast } = useToastStore();
  const { language, t, tf } = useT();
  const locale = getIntlLocale(language);
  const [subTab, setSubTab] = useState<DevSubTab>('keys');
  const [keys, setKeys] = useState<ApiKeyDoc[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookSubscriptionDoc[]>([]);
  const [deliveries, setDeliveries] = useState<WebhookDeliveryDoc[]>([]);
  const [usageWindow, setUsageWindow] = useState<'24h' | '7d' | '30d'>('7d');
  const [dashboard, setDashboard] = useState<ApiUsageDashboardSummary | null>(null);
  const [loading, setLoading] = useState(false);

  // One-time secret reveal states
  const [revealedApiKey, setRevealedApiKey] = useState<string | null>(null);
  const [revealedWebhookSecret, setRevealedWebhookSecret] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Create API key form
  const [newKeyName, setNewKeyName] = useState('');
  const [newKeyScopes, setNewKeyScopes] = useState<CreatorApiScope[]>(['channel:read', 'videos:read']);
  const [newKeyRpm, setNewKeyRpm] = useState(60);

  // Create webhook form
  const [newHookName, setNewHookName] = useState('');
  const [newHookUrl, setNewHookUrl] = useState('https://example.com/webhooks/kurotube');
  const [newHookEvents, setNewHookEvents] = useState<WebhookEventType[]>([
    'new_comment',
    'new_upload',
    'new_follower',
  ]);

  // Interactive API tester
  const [testerBearerKey, setTesterBearerKey] = useState('');
  const [testerEndpoint, setTesterEndpoint] = useState<
    'GET /v1/channel/stats' | 'GET /v1/videos' | 'POST /v1/videos/drafts'
  >('GET /v1/channel/stats');
  const [testerDraftTitle, setTesterDraftTitle] = useState(
    t('New Episode Draft via API', 'Draf Episode Baru via API')
  );
  const [testerResult, setTesterResult] = useState<string>('');
  const [testerRunning, setTesterRunning] = useState(false);

  const docs = React.useMemo(() => getCreatorApiDocumentation(), [language]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [kList, wList, dList, dash] = await Promise.all([
        listCreatorApiKeys(currentUser),
        listWebhookSubscriptions(currentUser),
        listWebhookDeliveries(currentUser),
        getApiUsageDashboard({ window: usageWindow, actor: currentUser }),
      ]);
      setKeys(kList);
      setWebhooks(wList);
      setDeliveries(dList);
      setDashboard(dash);
    } catch (err: any) {
      addToast(err?.message || t('Failed to load Studio API data.', 'Gagal memuat data API Studio.'), 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast, currentUser, t, usageWindow]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
      addToast(t('Copied to clipboard', 'Disalin ke clipboard'), 'success');
    } catch {
      addToast(t('Failed to copy text.', 'Gagal menyalin teks.'), 'error');
    }
  };

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await createCreatorApiKey({
        name: newKeyName || 'Creator App Key',
        scopes: newKeyScopes,
        rateLimit: { requestsPerMinute: newKeyRpm, burstLimit: Math.min(15, newKeyRpm) },
        actor: currentUser,
      });
      setRevealedApiKey(res.plaintextKey);
      setTesterBearerKey(res.plaintextKey);
      setNewKeyName('');
      addToast(
        t(
          'API key created. Save it now because it is only shown once.',
          'API key berhasil dibuat. Simpan sekarang karena hanya tampil sekali.'
        ),
        'success'
      );
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to create API key.', 'Gagal membuat API key.'), 'error');
    }
  };

  const handleRotateKey = async (keyId: string) => {
    try {
      const res = await rotateCreatorApiKey(keyId, currentUser);
      setRevealedApiKey(res.plaintextKey);
      setTesterBearerKey(res.plaintextKey);
      addToast(
        t(
          'API key rotated. The previous key was deactivated immediately.',
          'API key dirotasi. Key lama langsung dinonaktifkan.'
        ),
        'success'
      );
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to rotate API key.', 'Gagal merotasi API key.'), 'error');
    }
  };

  const handleRevokeKey = async (keyId: string) => {
    try {
      await revokeCreatorApiKey(keyId, currentUser);
      addToast(t('API key permanently revoked.', 'API key dicabut secara permanen.'), 'info');
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to revoke API key.', 'Gagal mencabut API key.'), 'error');
    }
  };

  const handleCreateWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await createWebhookSubscription({
        name: newHookName || 'Webhook Endpoint',
        endpointUrl: newHookUrl,
        events: newHookEvents,
        actor: currentUser,
      });
      setRevealedWebhookSecret(res.signingSecret);
      setNewHookName('');
      addToast(
        t(
          'Webhook created. Copy your HMAC signing secret now.',
          'Webhook dibuat. Salin HMAC signing secret Anda sekarang.'
        ),
        'success'
      );
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to create webhook.', 'Gagal membuat webhook.'), 'error');
    }
  };

  const handleToggleWebhook = async (wh: WebhookSubscriptionDoc) => {
    try {
      await toggleWebhookSubscription(wh.id, !wh.enabled, currentUser);
      addToast(
        !wh.enabled ? t('Webhook enabled.', 'Webhook diaktifkan.') : t('Webhook paused.', 'Webhook dijeda.'),
        'info'
      );
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to update webhook status.', 'Gagal mengubah status webhook.'), 'error');
    }
  };

  const handleRotateWebhookSecret = async (whId: string) => {
    try {
      const res = await rotateWebhookSecret(whId, currentUser);
      setRevealedWebhookSecret(res.signingSecret);
      addToast(
        t('Webhook signing secret rotated.', 'Secret penandatanganan webhook berhasil dirotasi.'),
        'success'
      );
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to rotate webhook secret.', 'Gagal merotasi secret webhook.'), 'error');
    }
  };

  const handleRevokeWebhook = async (whId: string) => {
    try {
      await revokeWebhookSubscription(whId, currentUser);
      addToast(t('Webhook revoked.', 'Webhook dicabut.'), 'info');
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to revoke webhook.', 'Gagal mencabut webhook.'), 'error');
    }
  };

  const handleSendTestWebhookEvent = async (eventType: WebhookEventType) => {
    try {
      const res = await triggerWebhookEvent({
        eventType,
        channelId: webhooks.find((w) => w.enabled && !w.revokedAt)?.channelId || 'ch_studio',
        ownerUid: currentUser.id,
        data: { testDispatch: true, triggeredBy: currentUser.username, at: new Date().toISOString() },
      });
      if (res.length === 0) {
        addToast(
          tf("noActiveWebhookIsSubscribedTo", "Tidak ada webhook aktif yang berlangganan event {eventType}.", { eventType }),
          'info'
        );
      } else {
        const delivered = res.filter((d) => d.status === 'delivered').length;
        addToast(
          delivered > 0
            ? tf("webhookSDelivered", "{delivered} webhook berhasil dikirim.", { delivered })
            : t(
                'Delivery attempted and logged (check endpoint CORS/server if status is retrying).',
                'Pengiriman dicoba & dicatat ke log (periksa CORS/server endpoint bila status retrying).'
              ),
          delivered > 0 ? 'success' : 'info'
        );
      }
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Failed to trigger webhook event.', 'Gagal memicu event webhook.'), 'error');
    }
  };

  const handleRetryDelivery = async (deliveryId: string) => {
    try {
      const res = await retryWebhookDelivery(deliveryId, currentUser);
      addToast(
        res.status === 'delivered'
          ? t('Redelivery succeeded!', 'Pengiriman ulang berhasil!')
          : t(
              `Attempt ${res.attemptCount}/${res.maxAttempts} finished (${res.status}).`,
              `Percobaan ${res.attemptCount}/${res.maxAttempts} selesai (${res.status}).`
            ),
        res.status === 'delivered' ? 'success' : 'info'
      );
      await loadAll();
    } catch (err: any) {
      addToast(err?.message || t('Retry failed.', 'Retry gagal.'), 'error');
      await loadAll();
    }
  };

  const handleRunTester = async () => {
    setTesterRunning(true);
    try {
      const [method, path] = testerEndpoint.split(' ') as ['GET' | 'POST', string];
      const res = await dispatchCreatorApiRequest({
        bearerKey: testerBearerKey,
        method,
        path,
        query: path === '/v1/videos' ? { limit: 10, cursor: 0 } : undefined,
        body:
          path === '/v1/videos/drafts'
            ? { title: testerDraftTitle, zone: 'anime', visibility: 'private' }
            : undefined,
      });
      setTesterResult(JSON.stringify(res, null, 2));
      await loadAll();
    } finally {
      setTesterRunning(false);
    }
  };

  return (
    <div className="space-y-4 text-slate-100" data-testid="studio_developer_api_panel">
      {/* Compact Header & Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#182133]">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#38bdf8]" />
            <span>{t('Creator API, Webhooks & Integration Analytics', 'Creator API, Webhooks & Analitik Integrasi')}</span>
          </h2>
          <p className="text-[11px] text-slate-400">
            {t(
              'Manage SHA-256 hashed API keys, rate-limited REST endpoints, and HMAC-SHA256 signed webhooks.',
              'Kelola API key bertanda hash SHA-256, endpoint REST berbatas laju, dan webhook bertanda HMAC-SHA256.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadAll()}
          disabled={loading}
          className="min-h-[36px] px-3 rounded-xl bg-[#111827] border border-[#242e44] text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#1a2235]"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{t('Reload', 'Muat Ulang')}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="tablist">
        {(
          [
            { id: 'keys', label: 'API Keys', icon: KeyRound },
            { id: 'webhooks', label: 'Webhooks', icon: Webhook },
            { id: 'dashboard', label: t('Usage & Tester', 'Penggunaan & Uji'), icon: Activity },
            { id: 'docs', label: t('Documentation', 'Dokumentasi'), icon: BookOpen },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(tab.id)}
              className={`min-h-[42px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                active
                  ? 'bg-white text-[#050811] border-white'
                  : 'bg-[#0b101d] text-slate-300 border-[#1f293d] hover:border-slate-500'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* One-time secret reveal banners */}
      {revealedApiKey && (
        <div
          className="p-3 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 space-y-2"
          role="alert"
          data-testid="one_time_api_key_banner"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-300">
              {t('New API Key (Shown Once Only)', 'API Key Baru (Ditampilkan Hanya Sekali)')}
            </span>
            <button
              type="button"
              onClick={() => setRevealedApiKey(null)}
              className="text-[11px] font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              {t('Close', 'Tutup')}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 min-w-0 p-2 rounded-xl bg-black/60 border border-emerald-500/30 text-[11px] font-mono text-emerald-200 break-all">
              {revealedApiKey}
            </code>
            <button
              type="button"
              onClick={() => void handleCopy(revealedApiKey, 'reveal-key')}
              className="min-h-[40px] px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {copiedId === 'reveal-key' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{t('Copy', 'Salin')}</span>
            </button>
          </div>
          <p className="text-[10px] text-emerald-200/80">
            {t(
              'Only the SHA-256 hash is stored in the database. Rotate the key if lost.',
              'Hanya hash SHA-256 yang disimpan di basis data. Jika hilang, lakukan rotasi key.'
            )}
          </p>
        </div>
      )}

      {revealedWebhookSecret && (
        <div
          className="p-3 rounded-2xl bg-sky-950/50 border border-sky-500/40 space-y-2"
          role="alert"
          data-testid="one_time_webhook_secret_banner"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-sky-300">
              {t('Webhook HMAC Signing Secret (Shown Once Only)', 'HMAC Signing Secret Webhook (Hanya Sekali Tampil)')}
            </span>
            <button
              type="button"
              onClick={() => setRevealedWebhookSecret(null)}
              className="text-[11px] font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              {t('Close', 'Tutup')}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 min-w-0 p-2 rounded-xl bg-black/60 border border-sky-500/30 text-[11px] font-mono text-sky-200 break-all">
              {revealedWebhookSecret}
            </code>
            <button
              type="button"
              onClick={() => void handleCopy(revealedWebhookSecret, 'reveal-whsec')}
              className="min-h-[40px] px-3 rounded-xl bg-sky-600 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {copiedId === 'reveal-whsec' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{t('Copy', 'Salin')}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: API KEYS */}
      {subTab === 'keys' && (
        <div className="space-y-3">
          <form
            onSubmit={handleCreateKey}
            className="p-3.5 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-3"
          >
            <div className="text-xs font-bold text-white">{t('Create New API Key', 'Buat API Key Baru')}</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                placeholder={t('Integration name (e.g. OBS Automation)', 'Nama integrasi (mis. OBS Automation)')}
                aria-label={t('API Key Name', 'Nama API Key')}
                className="sm:col-span-2 min-h-[42px] rounded-xl bg-[#050912] border border-[#242e44] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
              />
              <div className="flex items-center gap-1.5">
                <label htmlFor="key-rpm" className="text-[11px] text-slate-400 shrink-0">
                  RPM:
                </label>
                <input
                  id="key-rpm"
                  type="number"
                  min={5}
                  max={600}
                  value={newKeyRpm}
                  onChange={(e) => setNewKeyRpm(Number(e.target.value))}
                  className="w-full min-h-[42px] rounded-xl bg-[#050912] border border-[#242e44] px-2.5 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {ALLOWED_API_SCOPES.map((sc) => {
                const checked = newKeyScopes.includes(sc);
                return (
                  <label
                    key={sc}
                    className={`min-h-[38px] px-2.5 rounded-xl border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      checked
                        ? 'bg-[#183148] border-[#38bdf8]/50 text-[#7dd3fc]'
                        : 'bg-[#050912] border-[#242e44] text-slate-400'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        setNewKeyScopes((prev) =>
                          e.target.checked ? [...prev, sc] : prev.filter((x) => x !== sc)
                        );
                      }}
                    />
                    <span>{sc}</span>
                  </label>
                );
              })}
            </div>

            <button
              type="submit"
              data-testid="create_api_key_btn"
              className="min-h-[42px] px-4 rounded-xl bg-white text-[#050811] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-slate-200"
            >
              <Plus className="w-4 h-4" />
              <span>{t('Issue API Key', 'Terbitkan API Key')}</span>
            </button>
          </form>

          <div className="space-y-2">
            {keys.length === 0 ? (
              <div className="p-4 rounded-2xl bg-[#0b101d] border border-[#1f293d] text-xs text-slate-400 text-center">
                {t('No API keys yet. Create your first key above to access Creator REST endpoints.', 'Belum ada API key. Buat key pertama di atas untuk mengakses endpoint REST Creator.')}
              </div>
            ) : (
              keys.map((k) => (
                <div
                  key={k.id}
                  className="p-3 rounded-2xl bg-[#0b101d] border border-[#1f293d] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-white">{k.name}</span>
                      <code className="px-1.5 py-0.5 rounded bg-black/50 text-[10px] font-mono text-slate-300">
                        {k.keyPrefix}••••
                      </code>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          k.status === 'active'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {k.status === 'active' ? t('Active', 'Aktif') : t('Revoked', 'Dicabut')}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {k.scopes.map((sc) => (
                        <span
                          key={sc}
                          className="px-1.5 py-0.5 rounded bg-[#141c2f] text-[10px] text-[#7dd3fc] font-mono"
                        >
                          {sc}
                        </span>
                      ))}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {t('Usage:', 'Pemakaian:')} {k.usageCount} {t('calls', 'panggilan')} • {t('Limit', 'Limit')} {k.rateLimit.requestsPerMinute} req/{t('min', 'mnt')} •{' '}
                      {k.lastUsedAt
                        ? `${t('Last used:', 'Terakhir:')} ${new Date(k.lastUsedAt).toLocaleString(locale)} (${k.lastUsedEndpoint || ''})`
                        : t('Never used', 'Belum pernah dipakai')}
                    </div>
                  </div>
                  {k.status === 'active' && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleRotateKey(k.id)}
                        className="min-h-[38px] px-2.5 rounded-xl bg-[#182235] border border-[#2a3854] text-[11px] font-semibold text-white inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>{t('Rotate', 'Rotasi')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleRevokeKey(k.id)}
                        className="min-h-[38px] px-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-[11px] font-semibold text-rose-300 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t('Revoke', 'Cabut')}</span>
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: WEBHOOKS */}
      {subTab === 'webhooks' && (
        <div className="space-y-3">
          <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-[11px] text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <span>
              {t(
                'In client WebView/SPA mode, HTTP POST deliveries to external endpoints use direct fetch and are subject to the destination endpoint CORS policy. In Cloud Functions deployments, deliveries run server-to-server without CORS limits.',
                'Pada mode WebView/SPA klien, pengiriman HTTP POST ke endpoint eksternal memakai `fetch` langsung dan tunduk pada kebijakan CORS endpoint tujuan. Pada deployment Cloud Functions, pengiriman dilakukan server-to-server tanpa batas CORS.'
              )}
            </span>
          </div>

          <form
            onSubmit={handleCreateWebhook}
            className="p-3.5 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-2.5"
          >
            <div className="text-xs font-bold text-white">{t('Add Webhook Subscription', 'Tambah Langganan Webhook')}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={newHookName}
                onChange={(e) => setNewHookName(e.target.value)}
                placeholder={t('Webhook name (e.g. Discord Relay)', 'Nama webhook (mis. Discord Relay)')}
                aria-label={t('Webhook Name', 'Nama Webhook')}
                className="min-h-[42px] rounded-xl bg-[#050912] border border-[#242e44] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
              />
              <input
                type="url"
                value={newHookUrl}
                onChange={(e) => setNewHookUrl(e.target.value)}
                placeholder={t('https://your-domain.com/webhook', 'https://domain-anda.com/webhook')}
                aria-label={t('Webhook Endpoint URL', 'Endpoint URL Webhook')}
                className="min-h-[42px] rounded-xl bg-[#050912] border border-[#242e44] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {ALLOWED_WEBHOOK_EVENTS.map((ev) => {
                const checked = newHookEvents.includes(ev);
                return (
                  <label
                    key={ev}
                    className={`min-h-[38px] px-2.5 rounded-xl border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      checked
                        ? 'bg-[#183148] border-[#38bdf8]/50 text-[#7dd3fc]'
                        : 'bg-[#050912] border-[#242e44] text-slate-400'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        setNewHookEvents((prev) =>
                          e.target.checked ? [...prev, ev] : prev.filter((x) => x !== ev)
                        );
                      }}
                    />
                    <span>{ev}</span>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                className="min-h-[42px] px-4 rounded-xl bg-white text-[#050811] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t('Save Webhook', 'Simpan Webhook')}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleSendTestWebhookEvent('new_upload')}
                className="min-h-[42px] px-3 rounded-xl bg-[#182235] border border-[#2a3854] text-xs font-semibold text-sky-300 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t('Test new_upload Event', 'Uji Event new_upload')}</span>
              </button>
            </div>
          </form>

          {webhooks.map((wh) => (
            <div
              key={wh.id}
              className="p-3 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{wh.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        wh.revokedAt
                          ? 'bg-rose-500/20 text-rose-300'
                          : wh.enabled
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {wh.revokedAt ? t('Revoked', 'Revoked') : wh.enabled ? t('Active', 'Aktif') : t('Paused', 'Dijeda')}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 truncate">{wh.endpointUrl}</div>
                  <div className="text-[10px] text-slate-400">
                    {t('Events:', 'Event:')} {wh.events.join(', ')} • Secret: {wh.signingSecretHint} • {t('Max retries:', 'Maks retry:')} {wh.maxAttempts}x
                  </div>
                </div>
                {!wh.revokedAt && (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleToggleWebhook(wh)}
                      className="min-h-[36px] px-2.5 rounded-xl bg-[#182235] text-[11px] font-semibold text-white cursor-pointer"
                    >
                      {wh.enabled ? t('Pause', 'Jeda') : t('Enable', 'Aktifkan')}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleRotateWebhookSecret(wh.id)}
                      className="min-h-[36px] px-2.5 rounded-xl bg-[#182235] text-[11px] font-semibold text-sky-300 cursor-pointer"
                    >
                      {t('Rotate Secret', 'Rotasi Secret')}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleRevokeWebhook(wh.id)}
                      className="min-h-[36px] px-2.5 rounded-xl bg-rose-500/15 text-[11px] font-semibold text-rose-300 cursor-pointer"
                    >
                      {t('Revoke', 'Cabut')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Delivery Logs */}
          <div className="p-3 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-2">
            <div className="text-xs font-bold text-white">
              {t('Webhook Delivery Logs (Max 5 Retries + Dead Letter)', 'Log Pengiriman Webhook (Maks 5 Retry + Dead Letter)')}
            </div>
            {deliveries.length === 0 ? (
              <div className="text-[11px] text-slate-400">
                {t('No webhook event deliveries yet.', 'Belum ada pengiriman event webhook.')}
              </div>
            ) : (
              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {deliveries.map((d) => (
                  <div
                    key={d.id}
                    className="p-2.5 rounded-xl bg-[#050912] border border-[#182133] flex items-center justify-between gap-2 text-[11px]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-slate-200">{d.eventType}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                            d.status === 'delivered'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : d.status === 'dead_letter'
                                ? 'bg-rose-500/20 text-rose-300'
                                : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {d.status}
                        </span>
                        <span className="text-slate-500">
                          ({d.attemptCount}/{d.maxAttempts})
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        ID: {d.eventId} {d.lastError ? `• ${d.lastError}` : ''}
                      </div>
                    </div>
                    {d.status === 'retrying' && (
                      <button
                        type="button"
                        onClick={() => void handleRetryDelivery(d.id)}
                        className="min-h-[34px] px-2.5 rounded-lg bg-[#182235] text-[10px] font-bold text-sky-300 shrink-0 cursor-pointer"
                      >
                        {t('Retry', 'Ulangi')}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: USAGE DASHBOARD & LIVE REST TESTER */}
      {subTab === 'dashboard' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-white">
              {t('API & Webhook Usage Metrics (Live Data)', 'Metrik Penggunaan API & Webhook (Data Real)')}
            </span>
            <div className="flex gap-1">
              {(['24h', '7d', '30d'] as const).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setUsageWindow(w)}
                  className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                    usageWindow === w
                      ? 'bg-white text-[#050811]'
                      : 'bg-[#111827] text-slate-400 border border-[#242e44]'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {dashboard && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-3 rounded-2xl bg-[#0b101d] border border-[#1f293d]">
                <div className="text-[10px] text-slate-400">{t('Total Calls', 'Total Panggilan')}</div>
                <div className="text-lg font-bold text-white">{dashboard.totalCalls}</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#0b101d] border border-[#1f293d]">
                <div className="text-[10px] text-slate-400">{t('Errors / Rate Limit', 'Error / Rate Limit')}</div>
                <div className="text-lg font-bold text-rose-300">
                  {dashboard.clientErrors + dashboard.serverErrors} ({dashboard.rateLimitedCalls} 429)
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#0b101d] border border-[#1f293d]">
                <div className="text-[10px] text-slate-400">{t('Avg Latency', 'Rata-rata Latensi')}</div>
                <div className="text-lg font-bold text-sky-300">{dashboard.avgLatencyMs} ms</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#0b101d] border border-[#1f293d]">
                <div className="text-[10px] text-slate-400">{t('Webhooks (OK / DLQ)', 'Webhook (OK / DLQ)')}</div>
                <div className="text-lg font-bold text-emerald-300">
                  {dashboard.webhookStats.delivered} / {dashboard.webhookStats.deadLetter}
                </div>
              </div>
            </div>
          )}

          {/* Live REST Endpoint Tester */}
          <div className="p-3.5 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-2.5">
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              <Play className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t('Creator API REST Endpoint Tester', 'Penguji Endpoint REST Creator API')}</span>
            </div>
            <input
              type="password"
              value={testerBearerKey}
              onChange={(e) => setTesterBearerKey(e.target.value)}
              placeholder={t('Paste your Bearer API key (krt_live_...)', 'Tempel Bearer API key Anda (krt_live_...)')}
              aria-label={t('Bearer API Key for endpoint test', 'Bearer API Key untuk uji endpoint')}
              className="w-full min-h-[40px] rounded-xl bg-[#050912] border border-[#242e44] px-3 text-xs font-mono text-white"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={testerEndpoint}
                onChange={(e) => setTesterEndpoint(e.target.value as any)}
                aria-label={t('Select REST Endpoint', 'Pilih Endpoint REST')}
                className="sm:col-span-2 min-h-[40px] rounded-xl bg-[#050912] border border-[#242e44] px-3 text-xs text-white"
              >
                <option value="GET /v1/channel/stats">GET /v1/channel/stats (channel:read)</option>
                <option value="GET /v1/videos">GET /v1/videos?limit=10 (videos:read)</option>
                <option value="POST /v1/videos/drafts">POST /v1/videos/drafts (videos:write_draft)</option>
              </select>
              <button
                type="button"
                disabled={testerRunning}
                onClick={() => void handleRunTester()}
                className="min-h-[40px] px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#050811] text-xs font-bold cursor-pointer"
              >
                {testerRunning ? t('Running...', 'Menjalankan...') : t('Send Request', 'Kirim Permintaan')}
              </button>
            </div>
            {testerEndpoint === 'POST /v1/videos/drafts' && (
              <input
                type="text"
                value={testerDraftTitle}
                onChange={(e) => setTesterDraftTitle(e.target.value)}
                placeholder={t('Private video draft title', 'Judul draf video privat')}
                className="w-full min-h-[38px] rounded-xl bg-[#050912] border border-[#242e44] px-3 text-xs text-white"
              />
            )}
            {testerResult && (
              <pre className="p-2.5 rounded-xl bg-black/70 border border-[#1f293d] text-[10px] font-mono text-emerald-200 overflow-x-auto max-h-56">
                {testerResult}
              </pre>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: DOCUMENTATION */}
      {subTab === 'docs' && (
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-2">
            <div className="font-bold text-white">{t('Authentication & Scopes', 'Autentikasi & Scopes')}</div>
            <div className="font-mono text-[11px] text-sky-300 bg-black/50 p-2 rounded-lg">
              {docs.authHeader}
            </div>
            <ul className="space-y-1 text-[11px] text-slate-300">
              {docs.scopes.map((s) => (
                <li key={s.scope}>
                  <code className="text-emerald-300 font-mono">{s.scope}</code> — {s.description}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-2">
            <div className="font-bold text-white">{t('Endpoints & Copy Examples', 'Endpoint & Contoh Salin')}</div>
            {docs.endpoints.map((ep) => (
              <div key={ep.path} className="p-2.5 rounded-xl bg-[#050912] border border-[#182133] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-sky-300">
                    {ep.method} {ep.path}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopy(ep.example, ep.path)}
                    className="px-2 py-1 rounded bg-[#182235] text-[10px] text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{t('Copy cURL', 'Salin cURL')}</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">{ep.description}</p>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-2xl bg-[#0b101d] border border-[#1f293d] space-y-2">
            <div className="font-bold text-white">
              {t('Rate Limit, Error Schema & Webhook HMAC Verification', 'Rate Limit, Error Schema & Verifikasi HMAC Webhook')}
            </div>
            <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-300">
              {docs.rateLimitHeaders.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="text-[11px] text-amber-200 flex items-start gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{docs.retrySemantics}</span>
            </p>
            <pre className="p-2.5 rounded-xl bg-black/70 border border-[#1f293d] text-[10px] font-mono text-sky-200 overflow-x-auto">
              {docs.verificationExample}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
