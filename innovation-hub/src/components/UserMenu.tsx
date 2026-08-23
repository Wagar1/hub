import { Avatar, Dropdown, type MenuProps } from 'antd'
import { TrophyOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import type { MockUser } from '../auth/types'
import { getInitials } from '../auth/initials'
import { useStore } from '../state/store'
import { useSubscriptions } from '../state/subscriptions'
import { useCategories } from '../state/categories'
import { computeBadges } from '../gamification/badges'

type UserMenuProps = {
  user: MockUser
  onSignOut: () => void
}

export function UserMenu({ user, onSignOut }: UserMenuProps) {
  const { ideas, comments } = useStore()
  const { subscribed } = useSubscriptions()
  const { categories } = useCategories()

  const theirIdeas = ideas.filter((idea) => idea.author === user.displayName)
  const theirComments = comments.filter((comment) => comment.author === user.displayName)
  const unlockedCount = computeBadges({
    ideaCount: theirIdeas.length,
    commentCount: theirComments.length,
    votesReceived: theirIdeas.reduce((sum, idea) => sum + idea.votes, 0),
    subscribedCount: subscribed.size,
    createdCategory: categories.some((c) => c.createdBy === user.displayName),
  }).filter((b) => b.unlocked).length

  const items: MenuProps['items'] = [
    {
      key: 'identity',
      label: (
        <div data-testid="user-menu-identity">
          <div style={{ fontWeight: 600 }}>{user.displayName}</div>
          <div style={{ fontSize: 12, color: 'rgba(0, 0, 0, 0.45)' }}>{user.department}</div>
        </div>
      ),
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'profile',
      label: (
        <Link to={`/u/${user.id}`} data-testid="user-menu-profile-link">
          Profilə bax
        </Link>
      ),
    },
    {
      key: 'achievements',
      icon: <TrophyOutlined />,
      label: (
        <Link to={`/u/${user.id}`} data-testid="user-menu-achievements-link">
          Nailiyyətlər
          <span
            style={{ marginLeft: 8, fontSize: 12, color: 'rgba(0, 0, 0, 0.45)' }}
            data-testid="user-menu-achievements-count"
          >
            {unlockedCount} açıldı
          </span>
        </Link>
      ),
    },
    {
      key: 'sign-out',
      label: <span data-testid="user-menu-sign-out">Çıxış</span>,
      onClick: onSignOut,
    },
  ]

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
      <Avatar
        style={{ cursor: 'pointer', backgroundColor: '#1677ff' }}
        data-testid="user-menu-trigger"
      >
        {getInitials(user.displayName)}
      </Avatar>
    </Dropdown>
  )
}
