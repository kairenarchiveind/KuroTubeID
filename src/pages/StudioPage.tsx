import React, { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { authService, AuthUser } from '../services';
import { VideoDoc } from '../types';
import { getCreatorVideos } from '../services/studioService';
import { StudioErrorBoundary } from '../components/studio/StudioErrorBoundary';
import { UploadQueueManager } from '../components/studio/UploadQueueManager';
import { VideoMetadataEditor } from '../components/studio/VideoMetadataEditor';
import { StudioManagementPanel } from '../components/studio/StudioManagementPanel';
import { StudioAnalyticsDashboard } from '../components/studio/StudioAnalyticsDashboard';
import { PremiereLivePanel } from '../components/studio/PremiereLivePanel';
import { StudioAppealsPanel } from '../components/studio/StudioAppealsPanel';
import { StudioCreationMode, StudioModeBar } from '../components/studio/StudioModeBar';
import { StudioGalleryMode, StudioHubSection } from '../components/studio/StudioGalleryMode';
import { StudioShortsMode } from '../components/studio/StudioShortsMode';
import { StudioLiveMode } from '../components/studio/StudioLiveMode';
import { AnimatedFade, AnimatedTabContent } from '../components/common/MotionPrimitives';
import { useT } from '../i18n';

const STUDIO_MODES_ORDER: StudioCreationMode[] = ['video', 'shorts', 'live'];

type StudioScreenState =
  | { view: 'mode'; mode: StudioCreationMode }
  | { view: 'hub'; section: StudioHubSection }
  | { view: 'edit'; returnMode: StudioCreationMode };

export const StudioPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useT();
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() =>
    authService.getCurrentUser()
  );

  const searchParams = new URLSearchParams(location.search);
  const remixIdParam = searchParams.get('remix') || undefined;
  const remixTitleParam = searchParams.get('remixTitle') || undefined;

  const [screen, setScreen] = useState<StudioScreenState>(() => {
    const modeParam = searchParams.get('mode');
    if (modeParam === 'shorts' || modeParam === 'live') {
      return { view: 'mode', mode: modeParam };
    }
    const tabParam = searchParams.get('tab');
    if (
      tabParam === 'upload' ||
      tabParam === 'content' ||
      tabParam === 'analytics' ||
      tabParam === 'premiere' ||
      tabParam === 'appeals'
    ) {
      return { view: 'hub', section: tabParam };
    }
    return { view: 'mode', mode: 'video' };
  });

  const [videos, setVideos] = useState<VideoDoc[]>([]);
  const [hubTabDir, setHubTabDir] = useState<'next' | 'prev'>('next');
  const [modeDir, setModeDir] = useState<number>(1);
  const [editingVideo, setEditingVideo] = useState<VideoDoc | null>(null);
  const [studioModalOpen, setStudioModalOpen] = useState(false);
  const [candidateThumbsMap, setCandidateThumbsMap] = useState<
    Record<string, { timeSec: number; label: string; blob: Blob }[]>
  >({});

  useEffect(() => {
    const unsub = authService.onAuthStateChanged((u) => {
      setCurrentUser(u);
      if (u?.isBanned) setScreen({ view: 'hub', section: 'appeals' });
    });
    return unsub;
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const modeParam = params.get('mode');
    if (modeParam === 'shorts' || modeParam === 'live' || modeParam === 'video') {
      setScreen((prev) =>
        prev.view === 'edit' ? prev : { view: 'mode', mode: modeParam }
      );
      return;
    }
    if (location.pathname.startsWith('/upload')) {
      setScreen((prev) =>
        prev.view === 'edit' ? prev : { view: 'mode', mode: 'video' }
      );
    }
  }, [location.pathname, location.search]);

  const refreshVideos = useCallback(async () => {
    if (!currentUser?.id) {
      setVideos([]);
      return;
    }
    const list = await getCreatorVideos(currentUser.id);
    setVideos(list);
    setEditingVideo((prev) => {
      if (!prev) return list[0] || null;
      return list.find((v) => v.id === prev.id) || list[0] || null;
    });
  }, [currentUser?.id]);

  useEffect(() => {
    refreshVideos();
  }, [refreshVideos]);

  const handleCloseStudio = useCallback(() => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleOpenEditor = useCallback(
    (
      video: VideoDoc,
      thumbs?: { timeSec: number; label: string; blob: Blob }[],
      returnMode: StudioCreationMode = 'video'
    ) => {
      if (thumbs && thumbs.length > 0) {
        setCandidateThumbsMap((prev) => ({ ...prev, [video.id]: thumbs }));
      }
      setVideos((prev) => [video, ...prev.filter((v) => v.id !== video.id)]);
      setEditingVideo(video);
      setScreen({ view: 'edit', returnMode });
    },
    []
  );

  // Focused Edge-to-Edge "Tambahkan detail" Screen matching Screenshot_20261118-161632_YouTube.png
  if (screen.view === 'edit' && editingVideo) {
    return (
      <StudioErrorBoundary onReset={refreshVideos}>
        <AnimatedFade className="w-full min-w-0 max-w-2xl mx-auto pb-12 font-['KuroFont'] bg-[#00040C]">
          {videos.length > 1 && (
            <div className="px-4 py-2 bg-[#050912] border-b border-[#182133] flex items-center gap-2">
              <label
                htmlFor="select-edit-video"
                className="text-[11px] font-semibold text-slate-400 shrink-0"
              >
                Video:
              </label>
              <select
                id="select-edit-video"
                value={editingVideo.id}
                onChange={(e) => {
                  const found = videos.find((v) => v.id === e.target.value) || null;
                  setEditingVideo(found);
                }}
                className="flex-1 min-w-0 min-h-[36px] rounded-xl bg-[#0b101d] border border-[#1f293d] px-2.5 text-xs text-white outline-none focus:border-white"
              >
                {videos.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.title} ({v.visibility})
                  </option>
                ))}
              </select>
            </div>
          )}

          <VideoMetadataEditor
            video={editingVideo}
            candidateThumbs={candidateThumbsMap[editingVideo.id]}
            allCreatorVideos={videos}
            creatorDisplayName={currentUser?.displayName}
            creatorHandle={currentUser ? `@${currentUser.username}` : undefined}
            creatorAvatarUrl={currentUser?.avatarUrl}
            onBack={() => setScreen({ view: 'mode', mode: screen.returnMode })}
            onSaved={(updated) => {
              setEditingVideo(updated);
              setVideos((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));
            }}
          />
        </AnimatedFade>
      </StudioErrorBoundary>
    );
  }

  // Management Hub View (Konten, Analitik, Upload Queue, Premiere, Banding)
  if (screen.view === 'hub') {
    const hubTabs: { id: StudioHubSection; label: string }[] = [
      { id: 'upload', label: t('Upload', 'Unggah') },
      { id: 'content', label: t('Content', 'Konten') },
      { id: 'analytics', label: t('Analytics', 'Analitik') },
      { id: 'premiere', label: t('Premiere', 'Premiere') },
      { id: 'appeals', label: t('Appeals', 'Banding') },
    ];

    if (!currentUser) {
      return (
        <div className="min-h-screen w-full bg-[#00040C] text-white flex flex-col items-center justify-center px-6 text-center space-y-4 font-['KuroFont']">
          <img src="./KuroCon.png" alt="KuroTube Studio" className="w-16 h-16 object-contain" />
          <h1 className="text-lg font-bold text-white">{t('Sign in to KuroTube Studio', 'Masuk ke KuroTube Studio')}</h1>
          <p className="text-xs text-slate-400 max-w-sm">
            {t(
              'Sign in to manage upload queues, video content, retention analytics, and channel Premieres.',
              'Masuk untuk mengelola antrean unggah, konten video, analitik retensi, dan Premiere kanal Anda.'
            )}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => setScreen({ view: 'mode', mode: 'video' })}
              className="min-h-[42px] px-4 rounded-full bg-white/10 text-xs font-bold text-white cursor-pointer"
            >
              {t('Back', 'Kembali')}
            </button>
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/login')}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-5 rounded-full bg-white text-[#050811] text-xs font-bold cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t('Sign In Now', 'Masuk Sekarang')}</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <StudioErrorBoundary onReset={refreshVideos}>
        <AnimatedFade className="min-h-screen w-full max-w-2xl mx-auto pb-20 font-['KuroFont'] bg-[#00040C] text-slate-100">
          <div className="px-3.5 py-2.5 border-b border-[#182133] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => setScreen({ view: 'mode', mode: 'video' })}
                aria-label={t('Back to Studio Camera & Gallery', 'Kembali ke Kamera & Galeri Studio')}
                className="min-w-[40px] min-h-[40px] -ml-1 inline-flex items-center justify-center rounded-full text-white hover:bg-[#141c2f] cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <img
                src="./KuroCon.png"
                alt="KuroTube Studio"
                decoding="sync"
                className="w-6 h-6 object-contain shrink-0"
              />
              <h1 className="text-base font-bold text-white truncate">{t('Manage Studio', 'Kelola Studio')}</h1>
            </div>

            {currentUser.role === 'admin' && (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => navigate('/admin')}
                  className="inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-300 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </button>
              </div>
            )}
          </div>

          <div
            className="flex items-center border-b border-[#182133] overflow-x-auto no-scrollbar px-2 bg-[#00040C]"
            role="tablist"
          >
            {hubTabs.map((t, idx) => {
              const active = screen.section === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => {
                    const prevIdx = hubTabs.findIndex((h) => h.id === screen.section);
                    setHubTabDir(idx >= prevIdx ? 'next' : 'prev');
                    setScreen({ view: 'hub', section: t.id });
                  }}
                  className={`kuro-press relative shrink-0 min-h-[44px] px-3.5 inline-flex items-center text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{t.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50 pointer-events-none'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <AnimatedTabContent
            tabKey={screen.section}
            direction={hubTabDir === 'next' ? 1 : -1}
          >

          {screen.section === 'upload' && (
            <UploadQueueManager
              initialMode="auto"
              onVideoCreated={(created, thumbs, autoOpenDetail) => {
                if (autoOpenDetail) {
                  handleOpenEditor(created, thumbs, 'video');
                } else {
                  if (thumbs && thumbs.length > 0) {
                    setCandidateThumbsMap((prev) => ({ ...prev, [created.id]: thumbs }));
                  }
                  setVideos((prev) => [created, ...prev.filter((v) => v.id !== created.id)]);
                }
              }}
              onSelectForEdit={(videoId, thumbs) => {
                const found = videos.find((v) => v.id === videoId);
                if (found) handleOpenEditor(found, thumbs, 'video');
              }}
            />
          )}

          {screen.section === 'content' && (
            <div className="px-3.5 py-4">
              <StudioManagementPanel
                ownerUid={currentUser.id}
                videos={videos}
                onVideosUpdated={refreshVideos}
                onEditVideo={(v) => handleOpenEditor(v, undefined, 'video')}
              />
            </div>
          )}

          {screen.section === 'analytics' && (
            <div className="px-3.5 py-4">
              <StudioAnalyticsDashboard ownerUid={currentUser.id} videos={videos} />
            </div>
          )}

          {screen.section === 'premiere' && (
            <div className="px-3.5 py-4">
              <PremiereLivePanel
                videos={videos}
                onEditVideo={(v) => handleOpenEditor(v, undefined, 'live')}
              />
            </div>
          )}

          {screen.section === 'appeals' && (
            <div className="px-3.5 py-4">
              <StudioAppealsPanel currentUser={currentUser} />
            </div>
          )}
          </AnimatedTabContent>
        </AnimatedFade>
      </StudioErrorBoundary>
    );
  }

  // Primary Fullscreen 4-Mode YouTube Studio Experience matching 1_1__07e21155.png
  const activeMode: StudioCreationMode = screen.view === 'mode' ? screen.mode : 'video';

  return (
    <StudioErrorBoundary onReset={refreshVideos}>
      <div className="relative min-h-screen w-full bg-black text-white font-['KuroFont']">
        <AnimatedTabContent tabKey={activeMode} direction={modeDir} className="w-full min-h-screen">
          {activeMode === 'video' && (
            <StudioGalleryMode
              currentUser={currentUser}
              videos={videos}
              onClose={handleCloseStudio}
              onOpenEditor={(v, thumbs) => handleOpenEditor(v, thumbs, 'video')}
              onOpenHub={(section) => setScreen({ view: 'hub', section })}
              onRequireLogin={() => navigate('/login')}
            />
          )}

          {activeMode === 'shorts' && (
            <StudioShortsMode
              currentUser={currentUser}
              remixSourceId={remixIdParam}
              remixSourceTitle={remixTitleParam}
              onClose={handleCloseStudio}
              onOpenEditor={(v, thumbs) => handleOpenEditor(v, thumbs, 'shorts')}
              onRequireLogin={() => navigate('/login')}
              onModalOpenChange={setStudioModalOpen}
            />
          )}

          {activeMode === 'live' && (
            <StudioLiveMode
              currentUser={currentUser}
              videos={videos}
              onClose={handleCloseStudio}
              onEditVideo={(v) => handleOpenEditor(v, undefined, 'live')}
              onRequireLogin={() => navigate('/login')}
              onModalOpenChange={setStudioModalOpen}
            />
          )}
        </AnimatedTabContent>

        {!studioModalOpen && (
          <StudioModeBar
            activeMode={activeMode}
            onSelectMode={(mode) => {
              const prevIdx = STUDIO_MODES_ORDER.indexOf(activeMode);
              const nextIdx = STUDIO_MODES_ORDER.indexOf(mode);
              setModeDir(nextIdx >= prevIdx ? 1 : -1);
              setStudioModalOpen(false);
              setScreen({ view: 'mode', mode });
            }}
            floating={true}
          />
        )}
      </div>
    </StudioErrorBoundary>
  );
};

export default StudioPage;
