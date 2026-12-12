// English copy of /admin, the staff hub: every staff screen by role, and the link to it from Join.

export const adminCopy = {
  /** The small link at the bottom of Join. */
  joinLink: 'Staff',
  title: 'Staff screens',
  lead: 'Every screen behind the fan app, by role. Each screen asks for its key once per tab.',
  key: {
    label: (key: string) => `Demo key: ${key}`,
    none: 'No key',
    /** Against the API the keys are the server's, not the demo ones. */
    live: 'Key from the organizer',
  },
  roles: {
    organizer: { title: 'Organizer', key: 'any text, e.g. demo' },
    stand: { title: 'Stand', key: null },
    brand: { title: 'Brand', key: 'pulse' },
    artist: { title: 'Artist', key: 'ostra' },
    bigScreen: { title: 'Big screen', key: null },
  },
  screens: {
    control: { name: 'Control room', does: 'Start here: the fans\' road before, live and after, and the button that lights up every phone.' },
    demo: { name: 'Demo stage', does: 'Two fans, the control room and the big screen side by side, act by act.' },
    console: { name: 'Console', does: 'The festival clock, live zone density and the schedule.' },
    campaigns: { name: 'Places and notifications', does: 'Ask for people at a stand, send notification waves and follow who arrived.' },
    overview: { name: 'Overview', does: 'The night in numbers: fans, check-ins, rewards and fraud flags.' },
    zones: { name: 'Zones', does: 'The schematic map with walking times and live density.' },
    fraud: { name: 'Fraud', does: "Flagged check-ins waiting for a person's decision." },
    moderation: { name: 'Moderation', does: 'Fans\' UGC photos and clips: approve for points, or reject with a reason.' },
    questEditor: { name: 'Quest editor', does: 'Every quest, a new one, and edits that reach the fans at once.' },
    simulator: { name: 'Simulator', does: 'Crowd flow without and with notifications, in under a second.' },
    fanRecap: { name: 'Fan recap', does: "The festival's story from fans' moments, shared with consent." },
    station: { name: 'Pulse stand tablet', does: 'The check-in QR that changes every few seconds, and the last check-ins.' },
    brand: { name: 'Pulse Drinks', does: "The brand's own numbers: check-ins, crowding and rewards, with a summary." },
    artist: { name: 'Ostra', does: 'New fans and the discovery funnel for the set.' },
    screen: { name: 'Big screen', does: 'The join QR for the crowd, with the demo reset below it.' },
  },
}
