import { useMemo, useState } from 'react'
import { Button, Input, List, Space, Typography } from 'antd'
import type { Comment } from '../types/idea'
import { useStore } from '../state/store'
import { buildTree } from '../state/commentTree'
import { useAuth } from '../auth/AuthContext'
import { VoteControl } from './VoteControl'
import { AuthorLink } from './AuthorLink'

const { Text, Paragraph } = Typography

function CommentNode({
  comment,
  byParent,
  depth,
}: {
  comment: Comment
  byParent: Map<string | null, Comment[]>
  depth: number
}) {
  const { voteComment, addComment } = useStore()
  const { currentUser } = useAuth()
  const [replying, setReplying] = useState(false)
  const [replyText, setReplyText] = useState('')
  const children = byParent.get(comment.id) ?? []

  const submitReply = () => {
    if (!replyText.trim()) return
    addComment(comment.ideaId, comment.id, replyText.trim(), currentUser?.displayName)
    setReplyText('')
    setReplying(false)
  }

  return (
    <div
      data-testid={`comment-${comment.id}`}
      style={{ marginLeft: depth * 24, marginTop: 12 }}
    >
      <Space align="start">
        <VoteControl
          votes={comment.votes}
          onUpvote={() => voteComment(comment.id, 1)}
          onDownvote={() => voteComment(comment.id, -1)}
          testIdPrefix={`comment-${comment.id}`}
        />
        <div>
          <Text strong>
            <AuthorLink author={comment.author} />
          </Text>
          <Paragraph style={{ marginBottom: 4 }}>{comment.body}</Paragraph>
          <Button
            type="link"
            size="small"
            style={{ paddingLeft: 0 }}
            onClick={() => setReplying((v) => !v)}
            data-testid={`comment-${comment.id}-reply-toggle`}
          >
            Cavabla
          </Button>
          {replying && (
            <Space.Compact style={{ display: 'flex', maxWidth: 480, marginTop: 4 }}>
              <Input
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Cavab yazın..."
                data-testid={`comment-${comment.id}-reply-input`}
                onPressEnter={submitReply}
              />
              <Button type="primary" onClick={submitReply} data-testid={`comment-${comment.id}-reply-submit`}>
                Cavabla
              </Button>
            </Space.Compact>
          )}
        </div>
      </Space>
      {children.map((child) => (
        <CommentNode key={child.id} comment={child} byParent={byParent} depth={depth + 1} />
      ))}
    </div>
  )
}

export function CommentThread({ ideaId }: { ideaId: string }) {
  const { comments, addComment } = useStore()
  const { currentUser } = useAuth()
  const [text, setText] = useState('')

  const ideaComments = useMemo(
    () => comments.filter((c) => c.ideaId === ideaId),
    [comments, ideaId],
  )
  const byParent = useMemo(() => buildTree(ideaComments), [ideaComments])
  const topLevel = byParent.get(null) ?? []

  const submitTopLevel = () => {
    if (!text.trim()) return
    addComment(ideaId, null, text.trim(), currentUser?.displayName)
    setText('')
  }

  return (
    <div>
      <Space.Compact style={{ display: 'flex', maxWidth: 560 }}>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Şərh yazın..."
          data-testid="new-comment-input"
          onPressEnter={submitTopLevel}
        />
        <Button type="primary" onClick={submitTopLevel} data-testid="new-comment-submit">
          Şərh et
        </Button>
      </Space.Compact>
      <List
        dataSource={topLevel}
        locale={{ emptyText: 'Hələ şərh yoxdur' }}
        renderItem={(comment) => (
          <CommentNode key={comment.id} comment={comment} byParent={byParent} depth={0} />
        )}
        split={false}
      />
    </div>
  )
}
