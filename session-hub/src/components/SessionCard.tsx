import { Card, Space, Tag, Typography } from 'antd'
import { CalendarOutlined, ClockCircleOutlined, EnvironmentOutlined, TeamOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import type { Session } from '../types/session'
import { isUpcoming } from '../state/sessionStatus'
import { useStore } from '../state/store'

const { Text, Title } = Typography

export function SessionCard({ session }: { session: Session }) {
  const { participations } = useStore()
  const upcoming = isUpcoming(session)
  const participantCount = participations.filter((p) => p.sessionId === session.id).length

  return (
    <Card style={{ marginBottom: 12 }} data-testid={`session-card-${session.id}`}>
      <Space direction="vertical" size={4} style={{ width: '100%' }}>
        <Space align="start" style={{ justifyContent: 'space-between', width: '100%' }}>
          <Link to={`/session/${session.id}`}>
            <Title level={5} style={{ margin: 0 }}>
              {session.title}
            </Title>
          </Link>
          <Space size={4}>
            {session.status === 'cancelled' && <Tag color="red">Cancelled</Tag>}
            {!upcoming && <Tag>Completed</Tag>}
          </Space>
        </Space>
        <Space size="small" wrap>
          <Text type="secondary">
            <CalendarOutlined /> {session.date}
          </Text>
          <Text type="secondary">
            <ClockCircleOutlined /> {session.time}
          </Text>
          <Text type="secondary">
            <EnvironmentOutlined /> {session.location}
          </Text>
          <Text type="secondary" data-testid={`session-card-${session.id}-participant-count`}>
            <TeamOutlined /> {participantCount} presenters
          </Text>
        </Space>
      </Space>
    </Card>
  )
}
