import { useMemo } from 'react'
import { Avatar, Card, Col, Row, Space, Statistic, Typography } from 'antd'
import { useAuth } from '../auth/AuthContext'
import { useStore } from '../state/store'
import { getInitials } from '../auth/initials'
import { isUpcoming } from '../state/sessionStatus'
import { SessionCard } from '../components/SessionCard'
import { AchievementsSection } from '../components/AchievementsSection'
import { deriveBadgeInput } from '../gamification/deriveBadgeInput'

const { Title, Text, Paragraph } = Typography

export function ProfilePage() {
  const { currentUser } = useAuth()
  const { sessions, participations } = useStore()

  const theirSessions = useMemo(() => {
    if (!currentUser) return []
    const sessionIds = new Set(participations.filter((p) => p.presenterId === currentUser.id).map((p) => p.sessionId))
    return sessions.filter((s) => sessionIds.has(s.id))
  }, [sessions, participations, currentUser])

  const upcomingSessions = theirSessions.filter((s) => isUpcoming(s))
  const pastSessions = theirSessions.filter((s) => !isUpcoming(s))
  const badgeInput = currentUser ? deriveBadgeInput(currentUser.id, sessions, participations) : null

  if (!currentUser || !badgeInput) return null

  return (
    <div data-testid="profile-page">
      <Row gutter={24}>
        <Col xs={24} md={16}>
          <Card>
            <Space align="start" size="middle">
              <Avatar size={64} style={{ backgroundColor: '#1677ff' }}>
                {getInitials(currentUser.displayName)}
              </Avatar>
              <div>
                <Title level={3} style={{ marginTop: 0, marginBottom: 0 }} data-testid="profile-name">
                  {currentUser.displayName}
                </Title>
                <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
                  {currentUser.jobTitle} · {currentUser.department}
                </Text>
                <Space size="large">
                  <Statistic
                    title="Sessions Presented"
                    value={theirSessions.length}
                    data-testid="profile-session-count"
                  />
                  <Statistic title="Upcoming" value={upcomingSessions.length} data-testid="profile-upcoming-count" />
                </Space>
              </div>
            </Space>
          </Card>

          <Title level={4} style={{ marginTop: 24 }}>
            Upcoming
          </Title>
          {upcomingSessions.length === 0 ? (
            <Paragraph type="secondary">No upcoming sessions</Paragraph>
          ) : (
            upcomingSessions.map((session) => <SessionCard key={session.id} session={session} />)
          )}

          <Title level={4} style={{ marginTop: 24 }}>
            Past
          </Title>
          {pastSessions.length === 0 ? (
            <Paragraph type="secondary">No past sessions</Paragraph>
          ) : (
            pastSessions.map((session) => <SessionCard key={session.id} session={session} />)
          )}
        </Col>

        <Col xs={24} md={8}>
          <Card style={{ position: 'sticky', top: 24 }}>
            <AchievementsSection input={badgeInput} />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
