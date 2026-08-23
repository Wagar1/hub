export type BadgeGroupId = 'getting_started' | 'contribution' | 'discussion' | 'recognition' | 'community_building'

export const BADGE_GROUP_LABELS: Record<BadgeGroupId, string> = {
  getting_started: 'Başlanğıc',
  contribution: 'Töhfə',
  discussion: 'Müzakirə',
  recognition: 'Tanınma',
  community_building: 'İcma Qurucusu',
}

export type BadgeDef = {
  id: string
  group: BadgeGroupId
  label: string
  description: string
}

export const BADGES: BadgeDef[] = [
  { id: 'ilk-addim', group: 'getting_started', label: 'İlk Addım', description: 'Sistemə qoşuldunuz' },
  { id: 'ilk-ideya', group: 'getting_started', label: 'İlk İdeya', description: 'İlk ideyanızı paylaşdınız' },
  { id: 'ilk-sherh', group: 'getting_started', label: 'İlk Şərh', description: 'İlk şərhinizi yazdınız' },
  {
    id: 'kateqoriyaya-qosulma',
    group: 'getting_started',
    label: 'Kateqoriyaya Qoşulma',
    description: 'İlk kateqoriyaya qoşuldunuz',
  },

  { id: 'idea-muellifi', group: 'contribution', label: 'İdeya Müəllifi', description: '5 ideya paylaşdınız' },
  { id: 'fikir-menbeyi', group: 'contribution', label: 'Fikir Mənbəyi', description: '15 ideya paylaşdınız' },
  { id: 'innovator', group: 'contribution', label: 'İnnovator', description: '30 ideya paylaşdınız' },

  { id: 'sohbetcil', group: 'discussion', label: 'Söhbətcil', description: '10 şərh yazdınız' },
  { id: 'muzakire-ustasi', group: 'discussion', label: 'Müzakirə Ustası', description: '30 şərh yazdınız' },

  { id: 'beyenilen', group: 'recognition', label: 'Bəyənilən', description: 'İdeyalarınız 20 səs topladı' },
  { id: 'etibarli-ses', group: 'recognition', label: 'Etibarlı Səs', description: 'İdeyalarınız 50 səs topladı' },
  { id: 'liderlik', group: 'recognition', label: 'Liderlik', description: 'İdeyalarınız 100 səs topladı' },

  {
    id: 'kateqoriya-yaradicisi',
    group: 'community_building',
    label: 'Kateqoriya Yaradıcısı',
    description: 'Yeni kateqoriya yaratdınız',
  },
  {
    id: 'aktiv-uzv',
    group: 'community_building',
    label: 'Aktiv Üzv',
    description: '3 və ya daha çox kateqoriyaya qoşuldunuz',
  },
]

// Progressive badges report progress toward this threshold when locked.
const THRESHOLDS: Record<string, number> = {
  'idea-muellifi': 5,
  'fikir-menbeyi': 15,
  innovator: 30,
  sohbetcil: 10,
  'muzakire-ustasi': 30,
  beyenilen: 20,
  'etibarli-ses': 50,
  liderlik: 100,
  'aktiv-uzv': 3,
}

export type BadgeInput = {
  ideaCount: number
  commentCount: number
  votesReceived: number
  subscribedCount: number
  createdCategory: boolean
}

export type BadgeStatus = BadgeDef & {
  unlocked: boolean
  progress?: { current: number; target: number }
}

function isUnlocked(badge: BadgeDef, input: BadgeInput): boolean {
  switch (badge.id) {
    case 'ilk-addim':
      return true
    case 'ilk-ideya':
      return input.ideaCount >= 1
    case 'ilk-sherh':
      return input.commentCount >= 1
    case 'kateqoriyaya-qosulma':
      return input.subscribedCount >= 1
    case 'idea-muellifi':
    case 'fikir-menbeyi':
    case 'innovator':
      return input.ideaCount >= THRESHOLDS[badge.id]!
    case 'sohbetcil':
    case 'muzakire-ustasi':
      return input.commentCount >= THRESHOLDS[badge.id]!
    case 'beyenilen':
    case 'etibarli-ses':
    case 'liderlik':
      return input.votesReceived >= THRESHOLDS[badge.id]!
    case 'kateqoriya-yaradicisi':
      return input.createdCategory
    case 'aktiv-uzv':
      return input.subscribedCount >= THRESHOLDS[badge.id]!
    default:
      return false
  }
}

function currentFor(badge: BadgeDef, input: BadgeInput): number {
  if (badge.group === 'contribution') return input.ideaCount
  if (badge.group === 'discussion') return input.commentCount
  if (badge.group === 'recognition') return input.votesReceived
  if (badge.id === 'aktiv-uzv') return input.subscribedCount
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
  const order: BadgeGroupId[] = [
    'getting_started',
    'contribution',
    'discussion',
    'recognition',
    'community_building',
  ]
  return order.map((group) => ({ group, badges: statuses.filter((b) => b.group === group) }))
}
