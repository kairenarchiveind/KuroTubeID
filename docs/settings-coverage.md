# KuroTube Settings Coverage Matrix (82/82)

Total binding checklist items: **82** (exact sketch order across 12 categories).

| ID | Category | Row # | Label | Control Type | Device-Bound | Default | TestID | Wired Targets |
|---|---|---|---|---|---|---|---|---|
| S01-01 | account-profile | 1 | Avatar | profile_avatar | No | User avatar | `setting-S01-01` | authService.updateProfile, ProfilePage, Header |
| S01-02 | account-profile | 2 | Nickname | profile_text | No | Tako Otaku | `setting-S01-02` | authService.updateProfile, Header, WatchPage, ChannelDetailPage |
| S01-03 | account-profile | 3 | Gender | profile_radio | No | Prefer not to say | `setting-S01-03` | settingsService, user_settings |
| S01-04 | account-profile | 4 | Date of Birth | profile_date | No | Unset | `setting-S01-04` | settingsService, AuthUser.dob, Age-gating check |
| S01-05 | account-profile | 5 | Personal Signature | profile_multiline | No | Empty | `setting-S01-05` | authService.updateProfile, ProfilePage, ChannelDetailPage |
| S01-06 | account-profile | 6 | UID (Unique Identification) | profile_readonly_copy | No | Account UID | `setting-S01-06` | authService.getCurrentUser, clipboard |
| S01-07 | account-profile | 7 | QR Code Profile | profile_qrcode | No | Generated offline | `setting-S01-07` | qrSvg, ChannelDetailPage |
| S02-01 | time-management | 1 | Graph Statistic | chart | No | Live watch metrics | `setting-S02-01` | wellbeingService.getWellbeingDashboardSummary, WellbeingDashboardPage |
| S02-02 | time-management | 2 | Remind me when it's bedtime | toggle_with_config | No | OFF (22:00 - 06:00) | `setting-S02-02` | wellbeingService, AppShell |
| S02-03 | time-management | 3 | Remind me to take a break | toggle_with_config | No | OFF (45 min) | `setting-S02-03` | wellbeingService, AppShell, WatchPage |
| S02-04 | time-management | 4 | Shorts Feed Limit | toggle_with_config | No | OFF (30 min) | `setting-S02-04` | ShortsPage, AppShell, wellbeingService |
| S03-01 | notification | 1 | Master Switch | action_link | Yes | Device setting | `setting-S03-01` | AndroidPermission.openNotificationSettings, Notification.requestPermission |
| S03-02 | notification | 2 | Do Not Disturb | toggle | No | ON | `setting-S03-02` | notificationDigestService, useAppStore |
| S03-03 | notification | 3 | Interaction Notification [like, comment, @] | toggle | No | ON | `setting-S03-03` | notificationDigestService |
| S03-04 | notification | 4 | Scheduled Digest | toggle | No | OFF | `setting-S03-04` | notificationDigestService |
| S03-05 | notification | 5 | Subscriptions | toggle | No | ON | `setting-S03-05` | notificationDigestService |
| S03-06 | notification | 6 | Anime/Drama Update Reminders | toggle | No | ON | `setting-S03-06` | seriesService, notificationDigestService |
| S03-07 | notification | 7 | Series Update Reminders | toggle | No | ON | `setting-S03-07` | seriesService |
| S03-08 | notification | 8 | Search Content Update Reminders | toggle | No | OFF | `setting-S03-08` | notificationDigestService |
| S03-09 | notification | 9 | Other Subscription/Scheduled Reminders | toggle | No | ON | `setting-S03-09` | notificationDigestService |
| S03-10 | notification | 10 | Recommended Videos | toggle | No | OFF | `setting-S03-10` | notificationDigestService |
| S03-11 | notification | 11 | Recommended Ways to Create | toggle | No | OFF | `setting-S03-11` | notificationDigestService, StudioPage |
| S03-12 | notification | 12 | Activity on My Channel | toggle | No | ON | `setting-S03-12` | notificationDigestService |
| S03-13 | notification | 13 | Activity on My Comments | toggle | No | ON | `setting-S03-13` | notificationDigestService, videoService |
| S03-14 | notification | 14 | Promotional Content and Offers | toggle | No | OFF | `setting-S03-14` | notificationDigestService |
| S03-15 | notification | 15 | Mentions | toggle | No | ON | `setting-S03-15` | notificationDigestService |
| S03-16 | notification | 16 | Product Updates | toggle | No | ON | `setting-S03-16` | notificationDigestService |
| S03-17 | notification | 17 | Watch on TV | toggle | No | ON | `setting-S03-17` | WatchPage |
| S03-18 | notification | 18 | Disable Sounds & Vibrations | toggle | No | OFF | `setting-S03-18` | soundManager, NotificationsPage |
| S03-19 | notification | 19 | Now Playing | toggle | No | ON | `setting-S03-19` | WatchPage |
| S03-20 | notification | 20 | Others Reusing My Content | toggle | No | ON | `setting-S03-20` | duetService, powerToolsService |
| S03-21 | notification | 21 | Upload Service Notifications | toggle | No | ON | `setting-S03-21` | StudioPage, UploadQueueManager |
| S03-22 | notification | 22 | Value-Added Service Notifications | toggle | No | ON | `setting-S03-22` | gamificationService |
| S03-23 | notification | 23 | Account Security Notification | toggle | No | ON | `setting-S03-23` | securityService, notificationDigestService |
| S03-24 | notification | 24 | In-App Top Banner Reminder | toggle | No | ON | `setting-S03-24` | useToastStore, AppShell |
| S04-01 | message-settings | 1 | Notification | toggle | No | ON | `setting-S04-01` | socialService, MessagesPage |
| S04-02 | message-settings | 2 | Direct Messages Smart Filter | toggle | No | ON | `setting-S04-02` | socialService.sendDirectMessage, MessagesPage |
| S04-03 | message-settings | 3 | Manage Default Message Blocklist Keywords | submenu_chips | No | Default list enabled | `setting-S04-03` | socialService, MessagesPage, CommentsSection |
| S04-04 | message-settings | 4 | Replies & @ | radio | No | Everyone | `setting-S04-04` | policy.ts, videoService.addComment |
| S04-05 | message-settings | 5 | Likes | radio | No | Everyone | `setting-S04-05` | policy.ts, videoService |
| S04-06 | message-settings | 6 | New Followers | radio | No | Recent Notification | `setting-S04-06` | notificationDigestService, videoService |
| S04-07 | message-settings | 7 | Collapse Mentioned User Messages | toggle | No | OFF | `setting-S04-07` | MessagesPage |
| S04-08 | message-settings | 8 | Blocklist Management | submenu_blocklist | No | Manage list | `setting-S04-08` | socialService.getBlockedUserDocs, policy.ts |
| S04-09 | message-settings | 9 | Anti-Harassment Notification | submenu_anti_harassment | No | Everyone / Everyone / Everyone | `setting-S04-09` | policy.ts, videoService, socialService, WatchPage, MessagesPage |
| S05-01 | other-settings | 1 | Clear Storage Space | action_dialog | Yes | Action | `setting-S05-01` | caches API, settingsService.clearAppCache |
| S05-02 | other-settings | 2 | Image Watermark Settings | radio | No | Disabled | `setting-S05-02` | watermarkHelper, wellbeingService |
| S05-03 | other-settings | 3 | Auto-Prepare Installation Packages on Wi-Fi | toggle | No | ON | `setting-S05-03` | sw.js, settingsService |
| S05-04 | other-settings | 4 | Clipboard Auto-Jump | toggle | No | OFF | `setting-S05-04` | AppShell |
| S05-05 | other-settings | 5 | Screenshot Quick Sharing | toggle | No | OFF | `setting-S05-05` | WatchPage, privacyVaultService |
| S05-06 | other-settings | 6 | Timer | radio | No | Disabled | `setting-S05-06` | WatchPage, AppShell |
| S06-01 | quality | 1 | Video Quality on Mobile Networks | radio | No | Auto (Recommended) | `setting-S06-01` | WatchPage, ShortsPage, settingsService.resolveEffectivePlaybackQuality |
| S06-02 | quality | 2 | Video Quality on Wi-Fi | submenu_radio | No | Auto (Recommended) | `setting-S06-02` | WatchPage, ShortsPage, settingsService.resolveEffectivePlaybackQuality |
| S06-03 | quality | 3 | Audio Quality | radio | No | Normal | `setting-S06-03` | WatchPage, soundManager |
| S07-01 | playback | 1 | Autoplay Next Video | toggle | No | ON | `setting-S07-01` | WatchPage, AuthUser.preferences.autoPlay |
| S07-02 | playback | 2 | Double-Tap to Seek | slider | No | 10 seconds | `setting-S07-02` | WatchPage |
| S07-03 | playback | 3 | Zoom to Fit Screen | toggle | No | OFF | `setting-S07-03` | WatchPage |
| S07-04 | playback | 4 | Picture-in-Picture | toggle | No | ON | `setting-S07-04` | WatchPage |
| S08-01 | data-saving | 1 | Data Saving Mode | toggle | No | OFF | `setting-S08-01` | settingsService.resolveEffectivePlaybackQuality, PerformanceContext |
| S08-02 | data-saving | 2 | Reduce Smart Download Quality | toggle | No | OFF | `setting-S08-02` | DownloadsPage |
| S08-03 | data-saving | 3 | Reduce Download Quality | toggle | No | OFF | `setting-S08-03` | DownloadsPage, WatchPage |
| S08-04 | data-saving | 4 | Only Download over Wi-Fi or Unrestricted Data | toggle | No | ON | `setting-S08-04` | DownloadsPage, WatchPage |
| S08-05 | data-saving | 5 | Upload over Wi-Fi Only | toggle | No | OFF | `setting-S08-05` | StudioPage, UploadQueueManager |
| S08-06 | data-saving | 6 | Muted Playback if Feeds over Wi-Fi Only | toggle | No | OFF | `setting-S08-06` | VideoCard, HomePage |
| S08-07 | data-saving | 7 | Select Quality for Every Video | toggle | No | OFF | `setting-S08-07` | WatchPage |
| S08-08 | data-saving | 8 | Mobile Data Usage Reminder | toggle | No | ON | `setting-S08-08` | WatchPage, AppShell |
| S08-09 | data-saving | 9 | Reduce Video Quality | toggle | No | OFF | `setting-S08-09` | settingsService.resolveEffectivePlaybackQuality, WatchPage |
| S09-01 | downloads | 1 | Download Quality | select | No | 720p | `setting-S09-01` | DownloadsPage, WatchPage |
| S09-02 | downloads | 2 | Download over Wi-Fi Only | toggle | No | ON | `setting-S09-02` | DownloadsPage, WatchPage |
| S09-03 | downloads | 3 | Recommended Downloads | toggle | No | OFF | `setting-S09-03` | DownloadsPage |
| S09-04 | downloads | 4 | Use SD Card | toggle | Yes | OFF (Device-local) | `setting-S09-04` | DownloadsPage, AndroidPermission.getStorageSummaryJson |
| S09-05 | downloads | 5 | Delete All Downloads | action_dialog | No | Yes/No confirmation | `setting-S09-05` | DownloadsPage, storageService.deleteBlobsByPrefix |
| S09-06 | downloads | 6 | Available Storage | storage_bar | Yes | navigator.storage.estimate() | `setting-S09-06` | DownloadsPage, navigator.storage.estimate |
| S10-01 | livestream | 1 | Hold for Review | toggle | No | OFF | `setting-S10-01` | StudioLiveMode, socialService |
| S10-02 | livestream | 2 | Top Fans (Leaderboard) | toggle | No | ON | `setting-S10-02` | StudioLiveMode, RewardsPage |
| S10-03 | livestream | 3 | Watch Time XP | toggle | No | ON | `setting-S10-03` | gamificationService, StudioLiveMode |
| S10-04 | livestream | 4 | Superchat & Sticker Celebrations | toggle | No | ON | `setting-S10-04` | StudioLiveMode, SfxLifecycleBridge |
| S11-01 | accessibility | 1 | Accessibility Player | toggle | No | OFF | `setting-S11-01` | WatchPage, ShortsPage |
| S12-01 | help-and-policy | 1 | Help | route_link | No | /help | `setting-S12-01` | HelpCenterPage |
| S12-02 | help-and-policy | 2 | KuroTube Privacy Policy | route_link | No | /privacy | `setting-S12-02` | LegalPage |
| S12-03 | help-and-policy | 3 | KuroTube Terms of Service | route_link | No | /terms | `setting-S12-03` | LegalPage |
| S12-04 | help-and-policy | 4 | Send Feedback | feedback_form | No | Form -> feedback store | `setting-S12-04` | dataService (feedback), AdminPage |
| S12-05 | help-and-policy | 5 | About KuroTube | about_dialog | No | v1.1.4 (com.kurotube.app) | `setting-S12-05` | LegalPage, PWA Install |
