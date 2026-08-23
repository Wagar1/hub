import { Link, useParams } from 'react-router-dom'
import { Alert, Card, Space, Typography } from 'antd'
import { useStore } from '../state/store'
import { VoteControl } from '../components/VoteControl'
import { StatusBadge } from '../components/StatusBadge'
import { CategoryBadge } from '../components/CategoryBadge'
import { TagList } from '../components/TagList'
import { CommentThread } from '../components/CommentThread'
import { AuthorLink } from '../components/AuthorLink'
import { RichTextContent } from '../components/RichTextContent'

const { Title, Text } = Typography

export function IdeaDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { ideas, voteIdea } = useStore()
  const idea = ideas.find((i) => i.id === id)

  if (!idea) {
    return (
      <Alert
        type="warning"
        message="İdeya tapılmadı"
        description={<Link to="/">Lentə qayıt</Link>}
      />
    )
  }

  return (
    <div data-testid="idea-detail">
      <Card>
        <Space align="start" size="middle">
          <VoteControl
            votes={idea.votes}
            onUpvote={() => voteIdea(idea.id, 1)}
            onDownvote={() => voteIdea(idea.id, -1)}
            testIdPrefix={`idea-${idea.id}`}
          />
          <div>
            <Title level={3} style={{ marginTop: 0 }} data-testid="idea-detail-title">
              {idea.title}
            </Title>
            <Space size={4} style={{ marginBottom: 12 }}>
              <CategoryBadge category={idea.category} />
              <StatusBadge status={idea.status} />
              <TagList tags={idea.tags} />
            </Space>
            <RichTextContent content={idea.description} data-testid="idea-detail-description" />
            <Text type="secondary">
              <AuthorLink author={idea.author} />
            </Text>
          </div>
        </Space>
      </Card>

      <Title level={4} style={{ marginTop: 24 }}>
        Şərhlər
      </Title>
      <CommentThread ideaId={idea.id} />
    </div>
  )
}
