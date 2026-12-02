import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Flame, Hash, Plus } from 'lucide-react';
import { authService, AuthUser } from '../services';
import {
  getPostsFeed,
  getTrendingHashtags,
  getUserPostEngagementMap,
} from '../services/socialService';
import { CommunityPostDoc, TrendingHashtag } from '../types';
import { PostCard } from '../components/social/PostCard';
import { PostComposerModal } from '../components/social/PostComposerModal';
import { ExternalLinkModal } from '../components/common/ExternalLinkModal';
import { ReportModal } from '../components/video/ReportModal';
import {
  AnimatedListItem,
  AnimatedTabContent,
} from '../components/common/MotionPrimitives';
import { useInitialListStaggerAllowed } from '../config/transitions';
import { useT } from '../i18n';

export const TopicPage: React.FC = () => {
  const { tag = '' } = useParams<{ tag: string }>();
  const navigate = useNavigate();
  const { t, tf } = useT();
  const cleanTag = decodeURIComponent(tag).replace(/^#/, '').toLowerCase();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [posts, setPosts] = useState<CommunityPostDoc[]>([]);
  const [trending, setTrending] = useState<TrendingHashtag[]>([]);
  const [engagement, setEngagement] = useState<{
    likedIds: Record<string, boolean>;
    votedOptionByPost: Record<string, string>;
  }>({ likedIds: {}, votedOptionByPost: {} });
  const [loading, setLoading] = useState(true);

  const [composerOpen, setComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<CommunityPostDoc | null>(null);
  const [externalUrl, setExternalUrl] = useState<string | null>(null);
  const [reportTarget, setReportTarget] = useState<CommunityPostDoc | null>(null);

  useEffect(() => {
    return authService.onAuthStateChanged(setCurrentUser);
  }, []);

  const loadTopicData = useCallback(async () => {
    setLoading(true);
    try {
      const [feed, trend] = await Promise.all([
        getPostsFeed({ mode: cleanTag ? 'topic' : 'all', topicTag: cleanTag }),
        getTrendingHashtags(12),
      ]);
      setPosts(feed);
      setTrending(trend);
      if (feed.length > 0) {
        const map = await getUserPostEngagementMap(feed.map((p) => p.id));
        setEngagement(map);
      }
    } finally {
      setLoading(false);
    }
  }, [cleanTag]);

  useEffect(() => {
    loadTopicData();
  }, [loadTopicData, currentUser?.id]);

  const allowPostStagger = useInitialListStaggerAllowed(!loading && posts.length > 0);

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate(-1)}
            aria-label={t('Back', 'Kembali')}
            className="kuro-press min-w-[44px] min-h-[44px] rounded-xl bg-[#0c1220] border border-[#242e44] flex items-center justify-center text-slate-200 hover:text-white cursor-pointer transition-colors duration-150"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-lg font-black text-white flex items-center gap-1.5 truncate">
              <Hash className="w-5 h-5 text-[#38bdf8] shrink-0" />
              <span className="truncate">{cleanTag || t('All Topics', 'Semua Topik')}</span>
            </h1>
            <p className="text-[11px] text-slate-400">
              {tf("postsDiscussingThisTopic", "{postsCount} postingan membahas topik ini", { postsCount: posts.length })}
            </p>
          </div>
        </div>

        <button
          type="button"
          data-sfx="confirm"
          onClick={() => {
            setEditingPost(null);
            setComposerOpen(true);
          }}
          className="kuro-press min-h-[44px] px-3.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors duration-150"
        >
          <Plus className="w-4 h-4" />
          <span>{t('Post', 'Posting')}</span>
        </button>
      </div>

      {/* Trending Hashtags Strip */}
      {trending.length > 0 && (
        <div className="p-3 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-400">
            <Flame className="w-3.5 h-3.5 text-[#f472b6]" />
            <span>{t('Trending Topics', 'Topik Sedang Ramai')}</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {trending.map((item) => {
              const active = item.tag === cleanTag;
              return (
                <button
                  key={item.tag}
                  type="button"
                  data-sfx="navigation"
                  onClick={() => navigate(`/topic/${encodeURIComponent(item.tag)}`)}
                  className={`kuro-press px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                    active
                      ? 'bg-[#2596be] border-[#38bdf8] text-white'
                      : 'bg-[#141824] border-[#242e44] text-slate-300 hover:border-[#38bdf8]/50'
                  }`}
                >
                  #{item.tag} ({item.count})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-xs text-slate-400">{t('Loading topic posts...', 'Memuat postingan topik...')}</div>
      ) : (
        <AnimatedTabContent tabKey={`${cleanTag}_${posts.length === 0 ? 'empty' : 'list'}`} direction={1}>
          {posts.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#0c1220] border border-[#242e44] text-center space-y-2">
              <p className="text-sm font-bold text-white">
                {tf("noPostsYetFor", "Belum ada postingan untuk #{cleanTag}", { cleanTag })}
              </p>
              <p className="text-xs text-slate-400">
                {tf("beTheFirstToStartA", "Jadilah yang pertama membuat diskusi dengan tagar #{cleanTag}.", { cleanTag })}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {posts.map((post, index) => (
                <AnimatedListItem key={post.id} index={index} allowStagger={allowPostStagger}>
                  <PostCard
                    post={post}
                    currentUid={currentUser?.id}
                    isAdmin={currentUser?.role === 'admin'}
                    initialLiked={Boolean(engagement.likedIds[post.id])}
                    initialVotedOptionId={engagement.votedOptionByPost[post.id]}
                    onExternalUrlClick={setExternalUrl}
                    onEdit={(p) => {
                      setEditingPost(p);
                      setComposerOpen(true);
                    }}
                    onReportPost={setReportTarget}
                    onChanged={loadTopicData}
                  />
                </AnimatedListItem>
              ))}
            </div>
          )}
        </AnimatedTabContent>
      )}

      <PostComposerModal
        isOpen={composerOpen}
        onClose={() => setComposerOpen(false)}
        initialText={cleanTag ? `#${cleanTag} ` : ''}
        editingPost={editingPost}
        onSaved={loadTopicData}
      />
      <ExternalLinkModal url={externalUrl} onClose={() => setExternalUrl(null)} />
      <ReportModal
        isOpen={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
        targetType="post"
        targetId={reportTarget?.id || ''}
        targetTitle={reportTarget?.content.slice(0, 80) || ''}
      />
    </div>
  );
};
