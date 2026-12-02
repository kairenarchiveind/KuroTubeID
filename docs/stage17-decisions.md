# KuroTube Stage 17 — Architecture & Specification Decisions Log

All ambiguities and platform trade-offs discovered during Phase 1 Audit are resolved below without altering Stages 1–16 behaviour except for bugfixes, settings wiring, accessibility upgrades, performance hardening, and cleanup.

---

## 1. Settings Persistence & Sync Boundary (`R-01`, `A-DATA-01`..`09`)
- **Decision:** Keep the active `LocalDataService` (`IndexedDB` `kurotube_local_db` + `BroadcastChannel('kurotube_event_bus')` + `src/services/policy.ts`) as the runtime provider for Stage 17, while modeling `user_settings` (canonical Firestore path equivalent `users/{uid}/settings/{groupId}`, stored in IndexedDB object store `user_settings` with `id = "${uid}_${groupId}"`) and `feedback` object store in full parity with Firebase Firestore security rules.
- **Rationale:** Per `R-01`, live Firebase provisioning (`google-services.json`, Cloud Firestore, Firebase Auth, Firebase MFA) belongs strictly to Stage 18. Implementing strict owner-only read/write, schema validation, enum/type enforcement, privacy & anti-harassment rules in `src/services/policy.ts`, debounced batched writes (500 ms), offline queue + retry, live `subscribeDocument` cross-tab sync, and per-field `_meta[key].updatedAt` last-write-wins merge guarantees zero data loss and 1:1 Stage 18 drop-in compatibility.
- **Limitation Logged:** Cross-device server push and Firestore Rules enforcement against uncooperative HTTP clients require Stage 18 Firebase deployment.

## 2. Single Source of Truth for Overlapping Settings (`A-LINK-02`)
- **Decision:** Introduce `src/config/settingsSchema.ts` and `src/services/settingsService.ts` as the single canonical owner of all 82 sketch items (`S01-01`..`S12-05`) and all 14 Advanced tabs + Stage 8–16 settings.
- **Shared Backing Keys:**
  - `theme` (`dark` | `light` | `amoled` | `high_contrast`) syncs bidirectionally with `kurotube_theme` & `AuthUser.preferences.theme`.
  - `language` (`id` | `en`) syncs with `useAppStore.language` & `AuthUser.preferences.language`.
  - `S07-01` (`autoplayNextVideo`) syncs with `AuthUser.preferences.autoPlay`.
  - `S02-02` (`bedtimeReminder`), `S02-03` (`breakReminder`), `S02-04` (`shortsFeedLimit`) sync with `wellbeingService.ts` storage & `AuthUser.preferences` cleanly so neither overrides the other.
  - `S04-08` (`blocklistManagement`) reads/writes directly to `user_blocks` (same store used by Privacy > Manage blocked users).
  - `S03-01`..`S03-24` & `S04-01` share notification delivery logic with `notificationDigestService.ts` (`notification_preferences` collection).

## 3. Resolution of `S03-02` Default (Do Not Disturb) & `S03-23` Security Alert Exception
- **Decision:** Set `S03-02` (`doNotDisturb`) default to `true` as specified in Category 3 default table (`T-A`), and explicitly enforce an automatic override so `S03-23` (`accountSecurityNotification`) alerts **never** get silenced by DND (matching standard security practice). Toggling `S03-23` OFF requires a typed/button confirmation warning dialog noting that account-theft/new-device/password-change alerts will stop.

## 4. Device-Bound Settings (`S03-01`, `S05-01`, `S09-04`, `S09-06`)
- **Decision:** Keep these 4 items strictly device-local (excluded from cross-account/cross-device cloud sync):
  - `S03-01` Notification Master Switch: NEVER renders as a local boolean toggle. Reads `window.AndroidPermission?.hasNotificationPermission?.()` / `Notification.permission`. Clicking triggers native `window.AndroidPermission?.openNotificationSettings?.()` (extended in `MainActivity.kt` using `Settings.ACTION_APP_NOTIFICATION_SETTINGS`) or browser `Notification.requestPermission()` + platform instructions modal.
  - `S05-01` Clear Storage Space: Shows real computed cache sizes (browser Cache API + non-account local caches + temp blobs), confirms before clearing, preserves downloads and account/login state, and reports freed bytes.
  - `S09-04` Use SD Card & `S09-06` SD Card Storage Bar: On web/PWA where the browser cannot enumerate removable SD cards, display an explicit honest badge/explanation (`Not available in web browser — Android app feature`) and check `navigator.storage.estimate()` for Internal Storage with progressbar ARIA + text alternative. On Android WebView, expose real native `StatFs` bridge in `MainActivity.kt` (`getStorageStatsJson()`) for internal & external SD volume detection.

## 5. Network Information API Fallback (`A-LINK-05`)
- **Decision:** Playback & download resolvers inspect `navigator.connection?.effectiveType` and `navigator.connection?.saveData` where supported. When `navigator.connection` is undefined (Firefox, Safari, desktop iOS), default safely to treating the connection as `unmetered` with a clear i18n note in Data Saving settings explaining that browser metered-network detection is unavailable on this browser.

## 6. Vite `viteSingleFile()` vs Code Splitting (`C-03`)
- **Context:** `app/build.gradle.kts` (`MainActivity.kt` WebView `file:///android_asset/` + `kurotube.app` asset loader) relies on `npm run build` producing a single classic `<script>` inside `dist/index.html` with zero `import.meta` and zero external ESM `import()` chunks (the build script wraps the sole `<script type="module">` into an IIFE and parses it with `new vm.Script(wrapped)`).
- **Decision:** Keep `viteSingleFile()` intact for `npm run build` so the Android APK build remains 100% intact, while:
  1. Dynamically importing DevPerfMonitor ONLY inside `if (import.meta.env.DEV)` (verified stripped by dead-code elimination & CI grep check `C-MON-01`),
  2. Eliminating unused heavy assets/code and lazy-mounting heavy modal trees/panels at React render level, and
  3. Providing an optional chunked web build mode (`vite build --mode chunked`) documented in `docs/stage17-audit.md` and `README.md` for standalone static PWA hosting if desired.

## 7. Security Boundary for TOTP 2FA & Legal Contact Address (`D-LEG-02`, `R-02`)
- **Decision:** Preserve existing client WebCrypto PBKDF2/SHA-256 + encrypted vault MFA implementation in `securityService.ts` (clearly documenting server-side verification as a Stage 18 Firebase Functions/MFA milestone). For `src/config/legal.ts`, contact channels use the in-app **Send Feedback (`S12-04`)** route (`/settings/help-and-policy#feedback`) plus `noreply@kurotube.id` / `https://kurotube.app` already present in repository code (`DevMailboxPage.tsx` & `seriesService.ts`).

## 8. App Identity Unification (`R-07`, `D-ID-01`)
- **Decision:** Change `applicationId` in `app/build.gradle.kts` line 16 from `"com.kurotube.app.atbmnl"` to `"com.kurotube.app"` so `namespace`, `applicationId`, `MainActivity.kt` package, `public/manifest.json` `id`, and all deep-link configs equal `com.kurotube.app` with zero suffix. Enforce via `scripts/verify-app-id.mjs`.
