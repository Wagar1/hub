import { describe, expect, it } from 'vitest'
import { buildTree } from './commentTree'
import type { Comment } from '../types/idea'

function comment(overrides: Partial<Comment>): Comment {
  return {
    id: 'x',
    ideaId: 'idea-1',
    parentId: null,
    author: 'x',
    body: 'x',
    createdAt: '2026-01-01T00:00:00Z',
    votes: 0,
    ...overrides,
  }
}

describe('buildTree', () => {
  it('groups top-level comments under the null key', () => {
    const comments = [comment({ id: 'a' }), comment({ id: 'b' })]
    const tree = buildTree(comments)
    expect(tree.get(null)?.map((c) => c.id)).toEqual(['a', 'b'])
  })

  it('groups replies under their parent id', () => {
    const comments = [
      comment({ id: 'a', parentId: null }),
      comment({ id: 'a1', parentId: 'a' }),
      comment({ id: 'a2', parentId: 'a' }),
      comment({ id: 'b', parentId: null }),
    ]
    const tree = buildTree(comments)
    expect(tree.get(null)?.map((c) => c.id)).toEqual(['a', 'b'])
    expect(tree.get('a')?.map((c) => c.id)).toEqual(['a1', 'a2'])
    expect(tree.get('b')).toBeUndefined()
  })

  it('supports arbitrarily deep nesting', () => {
    const comments = [
      comment({ id: 'a', parentId: null }),
      comment({ id: 'a1', parentId: 'a' }),
      comment({ id: 'a1a', parentId: 'a1' }),
    ]
    const tree = buildTree(comments)
    expect(tree.get('a1')?.map((c) => c.id)).toEqual(['a1a'])
  })
})
