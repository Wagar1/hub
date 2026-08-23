import { useState } from 'react'
import { Form, Input, Modal, Radio, Space, Typography } from 'antd'
import { GlobalOutlined, EyeOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useCategories, type Visibility } from '../state/categories'
import { useAuth } from '../auth/AuthContext'

const { TextArea } = Input
const { Text } = Typography

const VISIBILITY_OPTIONS: { value: Visibility; icon: React.ReactNode; label: string; hint: string }[] = [
  {
    value: 'public',
    icon: <GlobalOutlined />,
    label: 'Açıq',
    hint: 'Hər kəs baxa, ideya paylaşa və şərh yaza bilər',
  },
  {
    value: 'restricted',
    icon: <EyeOutlined />,
    label: 'Məhdud',
    hint: 'Hər kəs baxa bilər, yalnız təsdiqlənmiş istifadəçilər paylaşa bilər',
  },
  {
    value: 'private',
    icon: <LockOutlined />,
    label: 'Şəxsi',
    hint: 'Yalnız təsdiqlənmiş istifadəçilər baxa və paylaşa bilər',
  },
]

type CreateCategoryModalProps = {
  open: boolean
  onClose: () => void
}

export function CreateCategoryModal({ open, onClose }: CreateCategoryModalProps) {
  const { addCategory } = useCategories()
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  const [label, setLabel] = useState('')
  const [description, setDescription] = useState('')
  const [visibility, setVisibility] = useState<Visibility>('public')

  const canSubmit = label.trim().length > 0 && description.trim().length > 0

  const reset = () => {
    setLabel('')
    setDescription('')
    setVisibility('public')
  }

  const handleOk = () => {
    if (!canSubmit) return
    const id = addCategory(label, description, visibility, currentUser?.displayName)
    reset()
    onClose()
    if (id) {
      navigate(`/c/${id}`)
    }
  }

  const handleCancel = () => {
    reset()
    onClose()
  }

  return (
    <Modal
      title="Yeni kateqoriya yarat"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Yarat"
      cancelText="İmtina"
      okButtonProps={{ disabled: !canSubmit, 'data-testid': 'create-category-submit' }}
      data-testid="create-category-modal"
    >
      <Form layout="vertical">
        <Form.Item label="Kateqoriya adı" required>
          <Input
            placeholder="Məsələn: Təhlükəsizlik"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            data-testid="create-category-name"
            autoFocus
          />
        </Form.Item>
        <Form.Item label="Təsvir" required>
          <TextArea
            placeholder="Bu kateqoriya hansı ideyalar üçündür?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            data-testid="create-category-description"
          />
        </Form.Item>
        <Form.Item label="Bu hansı növ kateqoriyadır?">
          <Radio.Group
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
            style={{ width: '100%' }}
            data-testid="create-category-visibility"
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              {VISIBILITY_OPTIONS.map((option) => (
                <Radio
                  key={option.value}
                  value={option.value}
                  style={{ width: '100%' }}
                  data-testid={`create-category-visibility-${option.value}`}
                >
                  <Space>
                    {option.icon}
                    <span>
                      <div>{option.label}</div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {option.hint}
                      </Text>
                    </span>
                  </Space>
                </Radio>
              ))}
            </Space>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}
