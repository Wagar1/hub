import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ReactNode } from 'react'
import { StoreProvider, useStore } from './store'

function wrapper({ children }: { children: ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>
}

describe('useStore', () => {
  it('upvotes and downvotes an idea', () => {
    const { result } = renderHook(() => useStore(), { wrapper })
    const ideaId = result.current.ideas[0].id
    const initialVotes = result.current.ideas[0].votes

    act(() => result.current.voteIdea(ideaId, 1))
    expect(result.current.ideas[0].votes).toBe(initialVotes + 1)

    act(() => result.current.voteIdea(ideaId, -1))
    expect(result.current.ideas[0].votes).toBe(initialVotes)
  })

  it('adds a new idea to the front of the list', () => {
    const { result } = renderHook(() => useStore(), { wrapper })
    const countBefore = result.current.ideas.length

    act(() => {
      result.current.addIdea({
        title: 'New idea',
        description: 'Description',
        tags: ['tag1'],
        category: 'automation',
        status: 'proposed',
      })
    })

    expect(result.current.ideas.length).toBe(countBefore + 1)
    expect(result.current.ideas[0].title).toBe('New idea')
    expect(result.current.ideas[0].votes).toBe(0)
  })

  it('adds a top-level comment and increments the idea comment count', () => {
    const { result } = renderHook(() => useStore(), { wrapper })
    const ideaId = result.current.ideas[0].id
    const countBefore = result.current.ideas[0].commentCount

    act(() => result.current.addComment(ideaId, null, 'Top-level comment'))

    const added = result.current.comments.find((c) => c.body === 'Top-level comment')
    expect(added).toBeDefined()
    expect(added?.parentId).toBeNull()
    expect(result.current.ideas.find((i) => i.id === ideaId)?.commentCount).toBe(countBefore + 1)
  })

  it('adds a reply nested under its parent comment', () => {
    const { result } = renderHook(() => useStore(), { wrapper })
    const ideaId = result.current.ideas[0].id
    const parentId = result.current.comments.find((c) => c.ideaId === ideaId)!.id

    act(() => result.current.addComment(ideaId, parentId, 'A reply'))

    const reply = result.current.comments.find((c) => c.body === 'A reply')
    expect(reply?.parentId).toBe(parentId)
  })

  it('votes on a comment independently of other comments', () => {
    const { result } = renderHook(() => useStore(), { wrapper })
    const [first, second] = result.current.comments

    act(() => result.current.voteComment(first.id, 1))

    expect(result.current.comments.find((c) => c.id === first.id)?.votes).toBe(first.votes + 1)
    expect(result.current.comments.find((c) => c.id === second.id)?.votes).toBe(second.votes)
  })
})
