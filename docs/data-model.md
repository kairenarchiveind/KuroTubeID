# KuroTube Data Model Specification (Stage 2)

Dokumen ini mendefinisikan arsitektur dan skema model data untuk **KuroTube** yang berjalan di atas abstraksi backend lokal (`LocalProvider` berbasis IndexedDB) dan dirancang untuk memetakan secara **1:1** ke Google Cloud Firestore pada Stage 18.

---

## 1. Ikhtisar Koleksi (11 Collections)

| Koleksi | Deskripsi | ID Dokumen |
|---|---|---|
| `users` | Akun pengguna utama, preferensi, profil anak/multi-profil, dan status sesi | `uid` (string) |
| `channels` | Channel publik kreator (branding, subscriber count, bio, link) | `channelId` (default: sama dengan `uid` pemilik) |
| `videos` | Metadata video & shorts, status publikasi, view/like counter | `videoId` (uuid/nanoid) |
| `comments` | Komentar dan balasan bertingkat pada video | `commentId` |
| `reactions` | Reaksi pengguna (like / dislike) pada video & komentar | `{targetType}_{targetId}_{uid}` |
| `subscriptions` | Hubungan langganan antar user dan channel | `{subscriberId}_{channelId}` |
| `playlists` | Daftar putar publik, unlisted, atau privat | `playlistId` |
| `history` | Riwayat tontonan dan pencarian pengguna | `{uid}_{videoId}` |
| `notifications` | Notifikasi interaktif, sistem, dan upload | `notificationId` |
| `tracks` | Trek audio multibahasa, trek resolusi video, dan subtitle (WebVTT) | `trackId` |
| `reports` | Laporan pelanggaran konten, komentar, atau user | `reportId` |

---

## 2. Skema Dokumen Rinci

### 2.1. `users`
Menyimpan identitas akun, kredensial hash (PBKDF2), role, dan profil turunan (misal profil Kids).
```typescript
interface UserDocument {
  id: string; // uid
  username: string; // unik, lowercase, a-z0-9_.-
  displayName: string;
  email: string;
  emailVerified: boolean;
  avatarUrl: string;
  bannerUrl?: string;
  bio?: string;
  links?: { title: string; url: string }[];
  role: 'viewer' | 'creator' | 'moderator' | 'admin';
  interests: string[]; // ['anime', 'gaming', 'music', 'vtuber', ...]
  preferences: {
    language: 'id' | 'en';
    theme: 'dark' | 'light';
    autoPlay: boolean;
    kidsMode: boolean;
    privacy: {
      subscriptionsPrivate: boolean;
      likedVideosPrivate: boolean;
      savedPlaylistsPrivate: boolean;
    };
  };
  profiles: {
    id: string;
    name: string;
    avatarUrl: string;
    type: 'main' | 'kids';
    contentRatingLimit?: 'all' | 'pg13' | 'kids';
  }[];
  activeProfileId: string;
  termsAcceptedVersion: string; // misal '1.0'
  termsAcceptedAt: string; // ISO 8601
  dob?: string; // ISO YYYY-MM-DD
  security: {
    passwordHash: string; // PBKDF2-SHA256
    passwordSalt: string; // hex per-user salt
    failedLoginAttempts: number;
    lockoutUntil?: string; // ISO string jika terblokir
    sessions: {
      id: string;
      userAgent: string;
      ipAddress: string;
      createdAt: string;
      lastActiveAt: string;
    }[];
    deletionRequestedAt?: string; // ISO string untuk grace period 14 hari
  };
  createdAt: string;
  updatedAt: string;
}
```

### 2.2. `channels`
Representasi channel kreator dengan metrik publik.
```typescript
interface ChannelDocument {
  id: string; // channelId
  ownerUid: string;
  handle: string; // @username
  title: string;
  description: string;
  avatarUrl: string;
  bannerUrl: string;
  customUrl?: string;
  subscribersCount: number;
  videosCount: number;
  viewsCount: number;
  verified: boolean;
  badge?: 'official' | 'partner' | 'artist';
  featuredVideoId?: string;
  links: { title: string; url: string }[];
  createdAt: string;
  updatedAt: string;
}
```

### 2.3. `videos`
```typescript
interface VideoDocument {
  id: string;
  channelId: string;
  ownerUid: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  previewUrl?: string;
  duration: number; // detik
  durationFormatted: string; // '12:34'
  category: string;
  tags: string[];
  visibility: 'public' | 'unlisted' | 'private';
  type: 'video' | 'short';
  viewsCount: number;
  likesCount: number;
  dislikesCount: number;
  commentsCount: number;
  isAgeRestricted: boolean;
  isKidsSafe: boolean;
  status: 'processing' | 'ready' | 'failed';
  createdAt: string;
  updatedAt: string;
}
```

### 2.4. `comments`
```typescript
interface CommentDocument {
  id: string;
  videoId: string;
  channelId: string;
  authorUid: string;
  authorName: string;
  authorAvatar: string;
  authorHandle: string;
  text: string;
  parentId?: string | null; // null jika root comment
  likesCount: number;
  replyCount: number;
  pinned: boolean;
  isHeartedByCreator: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### 2.5. `reactions`
```typescript
interface ReactionDocument {
  id: string; // `${targetType}_${targetId}_${uid}`
  targetType: 'video' | 'comment';
  targetId: string;
  uid: string;
  type: 'like' | 'dislike';
  createdAt: string;
}
```

### 2.6. `subscriptions`
```typescript
interface SubscriptionDocument {
  id: string; // `${subscriberId}_${channelId}`
  subscriberId: string;
  channelId: string;
  channelTitle: string;
  channelAvatar: string;
  notificationLevel: 'all' | 'personalized' | 'none';
  createdAt: string;
}
```

### 2.7. `playlists`
```typescript
interface PlaylistDocument {
  id: string;
  ownerUid: string;
  title: string;
  description: string;
  thumbnailUrl?: string;
  visibility: 'public' | 'unlisted' | 'private';
  videoIds: string[];
  itemCount: number;
  createdAt: string;
  updatedAt: string;
}
```

### 2.8. `history`
```typescript
interface HistoryDocument {
  id: string; // `${uid}_${videoId}`
  uid: string;
  videoId: string;
  watchedDuration: number; // detik
  lastPlaybackPosition: number; // detik
  completed: boolean;
  watchedAt: string;
}
```

### 2.9. `notifications`
```typescript
interface NotificationDocument {
  id: string;
  recipientUid: string;
  senderUid?: string;
  senderName: string;
  senderAvatar: string;
  title: string;
  message: string;
  type: 'upload' | 'comment' | 'reply' | 'like' | 'system' | 'mention';
  read: boolean;
  targetUrl: string;
  thumbnailUrl?: string;
  createdAt: string;
}
```

### 2.10. `tracks`
```typescript
interface TrackDocument {
  id: string;
  videoId: string;
  type: 'audio' | 'video' | 'subtitle';
  language: string; // misal 'id', 'en', 'ja'
  label: string; // misal 'Bahasa Indonesia', 'Original (Japanese)'
  srcUrl: string;
  isDefault: boolean;
  format?: 'vtt' | 'mp4' | 'webm' | 'm3u8';
  createdAt: string;
}
```

### 2.11. `reports`
```typescript
interface ReportDocument {
  id: string;
  reporterUid: string;
  targetType: 'video' | 'comment' | 'channel' | 'user';
  targetId: string;
  reason: 'spam' | 'harassment' | 'hate_speech' | 'copyright' | 'violence' | 'other';
  details: string;
  status: 'pending' | 'reviewed' | 'actioned' | 'dismissed';
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}
```

---

## 3. Indeks Komposit Firestore (Untuk Stage 18)

Untuk menjamin kueri di `LocalProvider` kompatibel langsung dengan Firestore tanpa rewrite:

| Koleksi | Field Pengurutan & Filter | Kueri Terkait |
|---|---|---|
| `videos` | `category` (ASC), `createdAt` (DESC) | Filter video beranda berdasarkan kategori terbaru |
| `videos` | `channelId` (ASC), `createdAt` (DESC) | Daftar video channel di tab 'Videos' |
| `videos` | `visibility` (ASC), `viewsCount` (DESC) | Video publik terpopuler/trending |
| `comments` | `videoId` (ASC), `parentId` (ASC), `createdAt` (DESC) | Komentar video (termasuk balasan bertingkat) |
| `history` | `uid` (ASC), `watchedAt` (DESC) | Riwayat tontonan akun terbaru |
| `notifications` | `recipientUid` (ASC), `createdAt` (DESC) | Feed notifikasi pengguna |
| `subscriptions` | `subscriberId` (ASC), `createdAt` (DESC) | Daftar langganan pengguna |
| `playlists` | `ownerUid` (ASC), `updatedAt` (DESC) | Daftar playlist milik pengguna |

---

## 4. Perluasan Skema Stage 8 — Social Hub

Pada **Stage 8**, database IndexedDB (`DB_VERSION = 4`) dan lapisan Firestore menambahkan **10 koleksi baru** serta memperluas `community_posts`, `users.preferences.privacy`, dan `reports`:

### 4.1. Koleksi Baru Stage 8 (10 Koleksi)

| Koleksi | Deskripsi | ID Dokumen |
|---|---|---|
| `conversations` | Percakapan DM 1-on-1 dan grup (hingga 50 anggota), status permintaan pesan (`accepted` / `request` / `declined`), pin/mute/archive & counter belum dibaca per anggota | `conversationId` (atau `dm_{uidA}_{uidB}`) |
| `direct_messages` | Pesan teks, emoji, lampiran gambar terkompresi, kartu video (`sharedVideo`), balasan (`replyTo`), reaksi emoji, status edit/hapus lunak, dan array `readBy` | `messageId` |
| `typing_statuses` | Indikator sedang mengetik real-time dengan kedaluwarsa 4 detik per peserta percakapan | `{conversationId}_{uid}` |
| `post_comments` | Komentar pada postingan Dinamika (`community_posts`) | `commentCommentId` |
| `circles` | Komunitas penggemar (anime/topik/kanal), visibilitas (`public`/`private`), aturan (`rules`), kode undangan (`inviteCode`), moderasi (`slowModeSec`, `wordFilter`) | `circleId` |
| `circle_members` | Keanggotaan Circle beserta peran (`owner`/`moderator`/`member`), status (`active`/`pending`/`banned`), dan `mutedUntil` | `{circleId}_{uid}` |
| `circle_rooms` | Ruang obrolan teks multipel di dalam setiap Circle (mis. `#general`, `#diskusi-anime`) | `roomId` |
| `circle_messages` | Pesan real-time dalam ruang obrolan Circle | `circleMsgId` |
| `circle_events` | Acara nonton bareng (*Watch Party*) Circle yang tertaut ke Stage 6 Watch Room (`videoId`), daftar `rsvpUids`, dan `reminderUids` | `eventId` |
| `user_blocks` | Catatan blokir dan bisukan lintas fitur (`mode: 'block' | 'mute'`) yang diterapkan di DM, komentar video, danmaku, live chat premiere, postingan, dan komentar postingan | `{blockerUid}_{targetUid}` |

### 4.2. Perluasan Koleksi Sebelumnya

1. **`community_posts` (Stage 6 -> Dinamika Stage 8B):**
   - Ditambahkan `imageUrls: string[]` (hingga 9 gambar terkompresi), `sharedVideo` (`videoId`, `title`, `thumbnailUrl`, `channelName`, `startAtSec`), `hashtags: string[]`, `mentions: string[]`, `circleId?: string`, `pinned?: boolean`, `repostsCount?: number`, `repostedPostId?: string`, `repostedPostSnapshot`, `editWindowExpiresAt?: string` (15 menit), `status: 'published' | 'scheduled' | 'deleted'`, `scheduledFor?: string`, dan `publishedAt?: string`.
2. **`users.preferences.privacy`:**
   - Ditambahkan `whoCanMessage?: 'everyone' | 'followers' | 'nobody'` dan `readReceiptsEnabled?: boolean`.
3. **`reports` (Stage 7 Moderasi):**
   - `targetType` diperluas dengan `'post' | 'message' | 'circle'`.

### 4.3. Indeks Komposit Firestore Tambahan (Stage 8)

| Koleksi | Field Pengurutan & Filter | Kueri Terkait |
|---|---|---|
| `conversations` | `participantUids` (ARRAY_CONTAINS), `updatedAt` (DESC) | Inbox DM & permintaan pesan real-time |
| `direct_messages` | `conversationId` (ASC), `createdAt` (ASC) | Riwayat chat virtualized 60fps & pencarian internal |
| `community_posts` | `circleId` (ASC), `pinned` (DESC), `publishedAt` (DESC) | Feed postingan per Circle / Channel dengan pin |
| `community_posts` | `hashtags` (ARRAY_CONTAINS), `publishedAt` (DESC) | Halaman topik `#hashtag` & daftar trending |
| `post_comments` | `postId` (ASC), `createdAt` (ASC) | Utas komentar Dinamika |
| `circle_members` | `circleId` (ASC), `status` (ASC), `joinedAt` (ASC) | Daftar anggota, moderator & antrean permintaan gabung |
| `circle_messages` | `roomId` (ASC), `createdAt` (ASC) | Obrolan teks real-time per ruang Circle |
| `circle_events` | `circleId` (ASC), `scheduledAt` (ASC) | Jadwal Watch Party & pengingat acara |
| `user_blocks` | `blockerUid` (ASC), `createdAt` (DESC) | Dasbor Keamanan & penyaringan konten real-time |

---

## 5. Perluasan Skema Stage 16 — Ecosystem Features (Features 16–20)

Pada **Stage 16**, database IndexedDB dinaikkan ke `DB_VERSION = 11` dengan menambahkan **7 koleksi/object store baru**, memperluas skema `channels`, `videos`, `tracks`, dan `notifications`, serta menambahkan preferensi keterbacaan lokal (`kurotube_a11y_prefs_v1`).

### 5.1. Koleksi Baru Stage 16 (7 Koleksi)

| Koleksi | Deskripsi | KeyPath & Indeks | Aturan Pemilik & Privasi |
|---|---|---|---|
| `api_keys` | Kunci Creator API (SHA-256 hash `keyHash`, `keyPrefix`, `scopes`, `rateLimitPerMinute`, `status`) | `id`; indeks `ownerUid`, `keyHash`, `status` | Hanya pemilik (`ownerUid === uid`); plaintext key **tidak pernah disimpan**, hanya ditampilkan satu kali saat pembuatan/rotasi |
| `api_usage_logs` | Log pemanggilan endpoint REST API kreator untuk dasbor metrik `24h` / `7d` / `30d` | `id`; indeks `ownerUid`, `apiKeyId`, `timestamp` | Hanya pemilik kunci/kanal (`ownerUid === uid`) |
| `webhooks` | Langganan webhook terenkripsi HMAC-SHA256 (`targetUrl`, `secretHash` & `signingSecret`, `events`, `status`) | `id`; indeks `ownerUid`, `status` | Hanya pemilik (`ownerUid === uid`); URL diproteksi validasi anti-SSRF / loopback |
| `webhook_deliveries` | Riwayat pengiriman webhook, jumlah percobaan, `nextRetryAt`, HTTP status, dan status `dead_letter` | `id`; indeks `webhookId`, `ownerUid`, `status`, `nextRetryAt` | Hanya pemilik (`ownerUid === uid`); header `X-KuroTube-Signature: t=...,v1=...` |
| `notification_preferences` | Jam Tenang (`quietHoursEnabled`, `quietHoursStart/End`, `timezone`), jadwal digest (`off`/`daily`/`weekly`), `channelRules` | `uid`; indeks unik `uid` | Privat per pengguna (`uid === auth.uid`); aturan `mute` selalu menimpa `isPriority` |
| `notification_digests` | Bundel ringkasan notifikasi (`daily` / `weekly`) per periode dengan item terurut prioritas | `id`; indeks `uid`, `createdAt` | Privat per pengguna (`uid === auth.uid`) |
| `push_subscriptions` | Status izin Web Push per perangkat/browser beserta kesiapan server VAPID | `id`; indeks `uid` | Privat per pengguna (`uid === auth.uid`) |

### 5.2. Perluasan Koleksi Sebelumnya (Stage 16)

1. **`videos` (Features 17 & 20):**
   - `allowEmbeds?: boolean` (mengontrol izin embed per video; `private`/`scheduled`/`flagged`/`removed`/Private Vault selalu ditolak).
   - `hasAudioDescription?: boolean`, `hasSignLanguage?: boolean`, `hasSdh?: boolean` (dipakai untuk filter pencarian & badge pemutar).
2. **`channels` (Feature 17):**
   - `allowEmbedsDefault?: boolean` (default kebijakan embed tingkat kanal).
3. **`tracks` (Feature 20):**
   - `accessibilityRole?: 'standard' | 'audio_description' | 'sign_language' | 'sdh'`
   - `syncOffsetMs?: number`, `durationSec?: number`
   - `validationStatus?: 'valid' | 'warning' | 'malformed'`, `validationError?: string`
4. **`notifications` (Feature 19):**
   - `type` diperluas dengan `'digest' | 'release_reminder'`.
   - Ditambahkan `channelId?: string`, `videoId?: string`, `seriesId?: string`, `groupKey?: string`, `dedupeKey?: string`, `isPriority?: boolean`, `deliveredVia?: ('in_app' | 'digest' | 'push')[]`.
5. **LocalStorage (`kurotube_a11y_prefs_v1`):**
   - `SubtitleReadabilityPrefs`: `letterSpacingEm`, `lineHeight`, `readingSpeedHints`, `maxCpsThreshold`, `contrastPreset`, `duckOriginalAudioOnAd`, `adDuckLevel`, `signLanguagePipEnabled`, `signLanguagePipCorner`, `signLanguagePipSize`.

### 5.3. Endpoint LocalFunctionsService Stage 16

- **Creator API**: `creatorApi:listKeys`, `creatorApi:createKey`, `creatorApi:rotateKey`, `creatorApi:revokeKey`, `creatorApi:getUsageSummary`, `creatorApi:request` (`GET /v1/channel/stats`, `GET /v1/videos`, `POST /v1/videos/drafts` — selalu berstatus `private` & tidak pernah auto-publish).
- **Webhooks**: `webhooks:list`, `webhooks:create`, `webhooks:rotateSecret`, `webhooks:updateStatus`, `webhooks:delete`, `webhooks:listDeliveries`, `webhooks:dispatchEvent`, `webhooks:retryDue`.
- **Embeds & Feeds**: `oembed:get`, `socialMeta:get`, `feed:get` (RSS 2.0 & Atom 1.0 publik tanpa konten privat/unlisted/Vault).
- **Smart Digest**: `notifications:getPrefs`, `notifications:savePrefs`, `notifications:generateDigest`.
