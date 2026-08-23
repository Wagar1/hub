import type { Comment } from '../types/idea'

export function buildTree(comments: Comment[]): Map<string | null, Comment[]> {
  const byParent = new Map<string | null, Comment[]>()
  for (const comment of comments) {
    const list = byParent.get(comment.parentId) ?? []
    list.push(comment)
    byParent.set(comment.parentId, list)
  }
  return byParent
}
