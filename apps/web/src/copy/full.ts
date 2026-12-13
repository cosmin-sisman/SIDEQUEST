// What the stage of the Full app screens says by itself: the bar over a step of a flow and the
// list of every screen. The screens' own words come from the design (src/full/views).
export const full = {
  titleSuffix: 'SIDEQUEST',
  /** The name of the field behind the boxes of a code. */
  code: 'Code',
  copied: 'Link copied',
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
