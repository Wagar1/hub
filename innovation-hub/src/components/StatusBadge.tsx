import { Tag } from 'antd'
import type { IdeaStatus } from '../types/idea'
import { STATUS_COLORS, STATUS_LABELS } from '../types/idea'

export function StatusBadge({ status }: { status: IdeaStatus }) {
  return <Tag color={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Tag>
}
