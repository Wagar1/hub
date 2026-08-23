import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert, Avatar, Card, List, Space, Statistic, Typography } from 'antd'
import { useStore } from '../state/store'
import { findMockUserById } from '../auth/mockUsers'
import { getInitials } from '../auth/initials'
import { IdeaCard } from '../components/IdeaCard'
import { AchievementsSection } from '../components/AchievementsSection'
import { useSubscriptions } from '../state/subscriptions'
import { useCategories } from '../state/categories'

const { Title, Text, Paragraph } = Typography

export function ProfilePage() {
  const { id } = useParams<{ id: string }>()
  const { ideas, comments } = useStore()
  const { subscribed } = useSubscriptions()
  const { categories } = useCategories()
  const user = id ? findMockUserById(id) : undefined

  const theirIdeas = useMemo(
    () => (user ? ideas.filter((idea) => idea.author === user.displayName) : []),
    [ideas, user],
  )
  const theirComments = useMemo(
    () => (user ? comments.filter((comment) => comment.author === user.displayName) : []),
    [comments, user],
  )
  const totalVotes = theirIdeas.reduce((sum, idea) => sum + idea.votes, 0)

  if (!user) {
    return <Alert type="warning" message="İstifadəçi tapılmadı" data-testid="profile-not-found" />
  }

  return (
    <div data-testid="profile-page">
      <Card>
        <Space align="start" size="middle">
          <Avatar size={64} style={{ backgroundColor: '#1677ff' }}>
            {getInitials(user.displayName)}
          </Avatar>
          <div>
            <Title level={3} style={{ marginTop: 0, marginBottom: 0 }} data-testid="profile-name">
              {user.displayName}
            </Title>
            <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
              {user.jobTitle} · {user.department}
            </Text>
            <Space size="large">
              <Statistic title="İdeya" value={theirIdeas.length} data-testid="profile-idea-count" />
              <Statistic title="Səs" value={totalVotes} data-testid="profile-vote-count" />
              <Statistic
                title="Şərh"
                value={theirComments.length}
                data-testid="profile-comment-count"
              />
            </Space>
          </div>
        </Space>
      </Card>

      <Title level={4} style={{ marginTop: 24 }}>
        İdeyalar
      </Title>
      {theirIdeas.length === 0 ? (
        <Paragraph type="secondary">Hələ ideya yoxdur</Paragraph>
      ) : (
        theirIdeas.map((idea) => <IdeaCard key={idea.id} idea={idea} />)
      )}

      <Title level={4} style={{ marginTop: 24 }}>
        Şərhlər
      </Title>
      <List
        dataSource={theirComments}
        locale={{ emptyText: 'Hələ şərh yoxdur' }}
        renderItem={(comment) => (
          <List.Item data-testid={`profile-comment-${comment.id}`}>
            <div>
              <Paragraph style={{ marginBottom: 4 }}>{comment.body}</Paragraph>
              <Link to={`/idea/${comment.ideaId}`}>İdeyaya keç</Link>
            </div>
          </List.Item>
        )}
      />

      <AchievementsSection
        input={{
          ideaCount: theirIdeas.length,
          commentCount: theirComments.length,
          votesReceived: totalVotes,
          subscribedCount: subscribed.size,
          createdCategory: categories.some((c) => c.createdBy === user.displayName),
        }}
      />
    </div>
  )
}
