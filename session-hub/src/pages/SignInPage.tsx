import { Avatar, Card, List, Tag, Typography } from 'antd'
import { UserOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { MOCK_USERS } from '../auth/mockUsers'
import type { MockUser } from '../auth/types'

const { Title, Text, Paragraph } = Typography

export function SignInPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSignIn = (user: MockUser) => {
    signIn(user)
    navigate('/', { replace: true })
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <Card style={{ maxWidth: 440, width: '100%' }} data-testid="sign-in-page">
        <Tag color="gold" style={{ marginBottom: 12 }}>
          Test Mode — Mock Sign-In
        </Tag>
        <Title level={3} style={{ marginTop: 0 }}>
          Sign in to SOCAR Tech Session Hub
        </Title>
        <Paragraph type="secondary">
          This is a placeholder sign-in for local testing, standing in for a future corporate SSO login. Choose a
          test account below to continue.
        </Paragraph>
        <List
          dataSource={MOCK_USERS}
          renderItem={(user) => (
            <List.Item
              onClick={() => handleSignIn(user)}
              style={{ cursor: 'pointer' }}
              data-testid={`sign-in-as-${user.id}`}
            >
              <List.Item.Meta
                avatar={<Avatar icon={<UserOutlined />} />}
                title={
                  <>
                    {user.displayName}
                    {user.role === 'moderator' && (
                      <Tag color="blue" style={{ marginLeft: 8 }}>
                        Moderator
                      </Tag>
                    )}
                  </>
                }
                description={
                  <Text type="secondary">
                    {user.jobTitle} · {user.department}
                  </Text>
                }
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  )
}
