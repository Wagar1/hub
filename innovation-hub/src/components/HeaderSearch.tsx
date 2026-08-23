import { useMemo, useState } from 'react'
import { Input, List, Typography } from 'antd'
import { SearchOutlined, RiseOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { useStore } from '../state/store'
import { useCategories } from '../state/categories'

const { Text } = Typography

export function HeaderSearch() {
  const [open, setOpen] = useState(false)
  const { ideas } = useStore()
  const { categories } = useCategories()

  const trending = useMemo(() => {
    return categories
      .map((c) => ({ ...c, count: ideas.filter((idea) => idea.category === c.id).length }))
      .filter((c) => c.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }, [categories, ideas])

  return (
    <div style={{ position: 'relative', flex: 1, maxWidth: 420 }}>
      <Input
        prefix={<SearchOutlined />}
        placeholder="Axtar"
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        style={{ borderRadius: 20 }}
        data-testid="header-search"
      />
      {open && (
        <div
          data-testid="header-search-panel"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            background: '#fff',
            borderRadius: 8,
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
            padding: 12,
            zIndex: 1000,
          }}
        >
          <Text type="secondary" style={{ fontSize: 12 }}>
            TRENDİNG KATEQORİYALAR
          </Text>
          <List
            size="small"
            split={false}
            dataSource={trending}
            locale={{ emptyText: 'Hələ məlumat yoxdur' }}
            renderItem={(c) => (
              <List.Item style={{ padding: '6px 0', border: 'none' }}>
                <Link
                  to={`/c/${c.id}`}
                  data-testid={`header-search-trending-${c.id}`}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'inherit' }}
                >
                  <RiseOutlined style={{ color: '#1677ff' }} />
                  {c.label}
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {c.count} ideya
                  </Text>
                </Link>
              </List.Item>
            )}
          />
        </div>
      )}
    </div>
  )
}
