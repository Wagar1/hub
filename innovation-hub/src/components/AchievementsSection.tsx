import { Avatar, Tooltip, Typography } from 'antd'
import { TrophyOutlined } from '@ant-design/icons'
import { BADGE_GROUP_LABELS, groupBadges, type BadgeInput, computeBadges } from '../gamification/badges'

const { Title, Text } = Typography

export function AchievementsSection({ input }: { input: BadgeInput }) {
  const statuses = computeBadges(input)
  const groups = groupBadges(statuses)

  return (
    <div data-testid="achievements-section">
      <Title level={4} style={{ marginTop: 24 }}>
        Nailiyyətlər
      </Title>
      {groups.map(({ group, badges }) => {
        const unlockedCount = badges.filter((b) => b.unlocked).length
        return (
          <div key={group} style={{ marginBottom: 20 }} data-testid={`achievement-group-${group}`}>
            <Text strong>{BADGE_GROUP_LABELS[group]}</Text>
            <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
              {unlockedCount} / {badges.length} açıldı
            </Text>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
              {badges.map((badge) => (
                <Tooltip
                  key={badge.id}
                  title={
                    badge.unlocked
                      ? badge.description
                      : badge.progress
                        ? `${badge.description} (${badge.progress.current}/${badge.progress.target})`
                        : badge.description
                  }
                >
                  <div
                    style={{ textAlign: 'center', width: 84 }}
                    data-testid={`badge-${badge.id}`}
                    data-unlocked={badge.unlocked}
                  >
                    <Avatar
                      size={48}
                      icon={<TrophyOutlined />}
                      style={{
                        backgroundColor: badge.unlocked ? '#faad14' : '#f0f0f0',
                        color: badge.unlocked ? '#fff' : '#bfbfbf',
                      }}
                    />
                    <div style={{ fontSize: 12, marginTop: 4, color: badge.unlocked ? undefined : '#bfbfbf' }}>
                      {badge.label}
                    </div>
                    {!badge.unlocked && badge.progress && (
                      <div style={{ fontSize: 11, color: '#bfbfbf' }}>
                        {badge.progress.current}/{badge.progress.target}
                      </div>
                    )}
                  </div>
                </Tooltip>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
