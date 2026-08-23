import { useMemo, useState } from 'react'
import { Layout, Input, List, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../state/store'

const { Sider } = Layout
const { Title } = Typography

export function TagSider() {
  const { ideas } = useStore()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const tags = useMemo(() => {
    const unique = new Set<string>()
    for (const idea of ideas) {
      for (const tag of idea.tags) {
        unique.add(tag)
      }
    }
    const query = search.trim().toLowerCase()
    return Array.from(unique)
      .filter((tag) => tag.toLowerCase().includes(query))
      .sort()
  }, [ideas, search])

  return (
    <Sider width={220} theme="light" data-testid="tag-sider">
      <div style={{ padding: 16 }}>
        <Title level={5} style={{ marginTop: 0 }}>
          Teqlər
        </Title>
        <Input.Search
          placeholder="Teq axtar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginBottom: 12 }}
          data-testid="tag-sider-search"
        />
        <List
          size="small"
          dataSource={tags}
          renderItem={(tag) => (
            <List.Item
              style={{ cursor: 'pointer', border: 'none', padding: '4px 0' }}
              onClick={() => navigate(`/all?tag=${encodeURIComponent(tag)}`)}
              data-testid={`tag-sider-tag-${tag}`}
            >
              {tag}
            </List.Item>
          )}
        />
      </div>
    </Sider>
  )
}
