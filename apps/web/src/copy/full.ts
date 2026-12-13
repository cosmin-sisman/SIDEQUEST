// What the stage of the Full app screens says by itself: the bar over a step of a flow and the
// list of every screen. The screens' own words come from the design (src/full/views).
export const full = {
  titleSuffix: 'SIDEQUEST',
  /** The name of the field behind the boxes of a code. */
  code: 'Code',
  copied: 'Link copied',
  /** What a button shows once pressed, for the buttons with one clear outcome. Nothing leaves the browser. */
  done: {
    Allow: 'Allowed',
    Connect: 'Connected',
    Disconnect: 'Disconnected',
    Add: 'Added',
    Unlock: 'Unlocked',
    Remind: 'Reminded',
    Nudge: 'Nudged',
    Save: 'Saved',
    Approve: 'Approved',
    Reject: 'Rejected',
    'Send invite': 'Invite sent',
    'Lift the hold': 'Hold lifted',
    'Add to stock': 'Stock added',
    'Add stock': 'Stock added',
    'Add to wallet': 'Added to wallet',
    'Send a message': 'Message sent',
    'Sync now': 'Synced',
    'Approve and schedule': 'Approved and scheduled',
    'Ask for changes': 'Changes asked for',
    'Start the moment': 'The moment is live',
    'Start it now': 'Started',
    'Pause the drop': 'Drop paused',
    'Ask for a restock': 'Restock asked for',
    'Send the link to my phone': 'Link sent to your phone',
  },
  /** A button whose action the demo does not carry out says so. */
  simulated: (action: string) => `${action}: simulated in this demo`,
  flowBar: {
    flow: (n: number) => `Flow ${n}`,
    step: (step: number, of: number) => `Step ${step} of ${of}`,
    back: 'Back',
    next: 'Next',
    done: 'All flows',
  },
  all: {
    title: 'Every screen',
    lead: 'The whole app: 112 screens in 12 zones, each for a phone and for a desktop, and 10 flows that go end to end.',
    open: 'Open the app',
    flows: 'Flows, end to end',
    start: 'Start',
    steps: (count: number) => `${count} steps`,
    zones: 'Screens by zone',
  },
}
