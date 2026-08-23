import { Layout, Button, Typography, Space } from 'antd'
import { Link, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './state/store'
import { SubscriptionsProvider } from './state/subscriptions'
import { CategoriesProvider } from './state/categories'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { UserMenu } from './components/UserMenu'
import { CategorySidebar } from './components/CategorySidebar'
import { TagSider } from './components/TagSider'
import { HeaderSearch } from './components/HeaderSearch'
import { SignInPage } from './pages/SignInPage'
import { FeedPage } from './pages/FeedPage'
import { AllFeedPage } from './pages/AllFeedPage'
import { CategoryHubPage } from './pages/CategoryHubPage'
import { ManageCategoriesPage } from './pages/ManageCategoriesPage'
import { IdeaDetailPage } from './pages/IdeaDetailPage'
import { NewIdeaPage } from './pages/NewIdeaPage'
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
      <CategoriesProvider>
        <SubscriptionsProvider>
          <Layout style={{ minHeight: '100vh' }}>
            <Header
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
            >
              <Link to="/" data-testid="nav-home" style={{ flexShrink: 0 }}>
                <Title level={4} style={{ color: 'white', margin: 0 }}>
                  SOCAR Tech Innovation Hub
                </Title>
              </Link>
              <HeaderSearch />
              <Space size="middle" style={{ flexShrink: 0 }}>
                <Link to="/new">
                  <Button type="primary" data-testid="nav-new-idea">
                    Yeni İdeya
                  </Button>
                </Link>
                <UserMenu user={currentUser} onSignOut={signOut} />
              </Space>
            </Header>
            <Layout>
              <CategorySidebar />
              <Content style={{ padding: 24, maxWidth: 960, margin: '0 auto', width: '100%' }}>
                <Routes>
                  <Route path="/" element={<FeedPage />} />
                  <Route path="/all" element={<AllFeedPage />} />
                  <Route path="/c/:category" element={<CategoryHubPage />} />
                  <Route path="/categories" element={<ManageCategoriesPage />} />
                  <Route path="/idea/:id" element={<IdeaDetailPage />} />
                  <Route path="/new" element={<NewIdeaPage />} />
                  <Route path="/u/:id" element={<ProfilePage />} />
                </Routes>
              </Content>
              <TagSider />
            </Layout>
          </Layout>
        </SubscriptionsProvider>
      </CategoriesProvider>
    </StoreProvider>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}

export default App
