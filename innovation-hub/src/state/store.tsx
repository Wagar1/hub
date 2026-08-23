import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Comment, Idea, IdeaStatus } from '../types/idea'
import type { Category } from '../types/category'
import { mockComments, mockIdeas } from '../mock/data'

type NewIdeaInput = {
  title: string
  description: string
  tags: string[]
  category: Category
  status: IdeaStatus
}

type Store = {
  ideas: Idea[]
  comments: Comment[]
  addIdea: (input: NewIdeaInput, author?: string) => Idea
  addComment: (ideaId: string, parentId: string | null, body: string, author?: string) => void
  voteIdea: (ideaId: string, delta: 1 | -1) => void
  voteComment: (commentId: string, delta: 1 | -1) => void
}

const StoreContext = createContext<Store | null>(null)

let nextIdeaId = mockIdeas.length + 1
let nextCommentId = mockComments.length + 1

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ideas, setIdeas] = useState<Idea[]>(mockIdeas)
  const [comments, setComments] = useState<Comment[]>(mockComments)

  const value = useMemo<Store>(
    () => ({
      ideas,
      comments,
      addIdea: (input, author = 'You') => {
        const idea: Idea = {
          id: `idea-${nextIdeaId++}`,
          title: input.title,
          description: input.description,
          author,
          createdAt: new Date().toISOString(),
          tags: input.tags,
          category: input.category,
          status: input.status,
          votes: 0,
          commentCount: 0,
        }
        setIdeas((prev) => [idea, ...prev])
        return idea
      },
      addComment: (ideaId, parentId, body, author = 'You') => {
        const comment: Comment = {
          id: `c${nextCommentId++}`,
          ideaId,
          parentId,
          author,
          body,
          createdAt: new Date().toISOString(),
          votes: 0,
        }
        setComments((prev) => [...prev, comment])
        setIdeas((prev) =>
          prev.map((idea) =>
            idea.id === ideaId ? { ...idea, commentCount: idea.commentCount + 1 } : idea,
          ),
        )
      },
      voteIdea: (ideaId, delta) => {
        setIdeas((prev) =>
          prev.map((idea) => (idea.id === ideaId ? { ...idea, votes: idea.votes + delta } : idea)),
        )
      },
      voteComment: (commentId, delta) => {
        setComments((prev) =>
          prev.map((comment) =>
            comment.id === commentId ? { ...comment, votes: comment.votes + delta } : comment,
          ),
        )
      },
    }),
    [ideas, comments],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
