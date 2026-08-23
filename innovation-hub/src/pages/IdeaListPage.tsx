import { useMemo, useState, type ReactNode } from 'react'
import { Radio, Space, Typography } from 'antd'
import { useSearchParams } from 'react-router-dom'
import { IdeaCard } from '../components/IdeaCard'
import type { Idea, SortMode } from '../types/idea'
import { sortIdeas } from './sortIdeas'

const { Title } = Typography

type IdeaListPageProps = {
  ideas: Idea[]
  title: string
  extra?: ReactNode
}

const VALID_SORT_MODES: SortMode[] = ['new', 'top', 'discussed']

export function IdeaListPage({ ideas, title, extra }: IdeaListPageProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialSort = searchParams.get('sort')
  const [sortMode, setSortMode] = useState<SortMode>(
    VALID_SORT_MODES.includes(initialSort as SortMode) ? (initialSort as SortMode) : 'new',
  )
  const activeTag = searchParams.get('tag')

  const visibleIdeas = useMemo(() => {
    const sorted = sortIdeas(ideas, sortMode)
    return activeTag ? sorted.filter((idea) => idea.tags.includes(activeTag)) : sorted
  }, [ideas, sortMode, activeTag])

  const setActiveTag = (tag: string | null) => {
    setSearchParams(tag ? { tag } : {})
  }

  return (
    <div>
      <Space
        align="center"
        style={{ marginBottom: 8, width: '100%', justifyContent: 'space-between' }}
      >
        <Title level={3} style={{ margin: 0 }}>
          {title}
        </Title>
        {extra}
      </Space>
      <Space style={{ marginBottom: 16 }} wrap>
        <Radio.Group
          value={sortMode}
          onChange={(e) => setSortMode(e.target.value)}
          data-testid="sort-control"
        >
          <Radio.Button value="new" data-testid="sort-new">
            Yeni
          </Radio.Button>
          <Radio.Button value="top" data-testid="sort-top">
            Populyar
          </Radio.Button>
          <Radio.Button value="discussed" data-testid="sort-discussed">
            Ən çox müzakirə olunan
          </Radio.Button>
        </Radio.Group>
        {activeTag && (
          <span data-testid="active-tag-filter">
            Filtr: <strong>{activeTag}</strong>{' '}
            <a onClick={() => setActiveTag(null)} data-testid="clear-tag-filter">
              (təmizlə)
            </a>
          </span>
        )}
      </Space>
      <div data-testid="idea-feed">
        {visibleIdeas.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} onTagClick={(tag) => setActiveTag(tag)} />
        ))}
      </div>
    </div>
  )
}
