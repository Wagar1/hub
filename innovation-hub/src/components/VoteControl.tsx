import { Button, Space } from 'antd'
import { CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons'

type VoteControlProps = {
  votes: number
  onUpvote: () => void
  onDownvote: () => void
  testIdPrefix: string
}

export function VoteControl({ votes, onUpvote, onDownvote, testIdPrefix }: VoteControlProps) {
  return (
    <Space direction="vertical" align="center" size={0}>
      <Button
        type="text"
        size="small"
        icon={<CaretUpOutlined />}
        onClick={onUpvote}
        data-testid={`${testIdPrefix}-upvote`}
        aria-label="Upvote"
      />
      <span data-testid={`${testIdPrefix}-votes`}>{votes}</span>
      <Button
        type="text"
        size="small"
        icon={<CaretDownOutlined />}
        onClick={onDownvote}
        data-testid={`${testIdPrefix}-downvote`}
        aria-label="Downvote"
      />
    </Space>
  )
}
