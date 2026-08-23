import { Avatar } from 'antd'
import { useCategories } from '../state/categories'

const PALETTE = ['#1677ff', '#52c41a', '#722ed1', '#fa8c16', '#eb2f96', '#13c2c2', '#faad14']

function colorFor(id: string): string {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  }
  return PALETTE[hash % PALETTE.length]!
}

export function CategoryIcon({ category, size = 24 }: { category: string; size?: number }) {
  const { labelFor } = useCategories()
  const label = labelFor(category)

  return (
    <Avatar size={size} style={{ backgroundColor: colorFor(category), flexShrink: 0 }}>
      {label[0]?.toUpperCase()}
    </Avatar>
  )
}
