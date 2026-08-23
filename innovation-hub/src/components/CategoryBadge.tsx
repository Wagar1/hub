import { Tag } from 'antd'
import { Link } from 'react-router-dom'
import type { Category } from '../types/category'
import { useCategories } from '../state/categories'

export function CategoryBadge({ category }: { category: Category }) {
  const { labelFor } = useCategories()
  return (
    <Link to={`/c/${category}`} data-testid={`category-badge-${category}`}>
      <Tag color="purple">{labelFor(category)}</Tag>
    </Link>
  )
}
