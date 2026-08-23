import { Link } from 'react-router-dom'
import { findMockUserByDisplayName } from '../auth/mockUsers'

export function AuthorLink({ author }: { author: string }) {
  const user = findMockUserByDisplayName(author)

  if (!user) {
    return <>{author}</>
  }

  return (
    <Link to={`/u/${user.id}`} data-testid={`author-link-${user.id}`}>
      {author}
    </Link>
  )
}
