// English copy of the copilot "Tell us what you want" on Now (F16, §11.1).
import type { CopilotIntent } from '@sidequest/contracts'

/** A ready-made ask: its intent, or the artist whose next set it plans around. */
export type CopilotChip = { label: string; intent: Partial<CopilotIntent>; beforeArtist?: string }

export const copilot = {
  title: 'Tell us what you want',
  lead: 'Say it in your words. The planner still does the maths.',
  placeholder: 'I have 40 minutes, want food and Nova Kairo',
  label: 'What do you want right now?',
  submit: 'Plan it',
  thinking: 'Reading…',
  failed: 'Could not read that. Try a chip, or other words.',
  understood: (line: string) => `Understood: ${line}`,
  nothing: 'We did not catch a time, a wish or an artist. Try a chip.',
  clear: 'Clear what the copilot understood',
  chips: [
    { label: 'Food nearby', intent: { wants: ['food'], maxWalkMin: 5 } },
    { label: 'Before Nova Kairo', intent: {}, beforeArtist: 'Nova Kairo' },
    { label: 'Quiet zone', intent: { wants: ['quiet'] } },
    { label: 'Max 5 min walk', intent: { maxWalkMin: 5 } },
  ] satisfies CopilotChip[],
} as const
