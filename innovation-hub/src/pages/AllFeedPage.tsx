import { useStore } from '../state/store'
import { IdeaListPage } from './IdeaListPage'

export function AllFeedPage() {
  const { ideas } = useStore()
  return <IdeaListPage ideas={ideas} title="Hamısı" />
}
