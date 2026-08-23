import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Alert, Button } from 'antd'
import { useStore } from '../state/store'
import { useSubscriptions } from '../state/subscriptions'
import { useCategories } from '../state/categories'
import { IdeaListPage } from './IdeaListPage'

export function CategoryHubPage() {
  const { category } = useParams<{ category: string }>()
  const { ideas } = useStore()
  const { isSubscribed, toggle } = useSubscriptions()
  const { exists, labelFor } = useCategories()

  const visibleIdeas = useMemo(
    () => ideas.filter((idea) => idea.category === category),
    [ideas, category],
  )

  if (!category || !exists(category)) {
    return <Alert type="warning" message="Kateqoriya tapılmadı" data-testid="category-not-found" />
  }

  const subscribed = isSubscribed(category)

  return (
    <IdeaListPage
      ideas={visibleIdeas}
      title={labelFor(category)}
      extra={
        <Button
          type={subscribed ? 'default' : 'primary'}
          onClick={() => toggle(category)}
          data-testid="subscribe-toggle"
        >
          {subscribed ? 'Ayrıl' : 'Qoşul'}
        </Button>
      }
    />
  )
}
