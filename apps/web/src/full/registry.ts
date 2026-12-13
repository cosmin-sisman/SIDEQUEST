// The screens of the "Full app" design: addresses, zones and flows. Made by scripts/design-to-views.mjs.

export interface Screen {
  /** The address under /app. */
  slug: string
  title: string
  /** The zone of the design the screen belongs to; empty for a step of a flow. */
  zone: string
  /** What the screen is for, in the design's words. */
  about: string
  /** The phone view and the desktop view. A step of a flow has one of them. */
  m?: string
  d?: string
}
export interface Flow {
  n: number
  title: string
  about: string
  steps: { step: number; title: string; role: string; slug: string }[]
}

/** The shared part a view stands next to (see ./chrome), and the item of it that is on. */
export interface Chrome {
  part: keyof typeof import('./chrome').PARTS
  /** A desktop frame of menu + page (the fan's .dsh, the console's .csh), or a phone's tab bar. */
  layout: 'dsh' | 'csh' | 'tabs'
  at: number
}
export const CHROME: Record<string, Chrome> = {
  "SqTodayM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqQuestsM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 1
  },
  "SqMapM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 2
  },
  "SqEventM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqScheduleM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqInboxM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqSeasonM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 1
  },
  "SqStreakM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 1
  },
  "SqWalletM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 3
  },
  "SqShopM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 3
  },
  "SqFriendsM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqProfileM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqLoadingM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqEmptyM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 1
  },
  "SqOfflineM": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqF01s09": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqF02s01": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqF07s01": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqF08s01": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 3
  },
  "SqF09s03": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqF10s01": {
    "part": "FanTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqTodayD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 0
  },
  "SqQuestsD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 1
  },
  "SqSearchD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 1
  },
  "SqMapD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 2
  },
  "SqEventD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 6
  },
  "SqScheduleD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 6
  },
  "SqInboxD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 0
  },
  "SqQuestDailyD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 1
  },
  "SqQuestWeeklyD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 1
  },
  "SqQuestChainD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 6
  },
  "SqQuestCollectionD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 1
  },
  "SqSeasonD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 5
  },
  "SqStreakD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 5
  },
  "SqQuestTeamD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 5
  },
  "SqWalletD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 3
  },
  "SqPrizeD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 3
  },
  "SqShopD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 3
  },
  "SqShopItemD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 3
  },
  "SqLevelsD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 3
  },
  "SqBadgesD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 3
  },
  "SqHistoryD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 3
  },
  "SqFriendsD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 4
  },
  "SqInviteD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 4
  },
  "SqFriendD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 4
  },
  "SqRecapD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 4
  },
  "SqProfileD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqSettingsD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqEditProfileD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqNotifsD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqAccountsD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqPrivacyD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqHelpD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqDelete1D": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqDelete2D": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": -1
  },
  "SqLoadingD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 0
  },
  "SqEmptyD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 1
  },
  "SqOfflineD": {
    "part": "FanMenu",
    "layout": "dsh",
    "at": 0
  },
  "SqKScanM": {
    "part": "CrewTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqStationM": {
    "part": "CrewTabs",
    "layout": "tabs",
    "at": 1
  },
  "SqF02s10": {
    "part": "CrewTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqF08s05": {
    "part": "CrewTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqCOverviewM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqCLiveM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 1
  },
  "SqCQuestsM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 2
  },
  "SqCSeasonM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCPlacesM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCInventoryM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCPartnersM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 3
  },
  "SqCModerationM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 3
  },
  "SqCFraudM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 3
  },
  "SqCAnalyticsM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCFansM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCPushM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCTeamM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCIntegrationsM": {
    "part": "ConsoleTabs",
    "layout": "tabs",
    "at": 4
  },
  "SqCOverviewD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 0
  },
  "SqCLiveD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 1
  },
  "SqCQuestsD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 2
  },
  "SqCSeasonD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 3
  },
  "SqCPlacesD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 4
  },
  "SqCInventoryD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 5
  },
  "SqCPartnersD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 8
  },
  "SqCModerationD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 6
  },
  "SqCFraudD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 7
  },
  "SqCAnalyticsD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 9
  },
  "SqCFansD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 10
  },
  "SqCPushD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 11
  },
  "SqCTeamD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 12
  },
  "SqCIntegrationsD": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 13
  },
  "SqF05s03": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 6
  },
  "SqF06s01": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 7
  },
  "SqF06s04": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 10
  },
  "SqF09s02": {
    "part": "ConsoleMenu",
    "layout": "csh",
    "at": 1
  },
  "SqBHomeM": {
    "part": "BrandTabs",
    "layout": "tabs",
    "at": 0
  },
  "SqBReportM": {
    "part": "BrandTabs",
    "layout": "tabs",
    "at": 2
  },
  "SqBHomeD": {
    "part": "BrandMenu",
    "layout": "csh",
    "at": 0
  },
  "SqBReportD": {
    "part": "BrandMenu",
    "layout": "csh",
    "at": 2
  },
  "SqF03s09": {
    "part": "BrandMenu",
    "layout": "csh",
    "at": 2
  }
}

/** The phone views drawn for one window, with the height of that window in the design. */
export const ONE_WINDOW: Record<string, number> = {
  "SqSplashM": 844,
  "SqWelcomeM": 844,
  "SqSignUpM": 844,
  "SqLogInM": 844,
  "SqVerifyM": 844,
  "SqSetupM": 844,
  "SqTastesM": 844,
  "SqPermsM": 844,
  "SqMapM": 844,
  "SqScheduleM": 844,
  "SqPQrM": 844,
  "SqPCodeM": 844,
  "SqPGpsM": 844,
  "SqPNfcM": 844,
  "SqPCrewM": 844,
  "SqPTicketM": 844,
  "SqPPhotoM": 844,
  "SqPVideoM": 844,
  "SqPPostM": 844,
  "SqPAudioM": 844,
  "SqPQuizM": 844,
  "SqPClueM": 844,
  "SqPLiveM": 844,
  "SqPDropM": 844,
  "SqPMeetM": 844,
  "SqPFriendM": 844,
  "SqPListenM": 844,
  "SqPMoveM": 844,
  "SqPPayM": 844,
  "SqSuccessM": 844,
  "SqPrizeM": 844,
  "SqBadgesM": 844,
  "SqFriendM": 844,
  "SqRecapM": 844,
  "SqDeletedM": 844,
  "SqLogoutM": 844,
  "SqLoadingM": 844,
  "SqOfflineM": 844,
  "SqNotFoundM": 844,
  "SqErrorM": 844,
  "SqNoPermM": 844,
  "SqUpdateM": 844,
  "SqExpiredM": 844,
  "SqBlockedM": 844,
  "SqMaintenanceM": 844,
  "SqKSignInM": 844,
  "SqKScanM": 844,
  "SqKValidM": 844,
  "SqKInvalidM": 844,
  "SqCSignInM": 844,
  "SqF01s01": 844,
  "SqF01s02": 844,
  "SqF01s03": 844,
  "SqF01s04": 844,
  "SqF01s05": 844,
  "SqF01s06": 844,
  "SqF01s08": 844,
  "SqF01s11": 844,
  "SqF01s12": 844,
  "SqF01s13": 844,
  "SqF02s03": 844,
  "SqF02s04": 844,
  "SqF02s05": 844,
  "SqF02s06": 844,
  "SqF02s07": 844,
  "SqF02s08": 844,
  "SqF02s09": 844,
  "SqF02s10": 844,
  "SqF02s11": 844,
  "SqF03s05": 844,
  "SqF03s06": 844,
  "SqF03s07": 844,
  "SqF03s08": 844,
  "SqF05s01": 844,
  "SqF05s04": 844,
  "SqF06s02": 844,
  "SqF07s03": 844,
  "SqF07s04": 844,
  "SqF07s05": 844,
  "SqF07s06": 844,
  "SqF08s04": 844,
  "SqF08s05": 844,
  "SqF08s06": 844,
  "SqF09s04": 844,
  "SqF09s05": 844,
  "SqF10s06": 844,
  "SqF10s07": 844
}

export const SCREENS: Screen[] = [
  {
    "slug": "",
    "title": "Launch screen",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqSplashM",
    "d": "SqSplashD"
  },
  {
    "slug": "welcome",
    "title": "Welcome",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqWelcomeM",
    "d": "SqWelcomeD"
  },
  {
    "slug": "sign-up",
    "title": "Sign up",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqSignUpM",
    "d": "SqSignUpD"
  },
  {
    "slug": "log-in",
    "title": "Log in",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqLogInM",
    "d": "SqLogInD"
  },
  {
    "slug": "verify",
    "title": "Verify the code",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqVerifyM",
    "d": "SqVerifyD"
  },
  {
    "slug": "setup",
    "title": "Set up your profile",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqSetupM",
    "d": "SqSetupD"
  },
  {
    "slug": "tastes",
    "title": "Pick your tastes",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqTastesM",
    "d": "SqTastesD"
  },
  {
    "slug": "connect",
    "title": "Connect your accounts",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqConnectM",
    "d": "SqConnectD"
  },
  {
    "slug": "perms",
    "title": "Permissions",
    "zone": "01 Access and onboarding",
    "about": "",
    "m": "SqPermsM",
    "d": "SqPermsD"
  },
  {
    "slug": "today",
    "title": "Today",
    "zone": "02 Home and discovery",
    "about": "",
    "m": "SqTodayM",
    "d": "SqTodayD"
  },
  {
    "slug": "quests",
    "title": "Quests",
    "zone": "02 Home and discovery",
    "about": "",
    "m": "SqQuestsM",
    "d": "SqQuestsD"
  },
  {
    "slug": "search",
    "title": "Search and filters",
    "zone": "02 Home and discovery",
    "about": "",
    "m": "SqSearchM",
    "d": "SqSearchD"
  },
  {
    "slug": "map",
    "title": "Map",
    "zone": "02 Home and discovery",
    "about": "",
    "m": "SqMapM",
    "d": "SqMapD"
  },
  {
    "slug": "event",
    "title": "Event hub: Aurora",
    "zone": "02 Home and discovery",
    "about": "Event mode switches on when the fan passes the gate.",
    "m": "SqEventM",
    "d": "SqEventD"
  },
  {
    "slug": "schedule",
    "title": "Schedule",
    "zone": "02 Home and discovery",
    "about": "",
    "m": "SqScheduleM",
    "d": "SqScheduleD"
  },
  {
    "slug": "inbox",
    "title": "Inbox",
    "zone": "02 Home and discovery",
    "about": "",
    "m": "SqInboxM",
    "d": "SqInboxD"
  },
  {
    "slug": "quest/daily",
    "title": "Daily quest",
    "zone": "03 Quest forms",
    "about": "Quest 1 in the spec: partner payment plus a hidden code, daily reset.",
    "m": "SqQuestDailyM",
    "d": "SqQuestDailyD"
  },
  {
    "slug": "quest/weekly",
    "title": "Weekly quest",
    "zone": "03 Quest forms",
    "about": "Quest 4 in the spec: movement proof from the activity tracker.",
    "m": "SqQuestWeeklyM",
    "d": "SqQuestWeeklyD"
  },
  {
    "slug": "quest/chain",
    "title": "Chain quest",
    "zone": "03 Quest forms",
    "about": "Quest 8 in the spec: five steps in order, a final prize with limited stock.",
    "m": "SqQuestChainM",
    "d": "SqQuestChainD"
  },
  {
    "slug": "quest/collection",
    "title": "Collection",
    "zone": "03 Quest forms",
    "about": "Quest 11 in the spec: eight murals in any order, badges at 4, 6 and 8.",
    "m": "SqQuestCollectionM",
    "d": "SqQuestCollectionD"
  },
  {
    "slug": "season",
    "title": "Season pass",
    "zone": "03 Quest forms",
    "about": "Quest 14 in the spec: three-month season, five tiers, chapters, live moments with double season XP.",
    "m": "SqSeasonM",
    "d": "SqSeasonD"
  },
  {
    "slug": "streak",
    "title": "Streak calendar",
    "zone": "03 Quest forms",
    "about": "Quest 15 in the spec: Polar Winter, one door a day, freezes protect the streak. Shown on 13 December.",
    "m": "SqStreakM",
    "d": "SqStreakD"
  },
  {
    "slug": "quest/team",
    "title": "Team quest",
    "zone": "03 Quest forms",
    "about": "Quest 13 in the spec: a team of 2 to 5 fills a herbarium of 12 species.",
    "m": "SqQuestTeamM",
    "d": "SqQuestTeamD"
  },
  {
    "slug": "proof/qr",
    "title": "Proof: QR scan",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "qr_scan. Codes rotate, so a photo of a code does not work.",
    "m": "SqPQrM",
    "d": "SqPQrD"
  },
  {
    "slug": "proof/code",
    "title": "Proof: hidden code",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "hidden_code. Single-use codes, three tries, then a pause.",
    "m": "SqPCodeM",
    "d": "SqPCodeD"
  },
  {
    "slug": "proof/gps",
    "title": "Proof: stay in the zone",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "gps_geofence. 60 m radius, 2 minutes inside, speed and mock-location checks.",
    "m": "SqPGpsM",
    "d": "SqPGpsD"
  },
  {
    "slug": "proof/nfc",
    "title": "Proof: NFC tap",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "nfc_tap. A signed tag on the post, with a QR fallback.",
    "m": "SqPNfcM",
    "d": "SqPNfcD"
  },
  {
    "slug": "proof/crew",
    "title": "Proof: crew scan",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "crew_scan. The fan shows a rotating code, a crew member scans it.",
    "m": "SqPCrewM",
    "d": "SqPCrewD"
  },
  {
    "slug": "proof/ticket",
    "title": "Proof: link a ticket",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "ticket_scan. Simulated in the demo: one ticket, one account.",
    "m": "SqPTicketM",
    "d": "SqPTicketD"
  },
  {
    "slug": "proof/photo",
    "title": "Proof: photo, checked by AI",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "photo_ai. Needs 0.80 confidence, taken live, in the zone.",
    "m": "SqPPhotoM",
    "d": "SqPPhotoD"
  },
  {
    "slug": "proof/video",
    "title": "Proof: video, checked by AI",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "video_ai. Ten seconds, recorded in the app.",
    "m": "SqPVideoM",
    "d": "SqPVideoD"
  },
  {
    "slug": "proof/post",
    "title": "Proof: public post",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "ugc_post. Link to a public post with the hashtag, re-checked after 24 hours.",
    "m": "SqPPostM",
    "d": "SqPPostD"
  },
  {
    "slug": "proof/audio",
    "title": "Proof: audio match",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "audio_match. The phone listens for the live set, no recording is kept.",
    "m": "SqPAudioM",
    "d": "SqPAudioD"
  },
  {
    "slug": "proof/quiz",
    "title": "Proof: timed quiz",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "timed_quiz. Three questions, 15 seconds each, drawn from a pool.",
    "m": "SqPQuizM",
    "d": "SqPQuizD"
  },
  {
    "slug": "proof/clue",
    "title": "Proof: photo clue",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "photo_clue. A cropped photo, hints that cost points, GPS confirms the find.",
    "m": "SqPClueM",
    "d": "SqPClueD"
  },
  {
    "slug": "proof/live",
    "title": "Proof: live moment",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "live_moment. One short window, everyone in the zone at the same time.",
    "m": "SqPLiveM",
    "d": "SqPLiveD"
  },
  {
    "slug": "proof/drop",
    "title": "Proof: limited drop",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "limited_drop. Stock goes down atomically, with a fallback reward.",
    "m": "SqPDropM",
    "d": "SqPDropD"
  },
  {
    "slug": "proof/adaptive",
    "title": "Proof: adaptive pick",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "adaptive_ai. The daily quest is chosen for this fan, with the reasons shown.",
    "m": "SqPAdaptiveM",
    "d": "SqPAdaptiveD"
  },
  {
    "slug": "proof/meet",
    "title": "Proof: meet someone",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "meet_someone. Two phones scan each other within 10 m.",
    "m": "SqPMeetM",
    "d": "SqPMeetD"
  },
  {
    "slug": "proof/friend",
    "title": "Proof: friend challenge",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "friend_challenge. An invite link, both sides get the reward.",
    "m": "SqPFriendM",
    "d": "SqPFriendD"
  },
  {
    "slug": "proof/listen",
    "title": "Proof: listening",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "listening. Minutes from the connected music account, audio match as fallback.",
    "m": "SqPListenM",
    "d": "SqPListenD"
  },
  {
    "slug": "proof/move",
    "title": "Proof: movement",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "movement. Sessions from the activity tracker, with speed checks.",
    "m": "SqPMoveM",
    "d": "SqPMoveD"
  },
  {
    "slug": "proof/pay",
    "title": "Proof: partner payment",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "partner_payment with hidden_code. Simulated in the demo.",
    "m": "SqPPayM",
    "d": "SqPPayD"
  },
  {
    "slug": "outcome/reward",
    "title": "Outcome: reward",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "Single-hero reward. XP for the level, points for the shop, then what it unlocked.",
    "m": "SqSuccessM",
    "d": "SqSuccessD"
  },
  {
    "slug": "outcome/review",
    "title": "Outcome: needs review",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "Between 0.60 and 0.80 a crew member looks at the proof.",
    "m": "SqReviewM",
    "d": "SqReviewD"
  },
  {
    "slug": "outcome/failed",
    "title": "Outcome: could not verify",
    "zone": "04 Proofs: 22 ways to prove a quest",
    "about": "Every rejection says why and what to do next. Three failures pause the quest.",
    "m": "SqFailedM",
    "d": "SqFailedD"
  },
  {
    "slug": "wallet",
    "title": "Rewards wallet",
    "zone": "05 Rewards",
    "about": "",
    "m": "SqWalletM",
    "d": "SqWalletD"
  },
  {
    "slug": "prize",
    "title": "Prize ticket",
    "zone": "05 Rewards",
    "about": "The fan shows this code. A crew member scans it and the stock goes down by one.",
    "m": "SqPrizeM",
    "d": "SqPrizeD"
  },
  {
    "slug": "shop",
    "title": "Shop",
    "zone": "05 Rewards",
    "about": "",
    "m": "SqShopM",
    "d": "SqShopD"
  },
  {
    "slug": "shop-item",
    "title": "Shop item",
    "zone": "05 Rewards",
    "about": "",
    "m": "SqShopItemM",
    "d": "SqShopItemD"
  },
  {
    "slug": "levels",
    "title": "Levels and perks",
    "zone": "05 Rewards",
    "about": "Levels come from total XP and never reset: Bronze 0, Silver 1,000, Gold 3,000, Platinum 7,000.",
    "m": "SqLevelsM",
    "d": "SqLevelsD"
  },
  {
    "slug": "badges",
    "title": "Badges",
    "zone": "05 Rewards",
    "about": "",
    "m": "SqBadgesM",
    "d": "SqBadgesD"
  },
  {
    "slug": "history",
    "title": "Points and XP history",
    "zone": "05 Rewards",
    "about": "",
    "m": "SqHistoryM",
    "d": "SqHistoryD"
  },
  {
    "slug": "friends",
    "title": "Friends and leaderboard",
    "zone": "06 Friends",
    "about": "",
    "m": "SqFriendsM",
    "d": "SqFriendsD"
  },
  {
    "slug": "invite",
    "title": "Invite friends",
    "zone": "06 Friends",
    "about": "",
    "m": "SqInviteM",
    "d": "SqInviteD"
  },
  {
    "slug": "friend",
    "title": "Friend profile",
    "zone": "06 Friends",
    "about": "A friend only sees a first name, a colour, the level and badges.",
    "m": "SqFriendM",
    "d": "SqFriendD"
  },
  {
    "slug": "recap",
    "title": "Recap",
    "zone": "06 Friends",
    "about": "A recap is made for every chapter. It is posted only if the fan chooses to.",
    "m": "SqRecapM",
    "d": "SqRecapD"
  },
  {
    "slug": "profile",
    "title": "Profile",
    "zone": "07 Account",
    "about": "",
    "m": "SqProfileM",
    "d": "SqProfileD"
  },
  {
    "slug": "settings",
    "title": "Settings",
    "zone": "07 Account",
    "about": "",
    "m": "SqSettingsM",
    "d": "SqSettingsD"
  },
  {
    "slug": "edit-profile",
    "title": "Edit profile",
    "zone": "07 Account",
    "about": "",
    "m": "SqEditProfileM",
    "d": "SqEditProfileD"
  },
  {
    "slug": "notifs",
    "title": "Notification settings",
    "zone": "07 Account",
    "about": "",
    "m": "SqNotifsM",
    "d": "SqNotifsD"
  },
  {
    "slug": "accounts",
    "title": "Sign-in and connected accounts",
    "zone": "07 Account",
    "about": "No third-party names: connections are shown by what they do. Ticket, payments and movement stay simulated in the demo.",
    "m": "SqAccountsM",
    "d": "SqAccountsD"
  },
  {
    "slug": "privacy",
    "title": "Privacy and data",
    "zone": "07 Account",
    "about": "",
    "m": "SqPrivacyM",
    "d": "SqPrivacyD"
  },
  {
    "slug": "help",
    "title": "Help",
    "zone": "07 Account",
    "about": "",
    "m": "SqHelpM",
    "d": "SqHelpD"
  },
  {
    "slug": "delete1",
    "title": "Delete account, what to know",
    "zone": "07 Account",
    "about": "Step 1 says plainly what is lost and offers softer options first.",
    "m": "SqDelete1M",
    "d": "SqDelete1D"
  },
  {
    "slug": "delete2",
    "title": "Delete account, confirm",
    "zone": "07 Account",
    "about": "Step 2 asks for a reason, a typed word and a fresh sign-in code.",
    "m": "SqDelete2M",
    "d": "SqDelete2D"
  },
  {
    "slug": "deleted",
    "title": "Account scheduled for deletion",
    "zone": "07 Account",
    "about": "",
    "m": "SqDeletedM",
    "d": "SqDeletedD"
  },
  {
    "slug": "logout",
    "title": "Log out",
    "zone": "07 Account",
    "about": "",
    "m": "SqLogoutM",
    "d": "SqLogoutD"
  },
  {
    "slug": "loading",
    "title": "Loading",
    "zone": "08 System states",
    "about": "Skeletons keep the shape of the page that is coming, so nothing jumps.",
    "m": "SqLoadingM",
    "d": "SqLoadingD"
  },
  {
    "slug": "empty",
    "title": "Empty states",
    "zone": "08 System states",
    "about": "An empty screen says what to do next.",
    "m": "SqEmptyM",
    "d": "SqEmptyD"
  },
  {
    "slug": "offline",
    "title": "Offline",
    "zone": "08 System states",
    "about": "Tickets open without signal. Proofs wait in a queue and send themselves.",
    "m": "SqOfflineM",
    "d": "SqOfflineD"
  },
  {
    "slug": "not-found",
    "title": "Page not found (404)",
    "zone": "08 System states",
    "about": "",
    "m": "SqNotFoundM",
    "d": "SqNotFoundD"
  },
  {
    "slug": "error",
    "title": "Something went wrong (500)",
    "zone": "08 System states",
    "about": "",
    "m": "SqErrorM",
    "d": "SqErrorD"
  },
  {
    "slug": "no-perm",
    "title": "Permission is off",
    "zone": "08 System states",
    "about": "Every proof that needs a permission has a way out that does not.",
    "m": "SqNoPermM",
    "d": "SqNoPermD"
  },
  {
    "slug": "update",
    "title": "Update needed",
    "zone": "08 System states",
    "about": "",
    "m": "SqUpdateM",
    "d": "SqUpdateD"
  },
  {
    "slug": "expired",
    "title": "Session expired",
    "zone": "08 System states",
    "about": "",
    "m": "SqExpiredM",
    "d": "SqExpiredD"
  },
  {
    "slug": "blocked",
    "title": "Account on hold",
    "zone": "08 System states",
    "about": "Anti-cheat pauses an account, says why, and gives a way to answer.",
    "m": "SqBlockedM",
    "d": "SqBlockedD"
  },
  {
    "slug": "maintenance",
    "title": "Maintenance",
    "zone": "08 System states",
    "about": "",
    "m": "SqMaintenanceM",
    "d": "SqMaintenanceD"
  },
  {
    "slug": "feedback",
    "title": "Toasts, dialogs and sheets",
    "zone": "08 System states",
    "about": "Small feedback: a toast names the action that just happened, a dialog names what will happen.",
    "m": "SqFeedbackM",
    "d": "SqFeedbackD"
  },
  {
    "slug": "crew/sign-in",
    "title": "Crew sign-in",
    "zone": "09 On-site crew",
    "about": "Crew join with a stand code and a personal PIN. No account, no app store.",
    "m": "SqKSignInM",
    "d": "SqKSignInD"
  },
  {
    "slug": "crew/scan",
    "title": "Crew scanner",
    "zone": "09 On-site crew",
    "about": "One scanner for three jobs: prize pick-up, quest check-in and tickets.",
    "m": "SqKScanM",
    "d": "SqKScanD"
  },
  {
    "slug": "crew/valid",
    "title": "Scan accepted",
    "zone": "09 On-site crew",
    "about": "Stock goes down by one at the moment of the scan, never before.",
    "m": "SqKValidM",
    "d": "SqKValidD"
  },
  {
    "slug": "crew/invalid",
    "title": "Scan refused",
    "zone": "09 On-site crew",
    "about": "A refusal says why and what to tell the fan.",
    "m": "SqKInvalidM",
    "d": "SqKInvalidD"
  },
  {
    "slug": "crew/stand",
    "title": "Stand dashboard",
    "zone": "09 On-site crew",
    "about": "What a stand lead needs during a shift: stock, queue, the drop switch.",
    "m": "SqStationM",
    "d": "SqStationD"
  },
  {
    "slug": "wall",
    "title": "Live wall",
    "zone": "09 On-site crew",
    "about": "The big screen by the stage. Updates in real time, shows first names only.",
    "m": "SqWallM",
    "d": "SqWallD"
  },
  {
    "slug": "console/sign-in",
    "title": "Console sign-in",
    "zone": "10 Organizer console",
    "about": "One door for organizers, brand partners, artists and crew leads. The role decides what opens.",
    "m": "SqCSignInM",
    "d": "SqCSignInD"
  },
  {
    "slug": "console/events",
    "title": "Your events",
    "zone": "10 Organizer console",
    "about": "An organizer can be a festival, a market, a mall, a museum or a city. Each event is one chapter of a season.",
    "m": "SqCEventsM",
    "d": "SqCEventsD"
  },
  {
    "slug": "console/create",
    "title": "Create an event",
    "zone": "10 Organizer console",
    "about": "Five steps: basics, places, season, partners, go live. A draft saves itself.",
    "m": "SqCCreateM",
    "d": "SqCCreateD"
  },
  {
    "slug": "console/overview",
    "title": "Event overview",
    "zone": "10 Organizer console",
    "about": "The first screen of the day: what is happening, what needs a decision.",
    "m": "SqCOverviewM",
    "d": "SqCOverviewD"
  },
  {
    "slug": "console/live",
    "title": "Live ops",
    "zone": "10 Organizer console",
    "about": "Real time. The map, the feed and the controls that change what fans see within seconds.",
    "m": "SqCLiveM",
    "d": "SqCLiveD"
  },
  {
    "slug": "console/quests",
    "title": "Quests",
    "zone": "10 Organizer console",
    "about": "Every quest of the event, whoever built it. Brand quests arrive here for approval.",
    "m": "SqCQuestsM",
    "d": "SqCQuestsD"
  },
  {
    "slug": "console/season",
    "title": "Season pass",
    "zone": "10 Organizer console",
    "about": "A season lasts three months and has chapters. Season XP resets, total XP and levels never do.",
    "m": "SqCSeasonM",
    "d": "SqCSeasonD"
  },
  {
    "slug": "console/places",
    "title": "Places and zones",
    "zone": "10 Organizer console",
    "about": "A place is where a quest can ask a fan to be: a zone on the map, a tap post, a code on a counter.",
    "m": "SqCPlacesM",
    "d": "SqCPlacesD"
  },
  {
    "slug": "console/inventory",
    "title": "Rewards and stock",
    "zone": "10 Organizer console",
    "about": "Limited prizes are reserved in one step when a fan wins, held for a while, then returned. A fallback pays out when stock is gone.",
    "m": "SqCInventoryM",
    "d": "SqCInventoryD"
  },
  {
    "slug": "console/partners",
    "title": "Partners and approvals",
    "zone": "10 Organizer console",
    "about": "Brands build their own quests from templates. Nothing reaches fans before the organizer approves it.",
    "m": "SqCPartnersM",
    "d": "SqCPartnersD"
  },
  {
    "slug": "console/moderation",
    "title": "Moderation queue",
    "zone": "10 Organizer console",
    "about": "The photo check passes most proofs by itself. A person only sees the ones under the pass score.",
    "m": "SqCModerationM",
    "d": "SqCModerationD"
  },
  {
    "slug": "console/fraud",
    "title": "Fraud and fair play",
    "zone": "10 Organizer console",
    "about": "Anti-cheat rules come from each quest. This is where they are tuned and where held accounts get a decision.",
    "m": "SqCFraudM",
    "d": "SqCFraudD"
  },
  {
    "slug": "console/analytics",
    "title": "Analytics",
    "zone": "10 Organizer console",
    "about": "Statistics that answer the pitch: did quests move people, did they discover something, did they come back.",
    "m": "SqCAnalyticsM",
    "d": "SqCAnalyticsD"
  },
  {
    "slug": "console/fans",
    "title": "Fans",
    "zone": "10 Organizer console",
    "about": "Organizers see a first name and an initial. Partners only ever see totals.",
    "m": "SqCFansM",
    "d": "SqCFansD"
  },
  {
    "slug": "console/push",
    "title": "Push and announcements",
    "zone": "10 Organizer console",
    "about": "A push always opens a quest or a place. Fans get at most two a day from an event.",
    "m": "SqCPushM",
    "d": "SqCPushD"
  },
  {
    "slug": "console/team",
    "title": "Team and roles",
    "zone": "10 Organizer console",
    "about": "Seven roles, from owner to artist. A brand partner edits only its own quests and sees only totals.",
    "m": "SqCTeamM",
    "d": "SqCTeamD"
  },
  {
    "slug": "console/integrations",
    "title": "Integrations and developers",
    "zone": "10 Organizer console",
    "about": "Every outside service is named by what it does. Demo mode means the answer is simulated for the hackathon.",
    "m": "SqCIntegrationsM",
    "d": "SqCIntegrationsD"
  },
  {
    "slug": "console/builder/1",
    "title": "Builder: form and basics",
    "zone": "11 Quest builder",
    "about": "Five forms from the spec. The form decides which fields the next steps show.",
    "m": "SqQB1M",
    "d": "SqQB1D"
  },
  {
    "slug": "console/builder/2",
    "title": "Builder: steps and proofs",
    "zone": "11 Quest builder",
    "about": "Each step asks for one proof from the library of 22. Steps can be dragged to reorder.",
    "m": "SqQB2M",
    "d": "SqQB2D"
  },
  {
    "slug": "console/builder/proofs",
    "title": "Builder: proof library",
    "zone": "11 Quest builder",
    "about": "All 22 proof types from the spec, grouped by what they ask of the fan. Three are simulated in the demo.",
    "m": "SqQBLibM",
    "d": "SqQBLibD"
  },
  {
    "slug": "console/builder/3",
    "title": "Builder: rewards and stock",
    "zone": "11 Quest builder",
    "about": "Every quest pays XP and points. A limited prize needs stock, a hold time and a fallback.",
    "m": "SqQB3M",
    "d": "SqQB3D"
  },
  {
    "slug": "console/builder/4",
    "title": "Builder: rules and fair play",
    "zone": "11 Quest builder",
    "about": "The spec fields requires, anti_cheat and on_fail, in plain words.",
    "m": "SqQB4M",
    "d": "SqQB4D"
  },
  {
    "slug": "console/builder/5",
    "title": "Builder: review and publish",
    "zone": "11 Quest builder",
    "about": "The builder writes the same JSON the spec uses as seed data. A brand sends for approval instead of publishing.",
    "m": "SqQB5M",
    "d": "SqQB5D"
  },
  {
    "slug": "brand/home",
    "title": "Brand home",
    "zone": "12 Brand portal and artist panel",
    "about": "A brand sees its own quests, its stock and totals. Never a fan by name.",
    "m": "SqBHomeM",
    "d": "SqBHomeD"
  },
  {
    "slug": "brand/builder",
    "title": "Brand quest builder",
    "zone": "12 Brand portal and artist panel",
    "about": "Brands start from a template. XP, points and fair play are set by the organizer, and every quest is sent for approval.",
    "m": "SqBBuilderM",
    "d": "SqBBuilderD"
  },
  {
    "slug": "brand/report",
    "title": "Brand report",
    "zone": "12 Brand portal and artist panel",
    "about": "What a partner takes home: reach, time at the stand, redemptions. Totals only.",
    "m": "SqBReportM",
    "d": "SqBReportD"
  },
  {
    "slug": "artist",
    "title": "Artist panel",
    "zone": "12 Brand portal and artist panel",
    "about": "An artist can start a live moment from the side of the stage, and sees who discovered them.",
    "m": "SqAHomeM",
    "d": "SqAHomeD"
  },
  {
    "slug": "flow/1/1",
    "title": "The app opens",
    "zone": "",
    "about": "",
    "m": "SqF01s01"
  },
  {
    "slug": "flow/1/2",
    "title": "Three promises, one button",
    "zone": "",
    "about": "",
    "m": "SqF01s02"
  },
  {
    "slug": "flow/1/3",
    "title": "Email, phone or passkey",
    "zone": "",
    "about": "",
    "m": "SqF01s03"
  },
  {
    "slug": "flow/1/4",
    "title": "A six digit code",
    "zone": "",
    "about": "",
    "m": "SqF01s04"
  },
  {
    "slug": "flow/1/5",
    "title": "A first name and a colour",
    "zone": "",
    "about": "",
    "m": "SqF01s05"
  },
  {
    "slug": "flow/1/6",
    "title": "What she likes",
    "zone": "",
    "about": "",
    "m": "SqF01s06"
  },
  {
    "slug": "flow/1/7",
    "title": "Accounts that unlock quests",
    "zone": "",
    "about": "",
    "m": "SqF01s07"
  },
  {
    "slug": "flow/1/8",
    "title": "Permissions, each with a reason",
    "zone": "",
    "about": "",
    "m": "SqF01s08"
  },
  {
    "slug": "flow/1/9",
    "title": "The first Today",
    "zone": "",
    "about": "",
    "m": "SqF01s09"
  },
  {
    "slug": "flow/1/10",
    "title": "A quest picked for her",
    "zone": "",
    "about": "",
    "m": "SqF01s10"
  },
  {
    "slug": "flow/1/11",
    "title": "Walk there, stay two minutes",
    "zone": "",
    "about": "",
    "m": "SqF01s11"
  },
  {
    "slug": "flow/1/12",
    "title": "Take the photo",
    "zone": "",
    "about": "",
    "m": "SqF01s12"
  },
  {
    "slug": "flow/1/13",
    "title": "The reward",
    "zone": "",
    "about": "",
    "m": "SqF01s13"
  },
  {
    "slug": "flow/2/1",
    "title": "Event mode at Aurora",
    "zone": "",
    "about": "",
    "m": "SqF02s01"
  },
  {
    "slug": "flow/2/2",
    "title": "The chain and its prize",
    "zone": "",
    "about": "",
    "m": "SqF02s02"
  },
  {
    "slug": "flow/2/3",
    "title": "Find the place in the photo",
    "zone": "",
    "about": "",
    "m": "SqF02s03"
  },
  {
    "slug": "flow/2/4",
    "title": "Tap the post",
    "zone": "",
    "about": "",
    "m": "SqF02s04"
  },
  {
    "slug": "flow/2/5",
    "title": "Be there at 23:00",
    "zone": "",
    "about": "",
    "m": "SqF02s05"
  },
  {
    "slug": "flow/2/6",
    "title": "Film ten seconds",
    "zone": "",
    "about": "",
    "m": "SqF02s06"
  },
  {
    "slug": "flow/2/7",
    "title": "Post it",
    "zone": "",
    "about": "",
    "m": "SqF02s07"
  },
  {
    "slug": "flow/2/8",
    "title": "The reward",
    "zone": "",
    "about": "",
    "m": "SqF02s08"
  },
  {
    "slug": "flow/2/9",
    "title": "The prize ticket",
    "zone": "",
    "about": "",
    "m": "SqF02s09"
  },
  {
    "slug": "flow/2/10",
    "title": "A crew member scans it",
    "zone": "",
    "about": "",
    "m": "SqF02s10"
  },
  {
    "slug": "flow/2/11",
    "title": "Stock goes down by one",
    "zone": "",
    "about": "",
    "m": "SqF02s11"
  },
  {
    "slug": "flow/3/1",
    "title": "Brisa opens its portal",
    "zone": "",
    "about": "",
    "d": "SqF03s01",
    "m": "SqBHomeM"
  },
  {
    "slug": "flow/3/2",
    "title": "Builds a quest from a template",
    "zone": "",
    "about": "",
    "d": "SqF03s02",
    "m": "SqBBuilderM"
  },
  {
    "slug": "flow/3/3",
    "title": "The organizer approves it",
    "zone": "",
    "about": "",
    "d": "SqF03s03",
    "m": "SqCPartnersM"
  },
  {
    "slug": "flow/3/4",
    "title": "It runs, watched live",
    "zone": "",
    "about": "",
    "d": "SqF03s04",
    "m": "SqCLiveM"
  },
  {
    "slug": "flow/3/5",
    "title": "Fans catch the moment",
    "zone": "",
    "about": "",
    "m": "SqF03s05"
  },
  {
    "slug": "flow/3/6",
    "title": "The first fifty claim a can",
    "zone": "",
    "about": "",
    "m": "SqF03s06"
  },
  {
    "slug": "flow/3/7",
    "title": "The ticket",
    "zone": "",
    "about": "",
    "m": "SqF03s07"
  },
  {
    "slug": "flow/3/8",
    "title": "Handed over at the stand",
    "zone": "",
    "about": "",
    "m": "SqF03s08"
  },
  {
    "slug": "flow/3/9",
    "title": "Brisa reads the report",
    "zone": "",
    "about": "",
    "d": "SqF03s09",
    "m": "SqBReportM"
  },
  {
    "slug": "flow/4/1",
    "title": "Sign in to the console",
    "zone": "",
    "about": "",
    "d": "SqF04s01",
    "m": "SqCSignInM"
  },
  {
    "slug": "flow/4/2",
    "title": "Pick or create an event",
    "zone": "",
    "about": "",
    "d": "SqF04s02",
    "m": "SqCEventsM"
  },
  {
    "slug": "flow/4/3",
    "title": "The basics of the event",
    "zone": "",
    "about": "",
    "d": "SqF04s03",
    "m": "SqCCreateM"
  },
  {
    "slug": "flow/4/4",
    "title": "Places and zones",
    "zone": "",
    "about": "",
    "d": "SqF04s04",
    "m": "SqCPlacesM"
  },
  {
    "slug": "flow/4/5",
    "title": "A new quest: its form",
    "zone": "",
    "about": "",
    "d": "SqF04s05",
    "m": "SqQB1M"
  },
  {
    "slug": "flow/4/6",
    "title": "Steps and proofs",
    "zone": "",
    "about": "",
    "d": "SqF04s06",
    "m": "SqQB2M"
  },
  {
    "slug": "flow/4/7",
    "title": "The 22 proofs",
    "zone": "",
    "about": "",
    "d": "SqF04s07",
    "m": "SqQBLibM"
  },
  {
    "slug": "flow/4/8",
    "title": "Rewards and stock",
    "zone": "",
    "about": "",
    "d": "SqF04s08",
    "m": "SqQB3M"
  },
  {
    "slug": "flow/4/9",
    "title": "Rules and fair play",
    "zone": "",
    "about": "",
    "d": "SqF04s09",
    "m": "SqQB4M"
  },
  {
    "slug": "flow/4/10",
    "title": "Review and publish",
    "zone": "",
    "about": "",
    "d": "SqF04s10",
    "m": "SqQB5M"
  },
  {
    "slug": "flow/4/11",
    "title": "The quest is in the list",
    "zone": "",
    "about": "",
    "d": "SqF04s11",
    "m": "SqCQuestsM"
  },
  {
    "slug": "flow/4/12",
    "title": "Live ops",
    "zone": "",
    "about": "",
    "d": "SqF04s12",
    "m": "SqCLiveM"
  },
  {
    "slug": "flow/5/1",
    "title": "The photo is sent",
    "zone": "",
    "about": "",
    "m": "SqF05s01"
  },
  {
    "slug": "flow/5/2",
    "title": "It needs a person",
    "zone": "",
    "about": "",
    "m": "SqF05s02"
  },
  {
    "slug": "flow/5/3",
    "title": "A moderator decides",
    "zone": "",
    "about": "",
    "d": "SqF05s03",
    "m": "SqCModerationM"
  },
  {
    "slug": "flow/5/4",
    "title": "Approved: the reward",
    "zone": "",
    "about": "",
    "m": "SqF05s04"
  },
  {
    "slug": "flow/5/5",
    "title": "Or not: why, and what to do",
    "zone": "",
    "about": "",
    "m": "SqF05s05"
  },
  {
    "slug": "flow/5/6",
    "title": "Other ways to prove it",
    "zone": "",
    "about": "",
    "m": "SqF05s06"
  },
  {
    "slug": "flow/6/1",
    "title": "The flag and the hold",
    "zone": "",
    "about": "",
    "d": "SqF06s01",
    "m": "SqCFraudM"
  },
  {
    "slug": "flow/6/2",
    "title": "What the fan sees",
    "zone": "",
    "about": "",
    "m": "SqF06s02"
  },
  {
    "slug": "flow/6/3",
    "title": "The fan answers",
    "zone": "",
    "about": "",
    "m": "SqF06s03"
  },
  {
    "slug": "flow/6/4",
    "title": "The organizer checks the fan",
    "zone": "",
    "about": "",
    "d": "SqF06s04",
    "m": "SqCFansM"
  },
  {
    "slug": "flow/7/1",
    "title": "Friends and the leaderboard",
    "zone": "",
    "about": "",
    "m": "SqF07s01"
  },
  {
    "slug": "flow/7/2",
    "title": "Send the link",
    "zone": "",
    "about": "",
    "m": "SqF07s02"
  },
  {
    "slug": "flow/7/3",
    "title": "Ioana joined: her profile",
    "zone": "",
    "about": "",
    "m": "SqF07s03"
  },
  {
    "slug": "flow/7/4",
    "title": "A challenge for two",
    "zone": "",
    "about": "",
    "m": "SqF07s04"
  },
  {
    "slug": "flow/7/5",
    "title": "Two phones meet",
    "zone": "",
    "about": "",
    "m": "SqF07s05"
  },
  {
    "slug": "flow/7/6",
    "title": "Both get the reward",
    "zone": "",
    "about": "",
    "m": "SqF07s06"
  },
  {
    "slug": "flow/8/1",
    "title": "Rewards wallet",
    "zone": "",
    "about": "",
    "m": "SqF08s01"
  },
  {
    "slug": "flow/8/2",
    "title": "The shop",
    "zone": "",
    "about": "",
    "m": "SqF08s02"
  },
  {
    "slug": "flow/8/3",
    "title": "One item, the cost made clear",
    "zone": "",
    "about": "",
    "m": "SqF08s03"
  },
  {
    "slug": "flow/8/4",
    "title": "The ticket",
    "zone": "",
    "about": "",
    "m": "SqF08s04"
  },
  {
    "slug": "flow/8/5",
    "title": "Scanned by crew",
    "zone": "",
    "about": "",
    "m": "SqF08s05"
  },
  {
    "slug": "flow/8/6",
    "title": "Handed over",
    "zone": "",
    "about": "",
    "m": "SqF08s06"
  },
  {
    "slug": "flow/8/7",
    "title": "It shows in the history",
    "zone": "",
    "about": "",
    "m": "SqF08s07"
  },
  {
    "slug": "flow/9/1",
    "title": "The artist presses start",
    "zone": "",
    "about": "",
    "m": "SqF09s01"
  },
  {
    "slug": "flow/9/2",
    "title": "Live ops sees it open",
    "zone": "",
    "about": "",
    "d": "SqF09s02",
    "m": "SqCLiveM"
  },
  {
    "slug": "flow/9/3",
    "title": "Fans in the zone get it",
    "zone": "",
    "about": "",
    "m": "SqF09s03"
  },
  {
    "slug": "flow/9/4",
    "title": "The phone hears the song",
    "zone": "",
    "about": "",
    "m": "SqF09s04"
  },
  {
    "slug": "flow/9/5",
    "title": "The reward",
    "zone": "",
    "about": "",
    "m": "SqF09s05"
  },
  {
    "slug": "flow/9/6",
    "title": "The wall updates",
    "zone": "",
    "about": "",
    "d": "SqF09s06",
    "m": "SqWallM"
  },
  {
    "slug": "flow/10/1",
    "title": "Profile",
    "zone": "",
    "about": "",
    "m": "SqF10s01"
  },
  {
    "slug": "flow/10/2",
    "title": "Settings",
    "zone": "",
    "about": "",
    "m": "SqF10s02"
  },
  {
    "slug": "flow/10/3",
    "title": "Privacy and data",
    "zone": "",
    "about": "",
    "m": "SqF10s03"
  },
  {
    "slug": "flow/10/4",
    "title": "What she loses, what else she can do",
    "zone": "",
    "about": "",
    "m": "SqF10s04"
  },
  {
    "slug": "flow/10/5",
    "title": "Confirm it is her",
    "zone": "",
    "about": "",
    "m": "SqF10s05"
  },
  {
    "slug": "flow/10/6",
    "title": "Scheduled, with a way back",
    "zone": "",
    "about": "",
    "m": "SqF10s06"
  },
  {
    "slug": "flow/10/7",
    "title": "Signing in restores it",
    "zone": "",
    "about": "",
    "m": "SqF10s07"
  }
]

/** The address of the screen a view belongs to. */
export const ROUTE_OF: Record<string, string> = {
  "SqSplashM": "",
  "SqSplashD": "",
  "SqWelcomeM": "welcome",
  "SqWelcomeD": "welcome",
  "SqSignUpM": "sign-up",
  "SqSignUpD": "sign-up",
  "SqLogInM": "log-in",
  "SqLogInD": "log-in",
  "SqVerifyM": "verify",
  "SqVerifyD": "verify",
  "SqSetupM": "setup",
  "SqSetupD": "setup",
  "SqTastesM": "tastes",
  "SqTastesD": "tastes",
  "SqConnectM": "connect",
  "SqConnectD": "connect",
  "SqPermsM": "perms",
  "SqPermsD": "perms",
  "SqTodayM": "today",
  "SqTodayD": "today",
  "SqQuestsM": "quests",
  "SqQuestsD": "quests",
  "SqSearchM": "search",
  "SqSearchD": "search",
  "SqMapM": "map",
  "SqMapD": "map",
  "SqEventM": "event",
  "SqEventD": "event",
  "SqScheduleM": "schedule",
  "SqScheduleD": "schedule",
  "SqInboxM": "inbox",
  "SqInboxD": "inbox",
  "SqQuestDailyM": "quest/daily",
  "SqQuestDailyD": "quest/daily",
  "SqQuestWeeklyM": "quest/weekly",
  "SqQuestWeeklyD": "quest/weekly",
  "SqQuestChainM": "quest/chain",
  "SqQuestChainD": "quest/chain",
  "SqQuestCollectionM": "quest/collection",
  "SqQuestCollectionD": "quest/collection",
  "SqSeasonM": "season",
  "SqSeasonD": "season",
  "SqStreakM": "streak",
  "SqStreakD": "streak",
  "SqQuestTeamM": "quest/team",
  "SqQuestTeamD": "quest/team",
  "SqPQrM": "proof/qr",
  "SqPQrD": "proof/qr",
  "SqPCodeM": "proof/code",
  "SqPCodeD": "proof/code",
  "SqPGpsM": "proof/gps",
  "SqPGpsD": "proof/gps",
  "SqPNfcM": "proof/nfc",
  "SqPNfcD": "proof/nfc",
  "SqPCrewM": "proof/crew",
  "SqPCrewD": "proof/crew",
  "SqPTicketM": "proof/ticket",
  "SqPTicketD": "proof/ticket",
  "SqPPhotoM": "proof/photo",
  "SqPPhotoD": "proof/photo",
  "SqPVideoM": "proof/video",
  "SqPVideoD": "proof/video",
  "SqPPostM": "proof/post",
  "SqPPostD": "proof/post",
  "SqPAudioM": "proof/audio",
  "SqPAudioD": "proof/audio",
  "SqPQuizM": "proof/quiz",
  "SqPQuizD": "proof/quiz",
  "SqPClueM": "proof/clue",
  "SqPClueD": "proof/clue",
  "SqPLiveM": "proof/live",
  "SqPLiveD": "proof/live",
  "SqPDropM": "proof/drop",
  "SqPDropD": "proof/drop",
  "SqPAdaptiveM": "proof/adaptive",
  "SqPAdaptiveD": "proof/adaptive",
  "SqPMeetM": "proof/meet",
  "SqPMeetD": "proof/meet",
  "SqPFriendM": "proof/friend",
  "SqPFriendD": "proof/friend",
  "SqPListenM": "proof/listen",
  "SqPListenD": "proof/listen",
  "SqPMoveM": "proof/move",
  "SqPMoveD": "proof/move",
  "SqPPayM": "proof/pay",
  "SqPPayD": "proof/pay",
  "SqSuccessM": "outcome/reward",
  "SqSuccessD": "outcome/reward",
  "SqReviewM": "outcome/review",
  "SqReviewD": "outcome/review",
  "SqFailedM": "outcome/failed",
  "SqFailedD": "outcome/failed",
  "SqWalletM": "wallet",
  "SqWalletD": "wallet",
  "SqPrizeM": "prize",
  "SqPrizeD": "prize",
  "SqShopM": "shop",
  "SqShopD": "shop",
  "SqShopItemM": "shop-item",
  "SqShopItemD": "shop-item",
  "SqLevelsM": "levels",
  "SqLevelsD": "levels",
  "SqBadgesM": "badges",
  "SqBadgesD": "badges",
  "SqHistoryM": "history",
  "SqHistoryD": "history",
  "SqFriendsM": "friends",
  "SqFriendsD": "friends",
  "SqInviteM": "invite",
  "SqInviteD": "invite",
  "SqFriendM": "friend",
  "SqFriendD": "friend",
  "SqRecapM": "recap",
  "SqRecapD": "recap",
  "SqProfileM": "profile",
  "SqProfileD": "profile",
  "SqSettingsM": "settings",
  "SqSettingsD": "settings",
  "SqEditProfileM": "edit-profile",
  "SqEditProfileD": "edit-profile",
  "SqNotifsM": "notifs",
  "SqNotifsD": "notifs",
  "SqAccountsM": "accounts",
  "SqAccountsD": "accounts",
  "SqPrivacyM": "privacy",
  "SqPrivacyD": "privacy",
  "SqHelpM": "help",
  "SqHelpD": "help",
  "SqDelete1M": "delete1",
  "SqDelete1D": "delete1",
  "SqDelete2M": "delete2",
  "SqDelete2D": "delete2",
  "SqDeletedM": "deleted",
  "SqDeletedD": "deleted",
  "SqLogoutM": "logout",
  "SqLogoutD": "logout",
  "SqLoadingM": "loading",
  "SqLoadingD": "loading",
  "SqEmptyM": "empty",
  "SqEmptyD": "empty",
  "SqOfflineM": "offline",
  "SqOfflineD": "offline",
  "SqNotFoundM": "not-found",
  "SqNotFoundD": "not-found",
  "SqErrorM": "error",
  "SqErrorD": "error",
  "SqNoPermM": "no-perm",
  "SqNoPermD": "no-perm",
  "SqUpdateM": "update",
  "SqUpdateD": "update",
  "SqExpiredM": "expired",
  "SqExpiredD": "expired",
  "SqBlockedM": "blocked",
  "SqBlockedD": "blocked",
  "SqMaintenanceM": "maintenance",
  "SqMaintenanceD": "maintenance",
  "SqFeedbackM": "feedback",
  "SqFeedbackD": "feedback",
  "SqKSignInM": "crew/sign-in",
  "SqKSignInD": "crew/sign-in",
  "SqKScanM": "crew/scan",
  "SqKScanD": "crew/scan",
  "SqKValidM": "crew/valid",
  "SqKValidD": "crew/valid",
  "SqKInvalidM": "crew/invalid",
  "SqKInvalidD": "crew/invalid",
  "SqStationM": "crew/stand",
  "SqStationD": "crew/stand",
  "SqWallM": "wall",
  "SqWallD": "wall",
  "SqCSignInM": "console/sign-in",
  "SqCSignInD": "console/sign-in",
  "SqCEventsM": "console/events",
  "SqCEventsD": "console/events",
  "SqCCreateM": "console/create",
  "SqCCreateD": "console/create",
  "SqCOverviewM": "console/overview",
  "SqCOverviewD": "console/overview",
  "SqCLiveM": "console/live",
  "SqCLiveD": "console/live",
  "SqCQuestsM": "console/quests",
  "SqCQuestsD": "console/quests",
  "SqCSeasonM": "console/season",
  "SqCSeasonD": "console/season",
  "SqCPlacesM": "console/places",
  "SqCPlacesD": "console/places",
  "SqCInventoryM": "console/inventory",
  "SqCInventoryD": "console/inventory",
  "SqCPartnersM": "console/partners",
  "SqCPartnersD": "console/partners",
  "SqCModerationM": "console/moderation",
  "SqCModerationD": "console/moderation",
  "SqCFraudM": "console/fraud",
  "SqCFraudD": "console/fraud",
  "SqCAnalyticsM": "console/analytics",
  "SqCAnalyticsD": "console/analytics",
  "SqCFansM": "console/fans",
  "SqCFansD": "console/fans",
  "SqCPushM": "console/push",
  "SqCPushD": "console/push",
  "SqCTeamM": "console/team",
  "SqCTeamD": "console/team",
  "SqCIntegrationsM": "console/integrations",
  "SqCIntegrationsD": "console/integrations",
  "SqQB1M": "console/builder/1",
  "SqQB1D": "console/builder/1",
  "SqQB2M": "console/builder/2",
  "SqQB2D": "console/builder/2",
  "SqQBLibM": "console/builder/proofs",
  "SqQBLibD": "console/builder/proofs",
  "SqQB3M": "console/builder/3",
  "SqQB3D": "console/builder/3",
  "SqQB4M": "console/builder/4",
  "SqQB4D": "console/builder/4",
  "SqQB5M": "console/builder/5",
  "SqQB5D": "console/builder/5",
  "SqBHomeM": "brand/home",
  "SqBHomeD": "brand/home",
  "SqBBuilderM": "brand/builder",
  "SqBBuilderD": "brand/builder",
  "SqBReportM": "brand/report",
  "SqBReportD": "brand/report",
  "SqAHomeM": "artist",
  "SqAHomeD": "artist",
  "SqF01s01": "flow/1/1",
  "SqF01s02": "flow/1/2",
  "SqF01s03": "flow/1/3",
  "SqF01s04": "flow/1/4",
  "SqF01s05": "flow/1/5",
  "SqF01s06": "flow/1/6",
  "SqF01s07": "flow/1/7",
  "SqF01s08": "flow/1/8",
  "SqF01s09": "flow/1/9",
  "SqF01s10": "flow/1/10",
  "SqF01s11": "flow/1/11",
  "SqF01s12": "flow/1/12",
  "SqF01s13": "flow/1/13",
  "SqF02s01": "flow/2/1",
  "SqF02s02": "flow/2/2",
  "SqF02s03": "flow/2/3",
  "SqF02s04": "flow/2/4",
  "SqF02s05": "flow/2/5",
  "SqF02s06": "flow/2/6",
  "SqF02s07": "flow/2/7",
  "SqF02s08": "flow/2/8",
  "SqF02s09": "flow/2/9",
  "SqF02s10": "flow/2/10",
  "SqF02s11": "flow/2/11",
  "SqF03s01": "flow/3/1",
  "SqF03s02": "flow/3/2",
  "SqF03s03": "flow/3/3",
  "SqF03s04": "flow/3/4",
  "SqF03s05": "flow/3/5",
  "SqF03s06": "flow/3/6",
  "SqF03s07": "flow/3/7",
  "SqF03s08": "flow/3/8",
  "SqF03s09": "flow/3/9",
  "SqF04s01": "flow/4/1",
  "SqF04s02": "flow/4/2",
  "SqF04s03": "flow/4/3",
  "SqF04s04": "flow/4/4",
  "SqF04s05": "flow/4/5",
  "SqF04s06": "flow/4/6",
  "SqF04s07": "flow/4/7",
  "SqF04s08": "flow/4/8",
  "SqF04s09": "flow/4/9",
  "SqF04s10": "flow/4/10",
  "SqF04s11": "flow/4/11",
  "SqF04s12": "flow/4/12",
  "SqF05s01": "flow/5/1",
  "SqF05s02": "flow/5/2",
  "SqF05s03": "flow/5/3",
  "SqF05s04": "flow/5/4",
  "SqF05s05": "flow/5/5",
  "SqF05s06": "flow/5/6",
  "SqF06s01": "flow/6/1",
  "SqF06s02": "flow/6/2",
  "SqF06s03": "flow/6/3",
  "SqF06s04": "flow/6/4",
  "SqF07s01": "flow/7/1",
  "SqF07s02": "flow/7/2",
  "SqF07s03": "flow/7/3",
  "SqF07s04": "flow/7/4",
  "SqF07s05": "flow/7/5",
  "SqF07s06": "flow/7/6",
  "SqF08s01": "flow/8/1",
  "SqF08s02": "flow/8/2",
  "SqF08s03": "flow/8/3",
  "SqF08s04": "flow/8/4",
  "SqF08s05": "flow/8/5",
  "SqF08s06": "flow/8/6",
  "SqF08s07": "flow/8/7",
  "SqF09s01": "flow/9/1",
  "SqF09s02": "flow/9/2",
  "SqF09s03": "flow/9/3",
  "SqF09s04": "flow/9/4",
  "SqF09s05": "flow/9/5",
  "SqF09s06": "flow/9/6",
  "SqF10s01": "flow/10/1",
  "SqF10s02": "flow/10/2",
  "SqF10s03": "flow/10/3",
  "SqF10s04": "flow/10/4",
  "SqF10s05": "flow/10/5",
  "SqF10s06": "flow/10/6",
  "SqF10s07": "flow/10/7"
}

export const ZONES: string[] = [
  "01 Access and onboarding",
  "02 Home and discovery",
  "03 Quest forms",
  "04 Proofs: 22 ways to prove a quest",
  "05 Rewards",
  "06 Friends",
  "07 Account",
  "08 System states",
  "09 On-site crew",
  "10 Organizer console",
  "11 Quest builder",
  "12 Brand portal and artist panel"
]

export const FLOWS: Flow[] = [
  {
    "n": 1,
    "title": "First run: from the welcome screen to the first reward",
    "about": "Fan, on a phone. Sign-up, tastes, permissions asked with a reason, then a quest picked for her and three proofs in a row: adaptive pick, zone, photo.",
    "steps": [
      {
        "step": 1,
        "title": "The app opens",
        "role": "fan",
        "slug": "flow/1/1"
      },
      {
        "step": 2,
        "title": "Three promises, one button",
        "role": "fan",
        "slug": "flow/1/2"
      },
      {
        "step": 3,
        "title": "Email, phone or passkey",
        "role": "fan",
        "slug": "flow/1/3"
      },
      {
        "step": 4,
        "title": "A six digit code",
        "role": "fan",
        "slug": "flow/1/4"
      },
      {
        "step": 5,
        "title": "A first name and a colour",
        "role": "fan",
        "slug": "flow/1/5"
      },
      {
        "step": 6,
        "title": "What she likes",
        "role": "fan",
        "slug": "flow/1/6"
      },
      {
        "step": 7,
        "title": "Accounts that unlock quests",
        "role": "fan",
        "slug": "flow/1/7"
      },
      {
        "step": 8,
        "title": "Permissions, each with a reason",
        "role": "fan",
        "slug": "flow/1/8"
      },
      {
        "step": 9,
        "title": "The first Today",
        "role": "fan",
        "slug": "flow/1/9"
      },
      {
        "step": 10,
        "title": "A quest picked for her",
        "role": "fan",
        "slug": "flow/1/10"
      },
      {
        "step": 11,
        "title": "Walk there, stay two minutes",
        "role": "fan",
        "slug": "flow/1/11"
      },
      {
        "step": 12,
        "title": "Take the photo",
        "role": "fan",
        "slug": "flow/1/12"
      },
      {
        "step": 13,
        "title": "The reward",
        "role": "fan",
        "slug": "flow/1/13"
      }
    ]
  },
  {
    "n": 2,
    "title": "A chain quest at the festival, down to the prize in hand",
    "about": "Fan and crew. Five proofs in order (photo clue, tap, live moment, video, post), a limited prize, and the scan that hands it over.",
    "steps": [
      {
        "step": 1,
        "title": "Event mode at Aurora",
        "role": "fan",
        "slug": "flow/2/1"
      },
      {
        "step": 2,
        "title": "The chain and its prize",
        "role": "fan",
        "slug": "flow/2/2"
      },
      {
        "step": 3,
        "title": "Find the place in the photo",
        "role": "fan",
        "slug": "flow/2/3"
      },
      {
        "step": 4,
        "title": "Tap the post",
        "role": "fan",
        "slug": "flow/2/4"
      },
      {
        "step": 5,
        "title": "Be there at 23:00",
        "role": "fan",
        "slug": "flow/2/5"
      },
      {
        "step": 6,
        "title": "Film ten seconds",
        "role": "fan",
        "slug": "flow/2/6"
      },
      {
        "step": 7,
        "title": "Post it",
        "role": "fan",
        "slug": "flow/2/7"
      },
      {
        "step": 8,
        "title": "The reward",
        "role": "fan",
        "slug": "flow/2/8"
      },
      {
        "step": 9,
        "title": "The prize ticket",
        "role": "fan",
        "slug": "flow/2/9"
      },
      {
        "step": 10,
        "title": "A crew member scans it",
        "role": "crew",
        "slug": "flow/2/10"
      },
      {
        "step": 11,
        "title": "Stock goes down by one",
        "role": "crew",
        "slug": "flow/2/11"
      }
    ]
  },
  {
    "n": 3,
    "title": "A partner quest, from the brand to the fan and back as a report",
    "about": "Brand, organizer, fan and crew. The brand builds from a template, the organizer approves, fans play, crew hand out the stock, the brand reads totals.",
    "steps": [
      {
        "step": 1,
        "title": "Brisa opens its portal",
        "role": "brand",
        "slug": "flow/3/1"
      },
      {
        "step": 2,
        "title": "Builds a quest from a template",
        "role": "brand",
        "slug": "flow/3/2"
      },
      {
        "step": 3,
        "title": "The organizer approves it",
        "role": "organizer",
        "slug": "flow/3/3"
      },
      {
        "step": 4,
        "title": "It runs, watched live",
        "role": "organizer",
        "slug": "flow/3/4"
      },
      {
        "step": 5,
        "title": "Fans catch the moment",
        "role": "fan",
        "slug": "flow/3/5"
      },
      {
        "step": 6,
        "title": "The first fifty claim a can",
        "role": "fan",
        "slug": "flow/3/6"
      },
      {
        "step": 7,
        "title": "The ticket",
        "role": "fan",
        "slug": "flow/3/7"
      },
      {
        "step": 8,
        "title": "Handed over at the stand",
        "role": "crew",
        "slug": "flow/3/8"
      },
      {
        "step": 9,
        "title": "Brisa reads the report",
        "role": "brand",
        "slug": "flow/3/9"
      }
    ]
  },
  {
    "n": 4,
    "title": "An organizer sets up an event, builds a quest and goes live",
    "about": "Organizer, on a desktop. From sign-in to an event with places, then the quest builder step by step, the proof library, and live ops.",
    "steps": [
      {
        "step": 1,
        "title": "Sign in to the console",
        "role": "organizer",
        "slug": "flow/4/1"
      },
      {
        "step": 2,
        "title": "Pick or create an event",
        "role": "organizer",
        "slug": "flow/4/2"
      },
      {
        "step": 3,
        "title": "The basics of the event",
        "role": "organizer",
        "slug": "flow/4/3"
      },
      {
        "step": 4,
        "title": "Places and zones",
        "role": "organizer",
        "slug": "flow/4/4"
      },
      {
        "step": 5,
        "title": "A new quest: its form",
        "role": "organizer",
        "slug": "flow/4/5"
      },
      {
        "step": 6,
        "title": "Steps and proofs",
        "role": "organizer",
        "slug": "flow/4/6"
      },
      {
        "step": 7,
        "title": "The 22 proofs",
        "role": "organizer",
        "slug": "flow/4/7"
      },
      {
        "step": 8,
        "title": "Rewards and stock",
        "role": "organizer",
        "slug": "flow/4/8"
      },
      {
        "step": 9,
        "title": "Rules and fair play",
        "role": "organizer",
        "slug": "flow/4/9"
      },
      {
        "step": 10,
        "title": "Review and publish",
        "role": "organizer",
        "slug": "flow/4/10"
      },
      {
        "step": 11,
        "title": "The quest is in the list",
        "role": "organizer",
        "slug": "flow/4/11"
      },
      {
        "step": 12,
        "title": "Live ops",
        "role": "organizer",
        "slug": "flow/4/12"
      }
    ]
  },
  {
    "n": 5,
    "title": "When a proof needs a second look",
    "about": "Fan and moderator. A photo under the pass score goes to a person. Both outcomes are shown, each telling the fan what happens next.",
    "steps": [
      {
        "step": 1,
        "title": "The photo is sent",
        "role": "fan",
        "slug": "flow/5/1"
      },
      {
        "step": 2,
        "title": "It needs a person",
        "role": "fan",
        "slug": "flow/5/2"
      },
      {
        "step": 3,
        "title": "A moderator decides",
        "role": "organizer",
        "slug": "flow/5/3"
      },
      {
        "step": 4,
        "title": "Approved: the reward",
        "role": "fan",
        "slug": "flow/5/4"
      },
      {
        "step": 5,
        "title": "Or not: why, and what to do",
        "role": "fan",
        "slug": "flow/5/5"
      },
      {
        "step": 6,
        "title": "Other ways to prove it",
        "role": "fan",
        "slug": "flow/5/6"
      }
    ]
  },
  {
    "n": 6,
    "title": "Fair play: an account goes on hold",
    "about": "Organizer and fan. Anti-cheat flags impossible travel, the account is paused with a reason, the fan can answer, a person decides.",
    "steps": [
      {
        "step": 1,
        "title": "The flag and the hold",
        "role": "organizer",
        "slug": "flow/6/1"
      },
      {
        "step": 2,
        "title": "What the fan sees",
        "role": "fan",
        "slug": "flow/6/2"
      },
      {
        "step": 3,
        "title": "The fan answers",
        "role": "fan",
        "slug": "flow/6/3"
      },
      {
        "step": 4,
        "title": "The organizer checks the fan",
        "role": "organizer",
        "slug": "flow/6/4"
      }
    ]
  },
  {
    "n": 7,
    "title": "Bring a friend",
    "about": "Fan. An invite link, a friend who joins, a challenge both must finish, two phones that scan each other, and a reward on both sides.",
    "steps": [
      {
        "step": 1,
        "title": "Friends and the leaderboard",
        "role": "fan",
        "slug": "flow/7/1"
      },
      {
        "step": 2,
        "title": "Send the link",
        "role": "fan",
        "slug": "flow/7/2"
      },
      {
        "step": 3,
        "title": "Ioana joined: her profile",
        "role": "fan",
        "slug": "flow/7/3"
      },
      {
        "step": 4,
        "title": "A challenge for two",
        "role": "fan",
        "slug": "flow/7/4"
      },
      {
        "step": 5,
        "title": "Two phones meet",
        "role": "fan",
        "slug": "flow/7/5"
      },
      {
        "step": 6,
        "title": "Both get the reward",
        "role": "fan",
        "slug": "flow/7/6"
      }
    ]
  },
  {
    "n": 8,
    "title": "Spend points and pick up the prize",
    "about": "Fan and crew. Points from quests turn into something to hold: the shop, a ticket, a scan at the stand, a line in the history.",
    "steps": [
      {
        "step": 1,
        "title": "Rewards wallet",
        "role": "fan",
        "slug": "flow/8/1"
      },
      {
        "step": 2,
        "title": "The shop",
        "role": "fan",
        "slug": "flow/8/2"
      },
      {
        "step": 3,
        "title": "One item, the cost made clear",
        "role": "fan",
        "slug": "flow/8/3"
      },
      {
        "step": 4,
        "title": "The ticket",
        "role": "fan",
        "slug": "flow/8/4"
      },
      {
        "step": 5,
        "title": "Scanned by crew",
        "role": "crew",
        "slug": "flow/8/5"
      },
      {
        "step": 6,
        "title": "Handed over",
        "role": "crew",
        "slug": "flow/8/6"
      },
      {
        "step": 7,
        "title": "It shows in the history",
        "role": "fan",
        "slug": "flow/8/7"
      }
    ]
  },
  {
    "n": 9,
    "title": "A live moment, from the stage to the crowd to the big screen",
    "about": "Artist, organizer, fan and the live wall. Real time end to end: one press on stage, a 90 second window, numbers moving on the wall.",
    "steps": [
      {
        "step": 1,
        "title": "The artist presses start",
        "role": "artist",
        "slug": "flow/9/1"
      },
      {
        "step": 2,
        "title": "Live ops sees it open",
        "role": "organizer",
        "slug": "flow/9/2"
      },
      {
        "step": 3,
        "title": "Fans in the zone get it",
        "role": "fan",
        "slug": "flow/9/3"
      },
      {
        "step": 4,
        "title": "The phone hears the song",
        "role": "fan",
        "slug": "flow/9/4"
      },
      {
        "step": 5,
        "title": "The reward",
        "role": "fan",
        "slug": "flow/9/5"
      },
      {
        "step": 6,
        "title": "The wall updates",
        "role": "big screen",
        "slug": "flow/9/6"
      }
    ]
  },
  {
    "n": 10,
    "title": "Leaving: from settings to a deleted account",
    "about": "Fan. Softer options first, a clear list of what is lost, a typed confirmation, 30 days to change her mind.",
    "steps": [
      {
        "step": 1,
        "title": "Profile",
        "role": "fan",
        "slug": "flow/10/1"
      },
      {
        "step": 2,
        "title": "Settings",
        "role": "fan",
        "slug": "flow/10/2"
      },
      {
        "step": 3,
        "title": "Privacy and data",
        "role": "fan",
        "slug": "flow/10/3"
      },
      {
        "step": 4,
        "title": "What she loses, what else she can do",
        "role": "fan",
        "slug": "flow/10/4"
      },
      {
        "step": 5,
        "title": "Confirm it is her",
        "role": "fan",
        "slug": "flow/10/5"
      },
      {
        "step": 6,
        "title": "Scheduled, with a way back",
        "role": "fan",
        "slug": "flow/10/6"
      },
      {
        "step": 7,
        "title": "Signing in restores it",
        "role": "fan",
        "slug": "flow/10/7"
      }
    ]
  }
]
