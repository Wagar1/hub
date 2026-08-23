import { Avatar, Dropdown, type MenuProps } from 'antd'
import { TrophyOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import type { MockUser } from '../auth/types'
import { getInitials } from '../auth/initials'
import { useStore } from '../state/store'
import { computeBadges } from '../gamification/badges'
import { deriveBadgeInput } from '../gamification/deriveBadgeInput'

type UserMenuProps = {
  user: MockUser
  onSignOut: () => void
}

export function UserMenu({ user, onSignOut }: UserMenuProps) {
  const { sessions, participations } = useStore()
  const unlockedCount = computeBadges(deriveBadgeInput(user.id, sessions, participations)).filter(
    (b) => b.unlocked,
  ).length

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
        <Link to="/profile" data-testid="user-menu-profile-link">
          View Profile
        </Link>
      ),
    },
    {
      key: 'achievements',
      icon: <TrophyOutlined />,
      label: (
        <Link to="/profile" data-testid="user-menu-achievements-link">
          Achievements
          <span style={{ marginLeft: 8, fontSize: 12, color: 'rgba(0, 0, 0, 0.45)' }} data-testid="user-menu-achievements-count">
            {unlockedCount} unlocked
          </span>
        </Link>
      ),
    },
    {
      key: 'sign-out',
      label: <span data-testid="user-menu-sign-out">Sign Out</span>,
      onClick: onSignOut,
    },
  ]

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
      <Avatar style={{ cursor: 'pointer', backgroundColor: '#1677ff' }} data-testid="user-menu-trigger">
        {getInitials(user.displayName)}
      </Avatar>
    </Dropdown>
  )
}
