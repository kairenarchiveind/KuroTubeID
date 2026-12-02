import { authService, dataService } from './index';
import { idbGetAll, idbPut } from './local/indexedDb';
import {
  AppealDoc,
  ChannelDoc,
  CommentDoc,
  DanmakuDoc,
  ReportDoc,
  UserWarningDoc,
  VideoDoc,
  AnalyticsEventDoc,
} from '../types';
import {
  computeAnalyticsSummaryFromData,
  CreatorAnalyticsSummary,
  RetentionBucket,
  AnalyticsKeyCount,
  PublishingHourPoint,
} from '../utils/analyticsMath';
import { lt, ltf } from '../i18n/langHelper';

export { computeAnalyticsSummaryFromData };
export type {
  CreatorAnalyticsSummary,
  RetentionBucket,
  AnalyticsKeyCount,
  PublishingHourPoint,
};

export async function getCreatorRealAnalytics(
  ownerUid: string,
  options: { rangeDays?: number; videoId?: string; excludeDemo?: boolean } = {}
): Promise<CreatorAnalyticsSummary> {
  const [videosAll, eventsAll, commentsAll, danmakuAll, subsAll, channelsAll] = await Promise.all([
    idbGetAll<VideoDoc>('videos'),
    idbGetAll<AnalyticsEventDoc>('analytics_events'),
    idbGetAll<CommentDoc>('comments'),
    idbGetAll<DanmakuDoc>('danmaku'),
    idbGetAll<any>('subscriptions'),
    idbGetAll<ChannelDoc>('channels'),
  ]);

  const ownerVideos = videosAll.filter(
    (v) => v.ownerUid === ownerUid && (!options.excludeDemo || !v.isDemo)
  );
  const ownerChannel = channelsAll.find((c) => c.ownerUid === ownerUid || c.id === ownerUid);
  const ownerSubs = ownerChannel
    ? subsAll.filter((s) => s.channelId === ownerChannel.id)
    : [];

  return computeAnalyticsSummaryFromData({
    videos: ownerVideos,
    events: eventsAll.filter((e) => e.ownerUid === ownerUid),
    comments: commentsAll,
    danmaku: danmakuAll,
    subscriptions: ownerSubs,
    channelSubscribersCount: ownerChannel?.subscribersCount || ownerSubs.length,
    rangeDays: options.rangeDays ?? 30,
    videoIdFilter: options.videoId || undefined,
  });
}

// =========================================================================
// Stage 7 Part F: Moderation, User Warn/Ban Actions & Appeals Flow
// =========================================================================

export async function getAllReportsEnhanced(): Promise<ReportDoc[]> {
  const res = await dataService.queryDocuments<ReportDoc>('reports', {
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 300,
  });
  return res.docs;
}

export async function adminExecuteReportAction(params: {
  reportId: string;
  action: 'delete_target' | 'warn_user' | 'ban_user' | 'dismiss';
  reasonNote: string;
}): Promise<void> {
  const admin = authService.getCurrentUser();
  if (!admin || (admin.role !== 'admin' && admin.role !== 'moderator')) {
    throw new Error(lt('Only Admins or Moderators can execute moderation actions.', 'Hanya Admin atau Moderator yang dapat mengeksekusi tindakan moderasi.'));
  }

  const report = await dataService.getDocument<ReportDoc>('reports', params.reportId);
  if (!report) throw new Error(lt('Report not found.', 'Laporan tidak ditemukan.'));

  const now = new Date().toISOString();
  let targetOwnerUid = report.targetOwnerUid;

  if (!targetOwnerUid) {
    if (report.targetType === 'video') {
      const v = await dataService.getDocument<VideoDoc>('videos', report.targetId).catch(() => null);
      targetOwnerUid = v?.ownerUid;
    } else if (report.targetType === 'comment') {
      const c = await dataService.getDocument<CommentDoc>('comments', report.targetId).catch(() => null);
      targetOwnerUid = c?.authorUid;
    } else if (report.targetType === 'user') {
      targetOwnerUid = report.targetId;
    } else if (report.targetType === 'channel') {
      const ch = await dataService.getDocument<ChannelDoc>('channels', report.targetId).catch(() => null);
      targetOwnerUid = ch?.ownerUid;
    } else if (report.targetType === 'post') {
      const post = await dataService.getDocument<any>('community_posts', report.targetId).catch(() => null);
      targetOwnerUid = post?.ownerUid;
    } else if (report.targetType === 'message') {
      const dm = await dataService.getDocument<any>('direct_messages', report.targetId).catch(() => null);
      targetOwnerUid = dm?.senderUid;
    } else if (report.targetType === 'circle') {
      const cir = await dataService.getDocument<any>('circles', report.targetId).catch(() => null);
      targetOwnerUid = cir?.ownerUid;
    }
  }

  if (params.action === 'delete_target') {
    if (report.targetType === 'video') {
      await dataService.setDocument('videos', report.targetId, {
        moderationStatus: 'removed',
        updatedAt: now,
      });
    } else if (report.targetType === 'comment') {
      await dataService.deleteDocument('comments', report.targetId);
    } else if (report.targetType === 'post') {
      await dataService.deleteDocument('community_posts', report.targetId);
    } else if (report.targetType === 'message') {
      await dataService.setDocument('direct_messages', report.targetId, {
        text: lt('Message removed by moderator', 'Pesan dihapus oleh moderator'),
        imageUrl: undefined,
        sharedVideo: undefined,
        isDeleted: true,
        updatedAt: now,
      });
    } else if (report.targetType === 'circle') {
      await dataService.deleteDocument('circles', report.targetId);
    }
  } else if (params.action === 'warn_user' && targetOwnerUid) {
    const warnDoc: Omit<UserWarningDoc, 'id'> = {
      userUid: targetOwnerUid,
      issuedByUid: admin.id,
      reason: params.reasonNote.trim() || report.reason,
      reportId: report.id,
      targetType:
        report.targetType === 'video' || report.targetType === 'comment'
          ? report.targetType
          : 'user',
      targetId: report.targetId,
      acknowledged: false,
      createdAt: now,
    };
    await dataService.createDocument('user_warnings', warnDoc);
    const targetUser = await idbGetAll<any>('users').then((all) => all.find((u) => u.id === targetOwnerUid));
    if (targetUser) {
      await idbPut('users', {
        ...targetUser,
        warningsCount: (targetUser.warningsCount || 0) + 1,
        updatedAt: now,
      });
    }
    await dataService.createDocument('notifications', {
      recipientUid: targetOwnerUid,
      senderName: lt('KuroTube Moderation', 'Moderasi KuroTube'),
      title: lt('Account Warning', 'Peringatan Akun'),
      message: lt(
        `You received a moderation warning: ${warnDoc.reason}. You can submit an appeal via KuroTube Studio.`,
        `Anda menerima peringatan moderasi: ${warnDoc.reason}. Anda dapat mengajukan banding melalui KuroTube Studio.`
      ),
      type: 'system',
      read: false,
      targetUrl: '/studio',
      createdAt: now,
    });
  } else if (params.action === 'ban_user' && targetOwnerUid) {
    const targetUser = await idbGetAll<any>('users').then((all) => all.find((u) => u.id === targetOwnerUid));
    if (targetUser) {
      await idbPut('users', {
        ...targetUser,
        isBanned: true,
        bannedReason: params.reasonNote.trim() || report.reason,
        bannedAt: now,
        updatedAt: now,
      });
      if (admin.id === targetUser.id && typeof (authService as any).refreshCurrentUser === 'function') {
        await (authService as any).refreshCurrentUser();
      }
    }
    await dataService.createDocument('notifications', {
      recipientUid: targetOwnerUid,
      senderName: lt('KuroTube Moderation', 'Moderasi KuroTube'),
      title: lt('Account Suspended', 'Akun Ditangguhkan'),
      message: lt(
        `Your account has been suspended: ${params.reasonNote.trim() || report.reason}. Submit an appeal on the Studio page.`,
        `Akun Anda ditangguhkan: ${params.reasonNote.trim() || report.reason}. Ajukan banding di halaman Studio.`
      ),
      type: 'system',
      read: false,
      targetUrl: '/studio',
      createdAt: now,
    });
  }

  const resolutionAction: ReportDoc['resolutionAction'] =
    params.action === 'delete_target'
      ? 'deleted'
      : params.action === 'warn_user'
      ? 'warned'
      : params.action === 'ban_user'
      ? 'banned'
      : 'dismissed';

  await dataService.setDocument('reports', report.id, {
    status: params.action === 'dismiss' ? 'dismissed' : 'resolved',
    resolutionAction,
    resolvedBy: admin.id,
    resolvedAt: now,
  });
}

export async function submitAppeal(input: {
  targetType: AppealDoc['targetType'];
  targetId: string;
  reason: string;
  evidenceNote?: string;
}): Promise<AppealDoc> {
  const user = authService.getCurrentUser();
  if (!user) throw new Error(lt('Sign in to submit an appeal.', 'Masuk untuk mengajukan banding.'));
  const cleanReason = input.reason.trim();
  if (!cleanReason) throw new Error(lt('Appeal reason is required.', 'Alasan banding wajib diisi.'));

  const now = new Date().toISOString();
  const payload: Omit<AppealDoc, 'id'> = {
    userUid: user.id,
    userName: user.displayName,
    targetType: input.targetType,
    targetId: input.targetId || user.id,
    reason: cleanReason,
    evidenceNote: input.evidenceNote?.trim() || undefined,
    status: 'pending',
    createdAt: now,
  };
  const id = await dataService.createDocument('appeals', payload);
  return { id, ...payload };
}

export async function getMyAppealsAndWarnings(uid: string): Promise<{
  appeals: AppealDoc[];
  warnings: UserWarningDoc[];
  removedVideos: VideoDoc[];
}> {
  const [appealsRes, warningsRes, videosRes] = await Promise.all([
    dataService.queryDocuments<AppealDoc>('appeals', {
      filters: [{ field: 'userUid', op: '==', value: uid }],
      sorts: [{ field: 'createdAt', direction: 'desc' }],
      limit: 50,
    }),
    dataService.queryDocuments<UserWarningDoc>('user_warnings', {
      filters: [{ field: 'userUid', op: '==', value: uid }],
      sorts: [{ field: 'createdAt', direction: 'desc' }],
      limit: 50,
    }),
    dataService.queryDocuments<VideoDoc>('videos', {
      filters: [
        { field: 'ownerUid', op: '==', value: uid },
        { field: 'moderationStatus', op: '==', value: 'removed' },
      ],
      limit: 50,
    }),
  ]);
  return {
    appeals: appealsRes.docs,
    warnings: warningsRes.docs,
    removedVideos: videosRes.docs,
  };
}

export async function getAllAppealsForAdmin(): Promise<AppealDoc[]> {
  const res = await dataService.queryDocuments<AppealDoc>('appeals', {
    sorts: [{ field: 'createdAt', direction: 'desc' }],
    limit: 200,
  });
  return res.docs;
}

export async function resolveAppealDecision(
  appealId: string,
  decision: 'approved' | 'rejected',
  reviewerNote: string
): Promise<void> {
  const admin = authService.getCurrentUser();
  if (!admin || (admin.role !== 'admin' && admin.role !== 'moderator')) {
    throw new Error(lt('Only Admins or Moderators can process appeals.', 'Hanya Admin atau Moderator yang dapat memproses banding.'));
  }
  const appeal = await dataService.getDocument<AppealDoc>('appeals', appealId);
  if (!appeal) throw new Error(lt('Appeal record not found.', 'Data banding tidak ditemukan.'));

  const now = new Date().toISOString();
  if (decision === 'approved') {
    if (appeal.targetType === 'ban') {
      const targetUser = await idbGetAll<any>('users').then((all) => all.find((u) => u.id === appeal.userUid));
      if (targetUser) {
        await idbPut('users', {
          ...targetUser,
          isBanned: false,
          bannedReason: undefined,
          bannedAt: undefined,
          updatedAt: now,
        });
      }
    } else if (appeal.targetType === 'video_removal') {
      await dataService.setDocument('videos', appeal.targetId, {
        moderationStatus: 'approved',
        updatedAt: now,
      });
    }
  }

  await dataService.setDocument('appeals', appealId, {
    status: decision,
    reviewerUid: admin.id,
    reviewerNote: reviewerNote.trim() || undefined,
    reviewedAt: now,
  });

  await dataService.createDocument('notifications', {
    recipientUid: appeal.userUid,
    senderName: lt('KuroTube Appeals Team', 'Tim Banding KuroTube'),
    title: decision === 'approved' ? lt('Appeal Approved', 'Banding Disetujui') : lt('Appeal Rejected', 'Banding Ditolak'),
    message:
      decision === 'approved'
        ? ltf("yourAppealWasApproved", "Banding Anda disetujui ({value1}).", { value1: lt(reviewerNote.trim() || 'Account/content status restored', reviewerNote.trim() || 'Status akun/konten dipulihkan') })
        : lt(
            `Your appeal could not be approved (${reviewerNote.trim() || 'Still violates community guidelines'}).`,
            `Banding Anda belum dapat disetujui (${reviewerNote.trim() || 'Tetap melanggar pedoman komunitas'}).`
          ),
    type: 'system',
    read: false,
    targetUrl: '/studio',
    createdAt: now,
  });
}

export async function getAllUsersForModeration(): Promise<any[]> {
  const all = await idbGetAll<any>('users');
  return all.filter((u) => !u.isDemo).map(({ security, ...u }) => u);
}

export async function toggleUserBanDirect(userUid: string, ban: boolean, reason = lt('Community guidelines violation', 'Pelanggaran pedoman komunitas')): Promise<void> {
  const admin = authService.getCurrentUser();
  if (!admin || admin.role !== 'admin') throw new Error(lt('Admin only.', 'Hanya Admin.'));
  const target = await idbGetAll<any>('users').then((all) => all.find((u) => u.id === userUid));
  if (!target) throw new Error(lt('User not found.', 'Pengguna tidak ditemukan.'));
  await idbPut('users', {
    ...target,
    isBanned: ban,
    bannedReason: ban ? reason : undefined,
    bannedAt: ban ? new Date().toISOString() : undefined,
    updatedAt: new Date().toISOString(),
  });
}
