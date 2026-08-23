import type { Idea, Comment } from '../types/idea'

export const mockIdeas: Idea[] = [
  {
    id: 'idea-1',
    title: 'Workflow Automation Platform (like Nintex) — Build & Sell in Azerbaijan',
    description:
      'Nintex and similar platforms let companies build approval workflows, forms, and document routing with drag-and-drop tools, no code required. We could build a similar product ourselves and sell it commercially in the Azerbaijani market — there is no strong local competitor, and most companies here still rely on manual, paper-based, or imported tools with no local language support. This could go beyond an internal tool and become an actual product line.',
    author: 'Vugar Eyvazov',
    createdAt: '2026-08-20T10:00:00Z',
    tags: ['product', 'automation', 'workflow', 'saas'],
    category: 'digitalization',
    status: 'proposed',
    votes: 12,
    commentCount: 2,
  },
  {
    id: 'idea-2',
    title: 'Unified Exam Platform — Consolidate Assessment Logic Across Internal Apps',
    description:
      'Several of our internal tools have each built their own ad-hoc exam and quiz logic — question banks, scoring, timers, and pass/fail thresholds are duplicated and inconsistent across systems. We should build a single, dedicated exam application that centralizes this logic once, and let other internal tools integrate with it through a simple API instead of reimplementing assessment functionality themselves. This would reduce maintenance overhead, ensure consistent grading rules, and make it easier to roll out new assessment types company-wide.',
    author: 'Farman Farmanov',
    createdAt: '2026-08-21T09:00:00Z',
    tags: ['assessment', 'training'],
    category: 'digitalization',
    status: 'proposed',
    votes: 20,
    commentCount: 0,
  },
]

export const mockComments: Comment[] = [
  {
    id: 'c1',
    ideaId: 'idea-1',
    parentId: null,
    author: 'Firuz Musayev',
    body: "I'd suggest we focus first on the onboarding piece and position it as a hiring/recruitment tool — HR onboarding workflows are a narrower, easier wedge to sell than a general-purpose workflow platform.",
    createdAt: '2026-08-20T11:00:00Z',
    votes: 4,
  },
  {
    id: 'c2',
    ideaId: 'idea-1',
    parentId: 'c1',
    author: 'Nariman Nehmedov',
    body: "I think it's better to focus on the workflow engine itself, not the form builder — that's where the real technical differentiation and value are. Forms are a commodity; a solid workflow/approval engine is not.",
    createdAt: '2026-08-20T11:30:00Z',
    votes: 6,
  },
]
