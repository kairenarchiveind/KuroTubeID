import { AuthUser, FunctionsService } from '../types';
import {
  rpcAdminDeleteCatalogItem,
  rpcAdminSaveMission,
  rpcAdminSaveSeasonalEvent,
  rpcAdminSaveShopItem,
  rpcBuyShopItem,
  rpcClaimMission,
  rpcDailyCheckIn,
  rpcEquipItem,
  rpcGetFullState,
  rpcGetLeaderboards,
  rpcRecordAction,
  rpcUpdateGamificationPreferences,
  rpcUseConsumableItem,
} from '../gamificationServer';
import {
  createCreatorApiKey,
  createWebhookSubscription,
  dispatchCreatorApiRequest,
  getApiUsageDashboard,
  listCreatorApiKeys,
  listWebhookDeliveries,
  listWebhookSubscriptions,
  retryWebhookDelivery,
  revokeCreatorApiKey,
  revokeWebhookSubscription,
  rotateCreatorApiKey,
  rotateWebhookSecret,
  toggleWebhookSubscription,
} from '../creatorApiService';
import { generateSocialMetaBundle, handleOEmbedRequest } from '../embedShareService';
import { generateFeedXml } from '../feedPortabilityService';
import {
  generateDigestBundle,
  getNotificationPreferences,
  saveNotificationPreferences,
} from '../notificationDigestService';
import { lt } from '../../i18n/langHelper';

export class LocalFunctionsService implements FunctionsService {
  private getCurrentUserFn: () => AuthUser | null;

  constructor(getCurrentUserFn: () => AuthUser | null = () => null) {
    this.getCurrentUserFn = getCurrentUserFn;
  }

  private requireActor(overrideActor?: AuthUser | null): AuthUser {
    const actor = overrideActor || this.getCurrentUserFn();
    if (!actor) {
      throw new Error(lt('Authentication is required for this action.', 'Autentikasi diperlukan untuk melakukan aksi ini.'));
    }
    return actor;
  }

  async call<TReq = any, TRes = any>(functionName: string, data?: TReq): Promise<TRes> {
    const payload = (data || {}) as any;

    switch (functionName) {
      case 'ping':
        return { status: 'ok', timestamp: Date.now() } as any;

      case 'generateVideoSummary':
        return {
          summary: lt(
            'Auto-summary: High-quality anime and gaming content presented by KuroTube.',
            'Ringkasan otomatis: Konten anime dan gaming berkualitas tinggi yang disajikan oleh KuroTube.'
          )
        } as any;

      case 'calculateCreatorStats':
        return {
          viewsThisMonth: 12450,
          kuroCoinsEarned: 850
        } as any;

      case 'gamification:getState':
        return rpcGetFullState(this.getCurrentUserFn(), payload.nowMs) as any;

      case 'gamification:recordAction':
        return rpcRecordAction(this.requireActor(payload._actor), {
          action: payload.action,
          targetId: payload.targetId,
          recipientUid: payload.recipientUid,
          nowMs: payload.nowMs,
        }) as any;

      case 'gamification:checkIn':
        return rpcDailyCheckIn(this.requireActor(payload._actor), payload.nowMs) as any;

      case 'gamification:claimMission':
        return rpcClaimMission(this.requireActor(payload._actor), payload.missionId, payload.nowMs) as any;

      case 'gamification:buyShopItem':
        return rpcBuyShopItem(this.requireActor(payload._actor), payload.itemId, payload.nowMs) as any;

      case 'gamification:equipItem':
        return rpcEquipItem(
          this.requireActor(payload._actor),
          payload.itemId,
          payload.category,
          payload.nowMs
        ) as any;

      case 'gamification:useConsumableItem':
        return rpcUseConsumableItem(this.requireActor(payload._actor), payload.itemId, payload.nowMs) as any;

      case 'gamification:updatePreferences':
        return rpcUpdateGamificationPreferences(
          this.requireActor(payload._actor),
          payload,
          payload.nowMs
        ) as any;

      case 'gamification:getLeaderboards':
        return rpcGetLeaderboards(payload) as any;

      case 'gamification:adminSaveMission':
        return rpcAdminSaveMission(this.requireActor(payload._actor), payload) as any;

      case 'gamification:adminSaveShopItem':
        return rpcAdminSaveShopItem(this.requireActor(payload._actor), payload) as any;

      case 'gamification:adminSaveSeasonalEvent':
        return rpcAdminSaveSeasonalEvent(this.requireActor(payload._actor), payload) as any;

      case 'gamification:adminDeleteCatalogItem':
        return rpcAdminDeleteCatalogItem(
          this.requireActor(payload._actor),
          payload.collection,
          payload.docId
        ) as any;

      // Stage 16: Creator API, Webhooks, oEmbed, Social Meta, RSS/Atom & Smart Digest
      case 'api:createKey':
        return createCreatorApiKey({ ...payload, actor: this.requireActor(payload._actor) }) as any;

      case 'api:listKeys':
        return listCreatorApiKeys(this.requireActor(payload._actor)) as any;

      case 'api:revokeKey':
        return revokeCreatorApiKey(payload.keyId, this.requireActor(payload._actor)) as any;

      case 'api:rotateKey':
        return rotateCreatorApiKey(payload.keyId, this.requireActor(payload._actor)) as any;

      case 'api:request':
        return dispatchCreatorApiRequest(payload) as any;

      case 'api:usageDashboard':
        return getApiUsageDashboard({ ...payload, actor: this.requireActor(payload._actor) }) as any;

      case 'webhook:create':
        return createWebhookSubscription({ ...payload, actor: this.requireActor(payload._actor) }) as any;

      case 'webhook:list':
        return listWebhookSubscriptions(this.requireActor(payload._actor)) as any;

      case 'webhook:toggle':
        return toggleWebhookSubscription(payload.webhookId, payload.enabled, this.requireActor(payload._actor)) as any;

      case 'webhook:revoke':
        return revokeWebhookSubscription(payload.webhookId, this.requireActor(payload._actor)) as any;

      case 'webhook:rotateSecret':
        return rotateWebhookSecret(payload.webhookId, this.requireActor(payload._actor)) as any;

      case 'webhook:deliveries':
        return listWebhookDeliveries(this.requireActor(payload._actor), payload.webhookId) as any;

      case 'webhook:retryDelivery':
        return retryWebhookDelivery(payload.deliveryId, this.requireActor(payload._actor)) as any;

      case 'oembed:get':
        return handleOEmbedRequest(payload) as any;

      case 'socialMeta:get':
        return generateSocialMetaBundle(payload.videoId, payload.baseOrigin) as any;

      case 'feed:get':
        return generateFeedXml(payload) as any;

      case 'notifications:prefs:get':
        return getNotificationPreferences(this.requireActor(payload._actor).id) as any;

      case 'notifications:prefs:save':
        return saveNotificationPreferences(this.requireActor(payload._actor).id, payload.patch || payload) as any;

      case 'notifications:digest:run':
        return generateDigestBundle({
          uid: this.requireActor(payload._actor).id,
          cadence: payload.cadence,
          previewOnly: payload.previewOnly,
          nowMs: payload.nowMs,
        }) as any;

      default:
        return { success: true, localMock: true } as any;
    }
  }
}
