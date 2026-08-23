import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Checkbox, Input, List, Space, Typography } from 'antd'
import { useStore } from '../state/store'
import { useSubscriptions } from '../state/subscriptions'
import { useCategories } from '../state/categories'
import { CategoryIcon } from '../components/CategoryIcon'
import { CreateCategoryModal } from '../components/CreateCategoryModal'

const { Title } = Typography

export function ManageCategoriesPage() {
  const { ideas } = useStore()
  const { isSubscribed, toggle } = useSubscriptions()
  const { categories } = useCategories()
  const [search, setSearch] = useState('')
  const [onlyJoined, setOnlyJoined] = useState(true)
  const [createOpen, setCreateOpen] = useState(false)

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return categories
      .map((c) => ({
        category: c.id,
        label: c.label,
        description: c.description,
        count: ideas.filter((idea) => idea.category === c.id).length,
      }))
      .filter((row) => row.label.toLowerCase().includes(query))
      .filter((row) => !onlyJoined || isSubscribed(row.category))
  }, [categories, ideas, search, onlyJoined, isSubscribed])

  return (
    <div data-testid="manage-categories-page">
      <Space
        align="center"
        style={{ width: '100%', justifyContent: 'space-between', marginBottom: 16 }}
      >
        <Title level={3} style={{ margin: 0 }}>
          Kateqoriyaları idarə et
        </Title>
        <Button type="primary" onClick={() => setCreateOpen(true)} data-testid="open-create-category">
          Yeni kateqoriya
        </Button>
      </Space>
      <Space direction="vertical" style={{ marginBottom: 16 }}>
        <Input
          placeholder="Kateqoriyaları axtar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 400 }}
          data-testid="category-search"
        />
        <Checkbox
          checked={onlyJoined}
          onChange={(e) => setOnlyJoined(e.target.checked)}
          data-testid="only-joined-filter"
        >
          Yalnız qoşulduğum kateqoriyalar
        </Checkbox>
      </Space>
      <List
        dataSource={rows}
        locale={{ emptyText: 'Kateqoriya tapılmadı' }}
        renderItem={(row) => {
          const subscribed = isSubscribed(row.category)
          return (
            <List.Item
              data-testid={`category-row-${row.category}`}
              actions={[
                <Button
                  key="toggle"
                  type={subscribed ? 'default' : 'primary'}
                  onClick={() => toggle(row.category)}
                  data-testid={`category-row-${row.category}-toggle`}
                >
                  {subscribed ? 'Qoşulub' : 'Qoşul'}
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={<CategoryIcon category={row.category} />}
                title={<Link to={`/c/${row.category}`}>{row.label}</Link>}
                description={
                  <>
                    {row.description && <div>{row.description}</div>}
                    <div>{row.count} ideya</div>
                  </>
                }
              />
            </List.Item>
          )
        }}
      />
      <CreateCategoryModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  )
}
