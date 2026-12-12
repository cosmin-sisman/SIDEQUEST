// The station tablet at a brand's stand (scenario C3–C7). English; a later pass may translate.

export const station = {
  gate: {
    title: 'Station access',
    body: 'Enter this station’s key to show its check-in code.',
    label: 'Station key',
    submit: 'Open the station',
    refused: 'This key does not open this station.',
  },

  scanPrompt: 'Scan with your phone camera',
  codePrompt: 'Camera not working? Type this code in Quests',
  newCodeIn: (seconds: number) => `New code in ${seconds}s`,
  mockLink: 'Mock mode: copy this check-in link into the fan’s tab (a new tab has no fan)',
  noQuest: 'No quest is open at this station right now.',
  loading: 'Starting the station…',
  offline: 'The station is not responding… Retrying automatically.',
  notFound: 'This station does not exist.',

  recentTitle: 'Last check-ins',
  recentEmpty: 'No check-ins yet. The first scan shows up here.',
  recentPoints: (points: number) => `+${points}`,

  redeemTitle: 'Staff · validate a reward',
  redeemLabel: 'Reward code',
  redeemPlaceholder: '6 characters',
  redeemButton: 'Validate',
  redeemBusy: 'Checking…',
  redeemOk: (reward: string, nickname: string | null) =>
    nickname ? `${reward} for ${nickname}. Hand it over.` : `${reward}. Hand it over.`,
  redeemStock: (left: number) => `Stock left: ${left}`,
  redeemErrors: {
    code_used: (reward: string | undefined) =>
      reward ? `The code was already used (${reward}).` : 'The code was already used.',
    not_found: 'No reward has this code. Check the 6 characters.',
    fallback: 'Could not validate the code. Try again.',
  },
} as const
