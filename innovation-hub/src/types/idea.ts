import type { Category } from './category'

export type IdeaStatus =
  | 'proposed'
  | 'under_review'
  | 'in_progress'
  | 'rejected'
  | 'implemented'

export type Idea = {
  id: string
  title: string
  description: string
  author: string
  createdAt: string
  tags: string[]
  category: Category
  status: IdeaStatus
  votes: number
  commentCount: number
}

export type Comment = {
  id: string
  ideaId: string
  parentId: string | null
  author: string
  body: string
  createdAt: string
  votes: number
}

export const STATUS_LABELS: Record<IdeaStatus, string> = {
  proposed: 'Təklif olunub',
  under_review: 'Baxılır',
  in_progress: 'İcra olunur',
  rejected: 'Rədd edilib',
  implemented: 'Tətbiq edilib',
}

export const STATUS_COLORS: Record<IdeaStatus, string> = {
  proposed: 'default',
  under_review: 'gold',
  in_progress: 'blue',
  rejected: 'red',
  implemented: 'green',
}

export type SortMode = 'new' | 'top' | 'discussed'
