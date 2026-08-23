import { useState } from 'react'
import { Button, Layout, Typography } from 'antd'
import { HomeOutlined, FireOutlined, PlusOutlined } from '@ant-design/icons'
import { Link, useLocation } from 'react-router-dom'
import { useSubscriptions } from '../state/subscriptions'
import { useCategories } from '../state/categories'
import { CategoryIcon } from './CategoryIcon'
import { CreateCategoryModal } from './CreateCategoryModal'

const { Sider } = Layout
const { Text } = Typography

function TopNavLink({
  to,
  icon,
  label,
  active,
  testId,
}: {
  to: string
  icon: React.ReactNode
  label: string
  active: boolean
  testId: string
}) {
  return (
    <Link
      to={to}
      data-testid={testId}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 8px',
        borderRadius: 4,
        color: 'inherit',
        background: active ? '#e6f4ff' : undefined,
      }}
    >
      {icon}
      {label}
    </Link>
  )
}

export function CategorySidebar() {
  const { isSubscribed, toggle } = useSubscriptions()
  const { categories } = useCategories()
  const location = useLocation()
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <Sider
      width={240}
      style={{ background: '#fff', padding: '16px 8px' }}
      data-testid="category-sidebar"
    >
      <TopNavLink
        to="/"
        icon={<HomeOutlined />}
        label="Əsas"
        active={location.pathname === '/'}
        testId="sidebar-home-link"
      />
      <TopNavLink
        to="/all?sort=top"
        icon={<FireOutlined />}
        label="Populyar"
        active={location.pathname === '/all'}
        testId="sidebar-popular-link"
      />
      <Button
        type="text"
        onClick={() => setCreateOpen(true)}
        icon={<PlusOutlined />}
        style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'flex-start' }}
        data-testid="sidebar-create-category"
      >
        Yeni kateqoriya
      </Button>

      <Text
        strong
        style={{
          display: 'block',
          padding: '16px 8px 8px',
          fontSize: 12,
          color: 'rgba(0, 0, 0, 0.45)',
        }}
      >
        KATEQORİYALAR
      </Text>
      <Link
        to="/categories"
        style={{ display: 'block', padding: '6px 8px' }}
        data-testid="manage-categories-link"
      >
        Kateqoriyaları idarə et
      </Link>
      {categories.map(({ id, label }) => {
        const active = location.pathname === `/c/${id}`
        const subscribed = isSubscribed(id)
        return (
          <div
            key={id}
            data-testid={`sidebar-category-${id}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 8px',
              borderRadius: 4,
              background: active ? '#e6f4ff' : undefined,
            }}
          >
            <Link
              to={`/c/${id}`}
              style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, color: 'inherit' }}
            >
              <CategoryIcon category={id} size={20} />
              {label}
            </Link>
            <Button
              size="small"
              type="text"
              onClick={() => toggle(id)}
              data-testid={`sidebar-category-${id}-toggle`}
              aria-label={subscribed ? 'Ayrıl' : 'Qoşul'}
            >
              {subscribed ? '★' : '☆'}
            </Button>
          </div>
        )
      })}

      <CreateCategoryModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </Sider>
  )
}
