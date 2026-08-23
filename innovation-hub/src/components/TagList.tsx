import { Tag } from 'antd'

type TagListProps = {
  tags: string[]
  activeTag?: string | null
  onTagClick?: (tag: string) => void
}

export function TagList({ tags, activeTag, onTagClick }: TagListProps) {
  return (
    <>
      {tags.map((tag) => (
        <Tag
          key={tag}
          color={activeTag === tag ? 'processing' : undefined}
          onClick={onTagClick ? () => onTagClick(tag) : undefined}
          style={onTagClick ? { cursor: 'pointer' } : undefined}
        >
          {tag}
        </Tag>
      ))}
    </>
  )
}
