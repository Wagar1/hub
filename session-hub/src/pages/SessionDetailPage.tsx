import { useState } from 'react'
import { Alert, Button, Card, Form, Input, List, Popconfirm, Space, Tag, Typography } from 'antd'
import { useParams } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useStore } from '../state/store'
import { isUpcoming } from '../state/sessionStatus'

const { Title, Text, Paragraph } = Typography
const { TextArea } = Input

type ParticipateFormValues = {
  title: string
  description: string
}

export function SessionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { currentUser } = useAuth()
  const { sessions, participations, addParticipation, deleteParticipation, updateParticipation } = useStore()
  const [form] = Form.useForm<ParticipateFormValues>()
  const [editForm] = Form.useForm<ParticipateFormValues>()
  const [justJoined, setJustJoined] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const session = sessions.find((s) => s.id === id)
  const sessionParticipations = participations.filter((p) => p.sessionId === id)
  const myParticipation = sessionParticipations.find((p) => p.presenterId === currentUser?.id)

  if (!session) {
    return <Alert type="warning" message="Session not found" data-testid="session-not-found" />
  }

  const upcoming = isUpcoming(session)
  const cancelled = session.status === 'cancelled'

  const handlePresent = (values: ParticipateFormValues) => {
    if (!currentUser) return
    addParticipation(
      session.id,
      { title: values.title, description: values.description },
      currentUser.id,
      currentUser.displayName,
      currentUser.department,
    )
    setJustJoined(true)
    form.resetFields()
  }

  const startEdit = (participationId: string, title?: string, description?: string) => {
    setEditingId(participationId)
    editForm.setFieldsValue({ title: title ?? '', description: description ?? '' })
  }

  const handleSaveEdit = (values: ParticipateFormValues) => {
    if (!editingId) return
    updateParticipation(editingId, { title: values.title, description: values.description })
    setEditingId(null)
  }

  return (
    <div data-testid="session-detail-page">
      <Card>
        <Space align="start" style={{ justifyContent: 'space-between', width: '100%' }}>
          <Title level={3} style={{ marginTop: 0 }} data-testid="session-detail-title">
            {session.title}
          </Title>
          <Space size={4}>
            {cancelled && <Tag color="red">Cancelled</Tag>}
            <Tag color={upcoming ? 'processing' : 'default'} data-testid="session-detail-status">
              {upcoming ? 'Upcoming' : 'Completed'}
            </Tag>
          </Space>
        </Space>
        <Paragraph>{session.description}</Paragraph>
        <Space direction="vertical" size={4}>
          <Text>
            <strong>Date:</strong> {session.date}
          </Text>
          <Text>
            <strong>Time:</strong> {session.time}
          </Text>
          <Text>
            <strong>Location:</strong> {session.location}
          </Text>
          <Text data-testid="session-detail-presenter-count">
            <strong>Presenters:</strong> {sessionParticipations.length}
            {sessionParticipations.length > 0 &&
              ` — ${sessionParticipations.map((p) => p.presenter).join(', ')}`}
          </Text>
        </Space>
      </Card>

      <Title level={4} style={{ marginTop: 24 }}>
        Presenters ({sessionParticipations.length})
      </Title>
      <List
        dataSource={sessionParticipations}
        locale={{ emptyText: 'No presenters yet' }}
        renderItem={(p) => {
          const isMine = p.presenterId === currentUser?.id
          const isEditing = editingId === p.id

          return (
            <List.Item
              data-testid={`participation-${p.id}`}
              actions={
                isMine && !isEditing
                  ? [
                      <Button
                        key="edit"
                        type="link"
                        onClick={() => startEdit(p.id, p.title, p.description)}
                        data-testid={`edit-participation-${p.id}`}
                      >
                        Edit
                      </Button>,
                      <Popconfirm
                        key="withdraw"
                        title="Withdraw your presentation from this session?"
                        onConfirm={() => deleteParticipation(p.id)}
                        okText="Withdraw"
                        cancelText="Cancel"
                      >
                        <Button type="link" danger data-testid={`withdraw-participation-${p.id}`}>
                          Withdraw
                        </Button>
                      </Popconfirm>,
                    ]
                  : undefined
              }
            >
              {isEditing ? (
                <Form<ParticipateFormValues>
                  form={editForm}
                  layout="vertical"
                  onFinish={handleSaveEdit}
                  style={{ width: '100%' }}
                  data-testid={`edit-participation-${p.id}-form`}
                >
                  <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Title is required' }]}>
                    <Input data-testid={`edit-title-${p.id}`} />
                  </Form.Item>
                  <Form.Item
                    name="description"
                    label="Description"
                    rules={[{ required: true, message: 'Description is required' }]}
                  >
                    <TextArea rows={3} data-testid={`edit-description-${p.id}`} />
                  </Form.Item>
                  <Space>
                    <Button type="primary" htmlType="submit" data-testid={`save-participation-${p.id}`}>
                      Save
                    </Button>
                    <Button onClick={() => setEditingId(null)} data-testid={`cancel-edit-${p.id}`}>
                      Cancel
                    </Button>
                  </Space>
                </Form>
              ) : (
                <div style={{ width: '100%' }} data-testid={`participation-${p.id}-body`}>
                  <Text strong style={{ fontSize: 16, display: 'block' }} data-testid={`participation-${p.id}-title`}>
                    {p.title || p.presenter}
                  </Text>
                  <Text type="secondary" data-testid={`participation-${p.id}-presenter`}>
                    {p.presenter} · {p.department} · {p.durationMinutes} min
                  </Text>
                  {p.description && (
                    <Paragraph
                      style={{ marginTop: 8, marginBottom: 0 }}
                      data-testid={`participation-${p.id}-description`}
                    >
                      {p.description}
                    </Paragraph>
                  )}
                </div>
              )}
            </List.Item>
          )
        }}
      />

      {currentUser && upcoming && !cancelled && (
        <Card style={{ marginTop: 24 }} data-testid="participate-card">
          <Title level={5} style={{ marginTop: 0 }}>
            Present at This Session
          </Title>
          {justJoined && (
            <Alert
              type="success"
              showIcon
              message="You're on the list"
              style={{ marginBottom: 16 }}
              data-testid="participate-confirmation"
            />
          )}
          {myParticipation ? (
            <Paragraph type="secondary" data-testid="already-participating">
              You're presenting "{myParticipation.title}" in this session. Use Withdraw next to your name above if
              you'd like to step down.
            </Paragraph>
          ) : (
            <Form<ParticipateFormValues> form={form} layout="vertical" onFinish={handlePresent}>
              <Form.Item
                name="title"
                label="Your presentation title"
                rules={[{ required: true, message: 'Title is required' }]}
              >
                <Input data-testid="participate-title" />
              </Form.Item>
              <Form.Item
                name="description"
                label="What will you show?"
                rules={[{ required: true, message: 'Description is required' }]}
              >
                <TextArea rows={3} data-testid="participate-description" />
              </Form.Item>
              <Text type="secondary" style={{ display: 'block', marginBottom: 12 }}>
                Every presentation slot is fixed at 10 minutes.
              </Text>
              <Form.Item>
                <Button type="primary" htmlType="submit" data-testid="participate-submit">
                  Present
                </Button>
              </Form.Item>
            </Form>
          )}
        </Card>
      )}
    </div>
  )
}
