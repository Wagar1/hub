import { describe, expect, it } from 'vitest'
import { sortIdeas } from './sortIdeas'
import type { Idea } from '../types/idea'

function idea(overrides: Partial<Idea>): Idea {
  return {
    id: 'x',
    title: 'x',
    description: 'x',
    author: 'x',
    createdAt: '2026-01-01T00:00:00Z',
    tags: [],
    category: 'digitalization',
    status: 'proposed',
    votes: 0,
    commentCount: 0,
    ...overrides,
  }
}

describe('sortIdeas', () => {
  const ideas = [
    idea({ id: 'a', createdAt: '2026-01-01T00:00:00Z', votes: 5, commentCount: 1 }),
    idea({ id: 'b', createdAt: '2026-03-01T00:00:00Z', votes: 1, commentCount: 9 }),
    idea({ id: 'c', createdAt: '2026-02-01T00:00:00Z', votes: 9, commentCount: 3 }),
  ]

  it('sorts by newest first for "new"', () => {
    expect(sortIdeas(ideas, 'new').map((i) => i.id)).toEqual(['b', 'c', 'a'])
  })

  it('sorts by votes descending for "top"', () => {
    expect(sortIdeas(ideas, 'top').map((i) => i.id)).toEqual(['c', 'a', 'b'])
  })

  it('sorts by comment count descending for "discussed"', () => {
    expect(sortIdeas(ideas, 'discussed').map((i) => i.id)).toEqual(['b', 'c', 'a'])
  })

  it('does not mutate the input array', () => {
    const original = [...ideas]
    sortIdeas(ideas, 'top')
    expect(ideas).toEqual(original)
  })
})
