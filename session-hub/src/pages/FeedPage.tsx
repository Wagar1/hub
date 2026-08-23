import { useMemo } from 'react'
import { Empty, Typography } from 'antd'
import { Navigate } from 'react-router-dom'
import { useStore } from '../state/store'
import { isUpcoming } from '../state/sessionStatus'

const { Title } = Typography

export function FeedPage() {
  const { sessions } = useStore()

  const currentSession = useMemo(
    () =>
      sessions
        .filter((s) => s.status === 'scheduled' && isUpcoming(s))
        .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))[0],
    [sessions],
  )

  if (currentSession) {
    return <Navigate to={`/session/${currentSession.id}`} replace />
  }

  return (
    <div data-testid="feed-page">
      <Title level={3}>Show & Tell</Title>
      <Empty description="No upcoming Show & Tell session is scheduled right now" />
    </div>
  )
}
