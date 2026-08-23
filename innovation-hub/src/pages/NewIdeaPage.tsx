import { useState } from 'react'
import { Button, Form, Input, Select, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../state/store'
import { useAuth } from '../auth/AuthContext'
import type { IdeaStatus } from '../types/idea'
import { STATUS_LABELS } from '../types/idea'
import type { Category } from '../types/category'
import { useCategories } from '../state/categories'
import { RichTextEditor } from '../components/RichTextEditor'

const { Title } = Typography

type FormValues = {
  title: string
  description: string
  tags: string[]
  category: Category
  status: IdeaStatus
}

const STATUS_OPTIONS = (Object.keys(STATUS_LABELS) as IdeaStatus[]).map((value) => ({
  value,
  label: STATUS_LABELS[value],
}))

export function NewIdeaPage() {
  const { addIdea } = useStore()
  const { currentUser } = useAuth()
  const { categories } = useCategories()
  const categoryOptions = categories.map((c) => ({ value: c.id, label: c.label }))
  const navigate = useNavigate()
  const [form] = Form.useForm<FormValues>()
  const [submitting, setSubmitting] = useState(false)

  const onFinish = (values: FormValues) => {
    setSubmitting(true)
    const idea = addIdea(
      {
        title: values.title,
        description: values.description,
        tags: values.tags ?? [],
        category: values.category,
        status: values.status ?? 'proposed',
      },
      currentUser?.displayName,
    )
    setSubmitting(false)
    navigate(`/idea/${idea.id}`)
  }

  return (
    <div style={{ maxWidth: 560 }}>
      <Title level={3}>Yeni İdeya</Title>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ status: 'proposed', tags: [] }}
        data-testid="new-idea-form"
      >
        <Form.Item
          name="title"
          label="Başlıq"
          rules={[{ required: true, message: 'Başlıq mütləqdir' }]}
        >
          <Input data-testid="new-idea-title" />
        </Form.Item>
        <Form.Item
          name="description"
          label="Təsvir"
          rules={[{ required: true, message: 'Təsvir mütləqdir' }]}
        >
          <RichTextEditor value="" onChange={() => {}} data-testid="new-idea-description" />
        </Form.Item>
        <Form.Item
          name="category"
          label="Kateqoriya"
          rules={[{ required: true, message: 'Kateqoriya seçilməlidir' }]}
        >
          <Select
            options={categoryOptions}
            placeholder="Kateqoriya seçin"
            data-testid="new-idea-category"
          />
        </Form.Item>
        <Form.Item name="tags" label="Teqlər">
          <Select
            mode="tags"
            placeholder="Bir və ya bir neçə teq əlavə edin"
            data-testid="new-idea-tags"
          />
        </Form.Item>
        <Form.Item name="status" label="Status">
          <Select options={STATUS_OPTIONS} data-testid="new-idea-status" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={submitting} data-testid="new-idea-submit">
            İdeyanı göndər
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}
