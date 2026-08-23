import type { Idea, SortMode } from '../types/idea'

export function sortIdeas(ideas: Idea[], mode: SortMode): Idea[] {
  const copy = [...ideas]
  switch (mode) {
    case 'top':
      return copy.sort((a, b) => b.votes - a.votes)
    case 'discussed':
      return copy.sort((a, b) => b.commentCount - a.commentCount)
    case 'new':
    default:
      return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }
}
