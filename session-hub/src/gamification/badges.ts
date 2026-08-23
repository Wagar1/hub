export type BadgeGroupId = 'getting_started' | 'contribution' | 'recognition'

export const BADGE_GROUP_LABELS: Record<BadgeGroupId, string> = {
  getting_started: 'Getting Started',
  contribution: 'Contribution',
  recognition: 'Recognition',
}

export type BadgeDef = {
  id: string
  group: BadgeGroupId
  label: string
  description: string
}

export const BADGES: BadgeDef[] = [
  { id: 'first_session', group: 'getting_started', label: 'First Session', description: 'Presented your first session' },
  {
    id: 'first_registration',
    group: 'getting_started',
    label: 'Registered',
    description: 'Subscribed as a participant for the first time',
  },

  { id: 'regular_presenter', group: 'contribution', label: 'Regular Presenter', description: 'Presented 3 sessions' },
  {
    id: 'show_and_tell_veteran',
    group: 'contribution',
    label: 'Show & Tell Veteran',
    description: 'Presented 5 sessions',
  },

  {
    id: 'early_bird',
    group: 'recognition',
    label: 'Early Bird',
    description: 'Subscribed to present at least 14 days before the session',
  },
]

const THRESHOLDS: Record<string, number> = {
  regular_presenter: 3,
  show_and_tell_veteran: 5,
}

export type BadgeInput = {
  sessionCount: number
  hasEarlyRegistration: boolean
}

export type BadgeStatus = BadgeDef & {
  unlocked: boolean
  progress?: { current: number; target: number }
}

function isUnlocked(badge: BadgeDef, input: BadgeInput): boolean {
  switch (badge.id) {
    case 'first_session':
    case 'first_registration':
      return input.sessionCount >= 1
    case 'regular_presenter':
    case 'show_and_tell_veteran':
      return input.sessionCount >= THRESHOLDS[badge.id]!
    case 'early_bird':
      return input.hasEarlyRegistration
    default:
      return false
  }
}

function currentFor(badge: BadgeDef, input: BadgeInput): number {
  if (badge.group === 'contribution') return input.sessionCount
  return 0
}

export function computeBadges(input: BadgeInput): BadgeStatus[] {
  return BADGES.map((badge) => {
    const unlocked = isUnlocked(badge, input)
    const threshold = THRESHOLDS[badge.id]
    return {
      ...badge,
      unlocked,
      progress: !unlocked && threshold ? { current: currentFor(badge, input), target: threshold } : undefined,
    }
  })
}

export function groupBadges(statuses: BadgeStatus[]): { group: BadgeGroupId; badges: BadgeStatus[] }[] {
  const order: BadgeGroupId[] = ['getting_started', 'contribution', 'recognition']
  return order.map((group) => ({ group, badges: statuses.filter((b) => b.group === group) }))
}
