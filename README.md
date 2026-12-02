# KuroTube — Platform Streaming Anime & Kreator

KuroTube adalah aplikasi video & hiburan bertema gelap dengan maskot gurita biru (**Tako / KuroCon**) yang dibangun menggunakan **React 19 + TypeScript + Vite + Tailwind CSS v4 + Zustand + Framer Motion** dan dibungkus ke dalam **Android WebView** (`com.kurotube.app` via `app/src/main/assets/index.html`).

---

## Arsitektur Utama & Stage 17 (Final Polish)

- **Settings Terpadu 12 Kategori / 82 Kontrol (`src/config/settingsSchema.ts`, `src/services/settingsService.ts`, `src/pages/SettingsPage.tsx`)**:
  - 12 kategori sesuai urutan spesifikasi: *Account Profile, Time Management, Notification, Message Settings, Other Settings, Quality, Playback, Data Saving, Downloads, Livestream, Accessibility, Help and Policy* (`S01-01`..`S12-05`) beserta tab *Lanjutan* (Theme Studio, Audio Equalizer, Subtitles, Shortcuts, Security, Parental Controls).
  - Sinkronisasi per akun + isolasi kontrol perangkat (`S03-01`, `S05-01`, `S09-04`, `S09-06`) + antrean tulis offline (`offlineQueue`) dan sinkronisasi lintas-tab.
- **Aksesibilitas WCAG 2.1 AA (`docs/a11y-report.md`, `src/index.css`)**:
  - Link *"Skip to main content"*, perangkap fokus modal, 4 tema (`dark`, `light`, `amoled`, `high_contrast`), dukungan `@media (prefers-contrast: more)` & `forced-colors`, target sentuh `>= 44x44px` (opsional `56px`), serta sistem gerak tri-state (`full` / `reduced` / `off`).
- **Performa, Stabilitas & Virtualisasi (`src/components/common/WindowedList.tsx`, `src/utils/sharedAudioContext.ts`, `src/utils/logger.ts`)**:
  - `<VirtualWindowList>` membatasi jumlah node DOM terpasang (`<= 36–40`) pada feed Beranda, Pencarian, dan Komentar.
  - Konsolidasi seluruh Web Audio (`soundManager`, `kawaiiAudio`, Studio, Voice Chat, WatchPage) ke satu singleton `sharedAudioContext` terhitung referensi agar aman di Android WebView.
  - Structured `logger` yang senyap di produksi (`0` panggilan `console.*` mentah) serta `devPerfMonitor` (`Ctrl+Shift+P` / `window.__kuroPerf`) yang hanya dimuat saat `import.meta.env.DEV` dan tereliminasi total dari `dist/index.html`.
- **Halaman Legal, Pusat Bantuan & PWA (`src/config/legal.ts`, `src/pages/LegalPage.tsx`, `public/sw.js`, `public/offline.html`)**:
  - Halaman `/terms`, `/privacy`, `/guidelines`, Pusat Bantuan (`18` kategori, `50+` topik), formulir masukan ke koleksi DB `feedback` lengkap dengan kotak masuk di `/admin`, serta Service Worker PWA + halaman offline.

---

## Pengelolaan Data Demo & Panel Admin (`/admin`)

1. Masuk ke akun Admin bawaan (`kuro_admin` / `Password123!`) atau buka `/dev/data` untuk beralih akun.
2. Buka `/admin`:
   - Tab **Seeder**: Isi data demo (14 video 16:9, 12 Short, 5 kanal, subtitle, chapter, danmaku) atau hapus bersih semua dokumen `isDemo: true` dengan konfirmasi ketik **`HAPUS DEMO`** / **`DELETE DEMO`**.
   - Tab **Masukan**: Tinjau laporan bug dan masukan pengguna (`feedback`) beserta lampiran tangkapan layar dan status (`open` -> `reviewed` -> `resolved`).

---

## Verifikasi & Skrip Audit

```bash
# 1. TypeScript type-check
npx tsc --noEmit

# 2. Seluruh suite tes unit & gerbang Stage 17
npm test

# 3. Build singlefile produksi + sinkronisasi aset Android
npm run build

# 4. Audit Stage 17 (App ID, 82 kontrol & tanpa emoji, higienitas bundle & PWA)
npm run audit:all

# 5. Build APK Android Debug
gradle assembleDebug
```
