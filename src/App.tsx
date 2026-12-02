import React from 'react';
import { HashRouter, Routes, Route, useParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppShell } from './components/layout/AppShell';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { useAppStore } from './store/useAppStore';
import { tx } from './i18n';
import { PerformanceProvider } from './context/PerformanceContext';
import { HomePage } from './pages/HomePage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';
import { LegalPage } from './pages/LegalPage';
import { WalletPage } from './pages/WalletPage';
import { RewardsPage } from './pages/RewardsPage';
import { ShopPage } from './pages/ShopPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { HelpTopicDetailPage } from './pages/HelpTopicDetailPage';
import { StyleGuidePage } from './pages/StyleGuidePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Stage 2 Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { ProfilePage } from './pages/ProfilePage';
import { ChannelDetailPage } from './pages/ChannelDetailPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { WatchPage } from './pages/WatchPage';
import { DataInspectorPage } from './pages/dev/DataInspectorPage';
import { DevMailboxPage } from './pages/dev/DevMailboxPage';

// Stage 3 Pages
import { ZonesPage } from './pages/ZonesPage';
import { SearchPage } from './pages/SearchPage';
import { AdminPage } from './pages/AdminPage';
import { ShortsPage } from './pages/ShortsPage';
import { SubscriptionsPage } from './pages/SubscriptionsPage';
import { LibraryCollectionPage } from './pages/LibraryCollectionPage';
import { StudioPage } from './pages/StudioPage';
import { MessagesPage } from './pages/MessagesPage';
import { CirclesPage } from './pages/CirclesPage';
import { CircleDetailPage } from './pages/CircleDetailPage';
import { TopicPage } from './pages/TopicPage';

// Stage 10 Power Tools Pages
import { ClipsPage } from './pages/ClipsPage';
import { MyNotesPage } from './pages/MyNotesPage';
import { SplitViewPage } from './pages/SplitViewPage';
import { WellbeingDashboardPage } from './pages/WellbeingDashboardPage';
import { KuroWrappedPage } from './pages/KuroWrappedPage';

// Stage 11 Animation Platform Expansion Pages
import { SeriesHubPage } from './pages/SeriesHubPage';
import { SeriesDetailPage } from './pages/SeriesDetailPage';
import { ReleaseCalendarPage } from './pages/ReleaseCalendarPage';
import { ContributionsPage } from './pages/ContributionsPage';
import { processDueEpisodeReminders } from './services/seriesService';
import { authService } from './services';

// Stage 14 Dedicated Routes & Privacy Auto-Delete
import { PrivateVaultPage } from './pages/PrivateVaultPage';
import { StudyModePage } from './pages/StudyModePage';
import { MemoriesPage } from './pages/MemoriesPage';
import { processDueTimeCapsules } from './services/timeCapsuleService';
import {
  getHistoryAutoDeletePeriod,
  purgeExpiredHistoryNow,
} from './services/privacyVaultService';
import { EmbedPlayerPage } from './pages/EmbedPlayerPage';
import { startRealtimeTelemetrySensors } from './services/realtimeTelemetryService';

const ReminderWatcher: React.FC = () => {
  React.useEffect(() => {
    const run = () => {
      if (authService.getCurrentUser()) {
        processDueEpisodeReminders().catch(() => {});
      }
      processDueTimeCapsules().catch(() => {});
      if (getHistoryAutoDeletePeriod() !== 'never') {
        purgeExpiredHistoryNow().catch(() => {});
      }
    };
    run();
    const unsub = authService.onAuthStateChanged(run);
    const stopSensors = startRealtimeTelemetrySensors();
    const interval = setInterval(run, 60_000);
    return () => {
      unsub();
      stopSensors();
      clearInterval(interval);
    };
  }, []);
  return null;
};

const RouteBoundary: React.FC<{
  en: string;
  id: string;
  children: React.ReactNode;
}> = ({ en, id, children }) => {
  const language = useAppStore((s) => s.language);
  return <ErrorBoundary fallbackTitle={tx(language, en, id)}>{children}</ErrorBoundary>;
};

const HandleOrNotFound: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  if (username && username.startsWith('@')) {
    return (
      <RouteBoundary en="Failed to Load Channel" id="Gagal Memuat Kanal">
        <ChannelDetailPage />
      </RouteBoundary>
    );
  }
  return (
    <RouteBoundary en="Page Not Found" id="Halaman Tidak Ditemukan">
      <NotFoundPage />
    </RouteBoundary>
  );
};

// HashRouter works seamlessly across web server, Android file:/// assets, and WebView!
export const App: React.FC = () => {
  return (
    <RouteBoundary en="Application Error" id="Terjadi Kesalahan Aplikasi">
      <MotionConfig reducedMotion="user">
        <PerformanceProvider>
          <HashRouter>
            <ReminderWatcher />
            <Routes>
          <Route
            path="/embed/:videoId"
            element={
              <RouteBoundary en="Failed to Load Embed Player" id="Gagal Memuat Pemutar Embed">
                <EmbedPlayerPage />
              </RouteBoundary>
            }
          />
          <Route path="/" element={<AppShell />}>
            <Route
              index
              element={
                <RouteBoundary en="Failed to Load Home" id="Gagal Memuat Beranda">
                  <HomePage />
                </RouteBoundary>
              }
            />

            <Route
              path="zones"
              element={
                <RouteBoundary en="Failed to Load Zones" id="Gagal Memuat Zona">
                  <ZonesPage />
                </RouteBoundary>
              }
            />

            <Route
              path="zones/:zoneId"
              element={
                <RouteBoundary en="Failed to Load Zones" id="Gagal Memuat Zona">
                  <ZonesPage />
                </RouteBoundary>
              }
            />

            <Route
              path="search"
              element={
                <RouteBoundary en="Failed to Load Search Results" id="Gagal Memuat Hasil Pencarian">
                  <SearchPage />
                </RouteBoundary>
              }
            />

            <Route
              path="admin"
              element={
                <RouteBoundary en="Failed to Load Admin Panel" id="Gagal Memuat Panel Admin">
                  <AdminPage />
                </RouteBoundary>
              }
            />

            <Route
              path="studio"
              element={
                <RouteBoundary en="Failed to Load KuroTube Studio" id="Gagal Memuat KuroTube Studio">
                  <StudioPage />
                </RouteBoundary>
              }
            />

            <Route
              path="shorts"
              element={
                <RouteBoundary en="Failed to Load Shorts" id="Gagal Memuat Shorts">
                  <ShortsPage />
                </RouteBoundary>
              }
            />

            <Route
              path="notifications"
              element={
                <RouteBoundary en="Failed to Load Notifications" id="Gagal Memuat Notifikasi">
                  <NotificationsPage />
                </RouteBoundary>
              }
            />

            <Route
              path="subscriptions"
              element={
                <RouteBoundary en="Failed to Load Following" id="Gagal Memuat Halaman Mengikuti">
                  <SubscriptionsPage />
                </RouteBoundary>
              }
            />

            {/* Profile (Anda) */}
            <Route
              path="profile"
              element={
                <RouteBoundary en="Failed to Load Profile" id="Gagal Memuat Profil">
                  <ProfilePage />
                </RouteBoundary>
              }
            />

            {/* Channel Details (Lihat Channel) */}
            <Route
              path="channel"
              element={
                <RouteBoundary en="Failed to Load Channel" id="Gagal Memuat Kanal">
                  <ChannelDetailPage />
                </RouteBoundary>
              }
            />
            <Route
              path="channel/:username"
              element={
                <RouteBoundary en="Failed to Load Channel" id="Gagal Memuat Kanal">
                  <ChannelDetailPage />
                </RouteBoundary>
              }
            />
            <Route
              path="profile/:username"
              element={
                <RouteBoundary en="Failed to Load Channel" id="Gagal Memuat Kanal">
                  <ChannelDetailPage />
                </RouteBoundary>
              }
            />
            <Route
              path="messages"
              element={
                <RouteBoundary en="Failed to Load Messages" id="Gagal Memuat Pesan">
                  <MessagesPage />
                </RouteBoundary>
              }
            />
            <Route
              path="messages/:conversationId"
              element={
                <RouteBoundary en="Failed to Load Conversation" id="Gagal Memuat Percakapan">
                  <MessagesPage />
                </RouteBoundary>
              }
            />
            <Route
              path="circles"
              element={
                <RouteBoundary en="Failed to Load Community Circles" id="Gagal Memuat Circle Komunitas">
                  <CirclesPage />
                </RouteBoundary>
              }
            />
            <Route
              path="circles/:circleId"
              element={
                <RouteBoundary en="Failed to Load Circle Details" id="Gagal Memuat Detail Circle">
                  <CircleDetailPage />
                </RouteBoundary>
              }
            />
            <Route
              path="topic/:tag"
              element={
                <RouteBoundary en="Failed to Load Topic" id="Gagal Memuat Topik">
                  <TopicPage />
                </RouteBoundary>
              }
            />

            {/* Stage 10 Power Tools Routes */}
            <Route
              path="clips"
              element={
                <RouteBoundary en="Failed to Load Clips" id="Gagal Memuat Klip">
                  <ClipsPage />
                </RouteBoundary>
              }
            />
            <Route
              path="clips/:clipId"
              element={
                <RouteBoundary en="Failed to Load Clip Details" id="Gagal Memuat Detail Klip">
                  <ClipsPage />
                </RouteBoundary>
              }
            />
            <Route
              path="notes"
              element={
                <RouteBoundary en="Failed to Load My Notes" id="Gagal Memuat Catatan Saya">
                  <MyNotesPage />
                </RouteBoundary>
              }
            />
            <Route
              path="split"
              element={
                <RouteBoundary en="Failed to Load Split View" id="Gagal Memuat Split View">
                  <SplitViewPage />
                </RouteBoundary>
              }
            />
            <Route
              path="wellbeing"
              element={
                <RouteBoundary en="Failed to Load Digital Wellbeing" id="Gagal Memuat Kesejahteraan Digital">
                  <WellbeingDashboardPage />
                </RouteBoundary>
              }
            />
            <Route
              path="wrapped"
              element={
                <RouteBoundary en="Failed to Load KuroWrapped" id="Gagal Memuat KuroWrapped">
                  <KuroWrappedPage />
                </RouteBoundary>
              }
            />

            {/* Stage 11 Animation Platform Expansion Routes */}
            <Route
              path="series"
              element={
                <RouteBoundary en="Failed to Load Series Hub" id="Gagal Memuat Pusat Serial">
                  <SeriesHubPage />
                </RouteBoundary>
              }
            />
            <Route
              path="series/:seriesId"
              element={
                <RouteBoundary en="Failed to Load Series Details" id="Gagal Memuat Detail Serial">
                  <SeriesDetailPage />
                </RouteBoundary>
              }
            />
            <Route
              path="calendar"
              element={
                <RouteBoundary en="Failed to Load Release Schedule" id="Gagal Memuat Jadwal Rilis">
                  <ReleaseCalendarPage />
                </RouteBoundary>
              }
            />
            <Route
              path="contributions"
              element={
                <RouteBoundary en="Failed to Load Contributions Hub" id="Gagal Memuat Pusat Kontribusi">
                  <ContributionsPage />
                </RouteBoundary>
              }
            />

            {/* Stage 14: Private Vault & Study Mode Routes */}
            <Route
              path="vault"
              element={
                <RouteBoundary en="Failed to Load Private Vault" id="Gagal Memuat Brankas Pribadi">
                  <PrivateVaultPage />
                </RouteBoundary>
              }
            />
            <Route
              path="study"
              element={
                <RouteBoundary en="Failed to Load Study Mode" id="Gagal Memuat Mode Belajar">
                  <StudyModePage />
                </RouteBoundary>
              }
            />
            <Route
              path="memories"
              element={
                <RouteBoundary en="Failed to Load On This Day Memories" id="Gagal Memuat Kenangan Pada Hari Ini">
                  <MemoriesPage />
                </RouteBoundary>
              }
            />

            <Route path=":username" element={<HandleOrNotFound />} />

            <Route
              path="watch/:id"
              element={
                <RouteBoundary en="Failed to Load Video Player" id="Gagal Memuat Pemutar Video">
                  <WatchPage />
                </RouteBoundary>
              }
            />

            <Route
              path="history"
              element={
                <RouteBoundary en="Failed to Load History" id="Gagal Memuat Riwayat">
                  <LibraryCollectionPage mode="history" />
                </RouteBoundary>
              }
            />

            <Route
              path="playlists"
              element={
                <RouteBoundary en="Failed to Load Playlists" id="Gagal Memuat Playlist">
                  <LibraryCollectionPage mode="playlists" />
                </RouteBoundary>
              }
            />

            <Route
              path="watch-later"
              element={
                <RouteBoundary en="Failed to Load Watch Later" id="Gagal Memuat Tonton Nanti">
                  <LibraryCollectionPage mode="watch-later" />
                </RouteBoundary>
              }
            />

            <Route
              path="liked"
              element={
                <RouteBoundary en="Failed to Load Liked Videos" id="Gagal Memuat Video Disukai">
                  <LibraryCollectionPage mode="liked" />
                </RouteBoundary>
              }
            />

            <Route
              path="downloads"
              element={
                <RouteBoundary en="Failed to Load Downloads" id="Gagal Memuat Hasil Download">
                  <DownloadsPage />
                </RouteBoundary>
              }
            />

            <Route
              path="wallet"
              element={
                <RouteBoundary en="Failed to Load Virtual Coin Account" id="Gagal Memuat Akun Koin Virtual">
                  <WalletPage />
                </RouteBoundary>
              }
            />

            <Route
              path="rewards"
              element={
                <RouteBoundary en="Failed to Load Kuro Reward" id="Gagal Memuat Kuro Reward">
                  <RewardsPage initialTab="overview" />
                </RouteBoundary>
              }
            />

            <Route
              path="shop"
              element={
                <RouteBoundary en="Failed to Load Kuro Shop" id="Gagal Memuat Toko Kuro">
                  <ShopPage />
                </RouteBoundary>
              }
            />

            <Route
              path="help"
              element={
                <RouteBoundary en="Failed to Load Help Center" id="Gagal Memuat Pusat Bantuan">
                  <HelpCenterPage />
                </RouteBoundary>
              }
            />

            <Route
              path="help/:topicId"
              element={
                <RouteBoundary en="Failed to Load Help Topic" id="Gagal Memuat Detail Topik Bantuan">
                  <HelpTopicDetailPage />
                </RouteBoundary>
              }
            />

            <Route
              path="settings"
              element={
                <RouteBoundary en="Failed to Load Settings" id="Gagal Memuat Pengaturan">
                  <SettingsPage />
                </RouteBoundary>
              }
            />
            <Route
              path="settings/:slug"
              element={
                <RouteBoundary en="Failed to Load Settings" id="Gagal Memuat Pengaturan">
                  <SettingsPage />
                </RouteBoundary>
              }
            />
            <Route
              path="terms"
              element={
                <RouteBoundary en="Failed to Load Terms of Service" id="Gagal Memuat Ketentuan Layanan">
                  <LegalPage docType="terms" />
                </RouteBoundary>
              }
            />
            <Route
              path="privacy"
              element={
                <RouteBoundary en="Failed to Load Privacy Policy" id="Gagal Memuat Kebijakan Privasi">
                  <LegalPage docType="privacy" />
                </RouteBoundary>
              }
            />
            <Route
              path="guidelines"
              element={
                <RouteBoundary en="Failed to Load Community Guidelines" id="Gagal Memuat Pedoman Komunitas">
                  <LegalPage docType="guidelines" />
                </RouteBoundary>
              }
            />

            <Route
              path="upload"
              element={
                <RouteBoundary en="Failed to Load KuroTube Studio" id="Gagal Memuat KuroTube Studio">
                  <StudioPage />
                </RouteBoundary>
              }
            />

            {/* Auth Routes */}
            <Route
              path="login"
              element={
                <RouteBoundary en="Failed to Load Sign In Page" id="Gagal Memuat Halaman Masuk">
                  <LoginPage />
                </RouteBoundary>
              }
            />
            <Route
              path="register"
              element={
                <RouteBoundary en="Failed to Load Registration Page" id="Gagal Memuat Halaman Pendaftaran">
                  <RegisterPage />
                </RouteBoundary>
              }
            />
            <Route
              path="forgot-password"
              element={
                <RouteBoundary en="Failed to Load Password Recovery" id="Gagal Memuat Pemulihan Sandi">
                  <ForgotPasswordPage />
                </RouteBoundary>
              }
            />
            <Route
              path="reset-password"
              element={
                <RouteBoundary en="Failed to Load Password Reset" id="Gagal Memuat Reset Sandi">
                  <ResetPasswordPage />
                </RouteBoundary>
              }
            />

            {/* Dev Routes */}
            <Route
              path="dev/data"
              element={
                <RouteBoundary en="Failed to Load Data Inspector" id="Gagal Memuat Data Inspector">
                  <DataInspectorPage />
                </RouteBoundary>
              }
            />
            <Route
              path="dev/mailbox"
              element={
                <RouteBoundary en="Failed to Load Dev Mailbox" id="Gagal Memuat Dev Mailbox">
                  <DevMailboxPage />
                </RouteBoundary>
              }
            />
            <Route
              path="dev/styleguide"
              element={
                <RouteBoundary en="Failed to Load Style Guide" id="Gagal Memuat Style Guide">
                  <StyleGuidePage />
                </RouteBoundary>
              }
            />

            <Route
              path="*"
              element={
                <RouteBoundary en="Page Not Found" id="Halaman Tidak Ditemukan">
                  <NotFoundPage />
                </RouteBoundary>
              }
            />
          </Route>
        </Routes>
          </HashRouter>
        </PerformanceProvider>
      </MotionConfig>
    </RouteBoundary>
  );
};
