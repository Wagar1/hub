import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../state/store'
import { useSubscriptions } from '../state/subscriptions'
import { IdeaListPage } from './IdeaListPage'

export function FeedPage() {
  const { ideas } = useStore()
  const { subscribed } = useSubscriptions()

  const hasSubscriptions = subscribed.size > 0
  const visibleIdeas = useMemo(
    () => (hasSubscriptions ? ideas.filter((idea) => subscribed.has(idea.category)) : ideas),
    [ideas, subscribed, hasSubscriptions],
  )

  return (
    <IdeaListPage
      ideas={visibleIdeas}
      title={hasSubscriptions ? 'Əsas' : 'Bütün ideyalar'}
      extra={<Link to="/all">Hamısı</Link>}
    />
  )
}
