import { useState } from 'react'
import { Alert, Button, Card, DatePicker, Form, Input, List, Popconfirm, Tag, Typography } from 'antd'
import dayjs from 'dayjs'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useStore } from '../state/store'
import { isUpcoming } from '../state/sessionStatus'
import { getNextMonday, SESSION_DESCRIPTION, SESSION_LOCATION, SESSION_TIME, SESSION_TITLE } from '../state/nextMonday'

const { Title, Paragraph, Text } = Typography

type FormValues = {
  date: dayjs.Dayjs
  time: string
  location: string
}

export function ModerationPage() {
  const { currentUser } = useAuth()
  const { sessions, participations, cancelSession, deleteSession, addSession } = useStore()
  const navigate = useNavigate()
  const [form] = Form.useForm<FormValues>()
  const [confirmed, setConfirmed] = useState(false)

  if (!currentUser) return null

  if (currentUser.role !== 'moderator') {
    return (
      <Alert
        type="warning"
        showIcon
        message="Moderators only"
        description="Only a moderator can manage Show & Tell sessions."
        data-testid="moderation-forbidden"
      />
    )
  }

  const upcomingSessions = sessions.filter((s) => isUpcoming(s)).sort((a, b) => a.date.localeCompare(b.date))
  const lastSession = sessions.filter((s) => !isUpcoming(s)).sort((a, b) => b.date.localeCompare(a.date))[0]
  const lastSessionPresenters = lastSession ? participations.filter((p) => p.sessionId === lastSession.id) : []

  const handleSubmit = (values: FormValues) => {
    const session = addSession(
      {
        title: SESSION_TITLE,
        description: SESSION_DESCRIPTION,
        date: values.date.format('YYYY-MM-DD'),
        time: values.time,
        location: values.location,
      },
      currentUser.id,
    )
    setConfirmed(true)
    setTimeout(() => navigate(`/session/${session.id}`), 1200)
  }

  return (
    <div data-testid="moderation-page">
      <Title level={3}>Moderation</Title>
      <Paragraph type="secondary">
        Decide if there's a Show & Tell session this week. Date, time, and location default to next Monday at{' '}
        {SESSION_TIME} in the {SESSION_LOCATION} — change them if needed.
      </Paragraph>

      {confirmed && (
        <Alert
          type="success"
          showIcon
          message="Session recorded"
          description="HR has been notified and the session is now visible to staff, who can subscribe to present."
          style={{ marginBottom: 16 }}
          data-testid="register-confirmation"
        />
      )}

      <Card style={{ marginBottom: 24 }}>
        <Form<FormValues>
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            date: dayjs(getNextMonday()),
            time: SESSION_TIME,
            location: SESSION_LOCATION,
          }}
        >
          <Form.Item name="date" label="Date" rules={[{ required: true, message: 'Date is required' }]}>
            <DatePicker style={{ width: '100%' }} data-testid="register-date" />
          </Form.Item>
          <Form.Item name="time" label="Time" rules={[{ required: true, message: 'Time is required' }]}>
            <Input data-testid="register-time" />
          </Form.Item>
          <Form.Item name="location" label="Location" rules={[{ required: true, message: 'Location is required' }]}>
            <Input data-testid="register-location" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" data-testid="register-submit">
              Register Session
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <Title level={4}>Upcoming Sessions</Title>
      <List
        dataSource={upcomingSessions}
        locale={{ emptyText: 'No upcoming sessions' }}
        renderItem={(session) => (
          <List.Item
            data-testid={`moderation-session-${session.id}`}
            actions={[
              session.status === 'scheduled' ? (
                <Popconfirm
                  key="cancel"
                  title="Stop this session? It will be marked cancelled."
                  onConfirm={() => cancelSession(session.id)}
                  okText="Stop"
                  cancelText="Cancel"
                >
                  <Button data-testid={`stop-session-${session.id}`}>Stop</Button>
                </Popconfirm>
              ) : (
                <Tag color="red" key="cancelled">
                  Cancelled
                </Tag>
              ),
              <Popconfirm
                key="delete"
                title="Delete this session and its participants? This cannot be undone."
                onConfirm={() => deleteSession(session.id)}
                okText="Delete"
                cancelText="Cancel"
              >
                <Button danger data-testid={`delete-session-${session.id}`}>
                  Delete
                </Button>
              </Popconfirm>,
            ]}
          >
            <List.Item.Meta
              title={<Link to={`/session/${session.id}`}>{session.title}</Link>}
              description={
                <>
                  <Text type="secondary">
                    {session.date} · {session.time} · {session.location}
                  </Text>
                  <div data-testid={`moderation-session-${session.id}-presenters`}>
                    {(() => {
                      const names = participations.filter((p) => p.sessionId === session.id).map((p) => p.presenter)
                      return names.length > 0 ? (
                        <Text>Presenting: {names.join(', ')}</Text>
                      ) : (
                        <Text type="secondary">No one presenting yet</Text>
                      )
                    })()}
                  </div>
                </>
              }
            />
          </List.Item>
        )}
      />

      {lastSession && (
        <>
          <Title level={4} style={{ marginTop: 24 }}>
            Last Session
          </Title>
          <Card data-testid="last-session-card">
            <Link to={`/session/${lastSession.id}`} data-testid="last-session-link">
              {lastSession.date}
            </Link>
            <div style={{ marginTop: 8 }} data-testid="last-session-presenters">
              {lastSessionPresenters.length > 0 ? (
                <Text type="secondary">
                  Presented by: {lastSessionPresenters.map((p) => p.presenter).join(', ')}
                </Text>
              ) : (
                <Text type="secondary">No one presented</Text>
              )}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}
