import { Button, ConfigProvider, Layout, Space, Typography } from 'antd'
import { Link, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { StoreProvider } from './state/store'
import { UserMenu } from './components/UserMenu'
import { SignInPage } from './pages/SignInPage'
import { FeedPage } from './pages/FeedPage'
import { ModerationPage } from './pages/ModerationPage'
import { SessionDetailPage } from './pages/SessionDetailPage'
import { ProfilePage } from './pages/ProfilePage'

const { Header, Content } = Layout
const { Title } = Typography

function AppShell() {
  const { currentUser, signOut } = useAuth()

  if (!currentUser) {
    return <SignInPage />
  }

  return (
    <StoreProvider>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <Link to="/" data-testid="nav-home" style={{ flexShrink: 0 }}>
            <Title level={4} style={{ color: 'white', margin: 0 }}>
              SOCAR Tech Session Hub
            </Title>
          </Link>
          <Space size="middle" style={{ flexShrink: 0 }}>
            {currentUser.role === 'moderator' && (
              <Link to="/moderation">
                <Button type="primary" data-testid="nav-moderation">
                  Moderation
                </Button>
              </Link>
            )}
            <UserMenu user={currentUser} onSignOut={signOut} />
          </Space>
        </Header>
        <Content style={{ padding: 24, maxWidth: 960, margin: '0 auto', width: '100%' }}>
          <Routes>
            <Route path="/" element={<FeedPage />} />
            <Route path="/moderation" element={<ModerationPage />} />
            <Route path="/session/:id" element={<SessionDetailPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </Content>
      </Layout>
    </StoreProvider>
  )
}

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#003366',
          borderRadius: 4,
        },
      }}
    >
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ConfigProvider>
  )
}

export default App
