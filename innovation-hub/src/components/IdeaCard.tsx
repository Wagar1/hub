import { Card, Space, Typography } from 'antd'
import { CommentOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import type { Idea } from '../types/idea'
import { useStore } from '../state/store'
import { VoteControl } from './VoteControl'
import { StatusBadge } from './StatusBadge'
import { CategoryBadge } from './CategoryBadge'
import { TagList } from './TagList'
import { AuthorLink } from './AuthorLink'

const { Text, Title } = Typography

type IdeaCardProps = {
  idea: Idea
  onTagClick?: (tag: string) => void
}

export function IdeaCard({ idea, onTagClick }: IdeaCardProps) {
  const { voteIdea } = useStore()

  return (
    <Card data-testid={`idea-card-${idea.id}`} style={{ marginBottom: 12 }}>
      <Space align="start" size="middle">
        <VoteControl
          votes={idea.votes}
          onUpvote={() => voteIdea(idea.id, 1)}
          onDownvote={() => voteIdea(idea.id, -1)}
          testIdPrefix={`idea-${idea.id}`}
        />
        <div>
          <Title level={4} style={{ marginTop: 0, marginBottom: 4 }}>
            <Link to={`/idea/${idea.id}`} data-testid={`idea-${idea.id}-title-link`}>
              {idea.title}
            </Link>
          </Title>
          <Space size={4} style={{ marginBottom: 8 }}>
            <CategoryBadge category={idea.category} />
            <StatusBadge status={idea.status} />
            <TagList tags={idea.tags} onTagClick={onTagClick} />
          </Space>
          <div>
            <Text type="secondary" data-testid={`idea-${idea.id}-meta`}>
              <AuthorLink author={idea.author} /> · {new Date(idea.createdAt).toLocaleDateString()} ·{' '}
              <CommentOutlined /> {idea.commentCount}
            </Text>
          </div>
        </div>
      </Space>
    </Card>
  )
}
