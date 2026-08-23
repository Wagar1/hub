import { useEffect, useRef } from 'react'
import { Button, Divider, Space } from 'antd'
import {
  BoldOutlined,
  ItalicOutlined,
  StrikethroughOutlined,
  CodeOutlined,
  UnorderedListOutlined,
  OrderedListOutlined,
  LinkOutlined,
  TableOutlined,
  PictureOutlined,
} from '@ant-design/icons'

type RichTextEditorProps = {
  value: string
  onChange: (value: string) => void
  'data-testid'?: string
}

const TABLE_HTML =
  '<table><tbody>' +
  '<tr><td>Məlumat</td><td>Məlumat</td></tr>' +
  '<tr><td>Məlumat</td><td>Məlumat</td></tr>' +
  '</tbody></table><p><br></p>'

const toolbarButtonStyle = { color: 'rgba(0, 0, 0, 0.65)' }

export function RichTextEditor({
  value: rawValue,
  onChange,
  'data-testid': testId,
}: RichTextEditorProps) {
  const value = rawValue ?? ''
  const editorRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Keep the DOM in sync when the value changes from outside (e.g. form reset)
  // without clobbering the cursor while the user is actively typing.
  useEffect(() => {
    const el = editorRef.current
    if (el && el.innerHTML !== value && document.activeElement !== el) {
      el.innerHTML = value
    }
  }, [value])

  const emitChange = () => {
    if (editorRef.current) onChange(editorRef.current.innerHTML)
  }

  const focusEditor = () => editorRef.current?.focus()

  const exec = (command: string, arg?: string) => {
    focusEditor()
    document.execCommand(command, false, arg)
    emitChange()
  }

  const insertHtml = (html: string) => {
    focusEditor()
    document.execCommand('insertHTML', false, html)
    emitChange()
  }

  const insertLink = () => {
    const url = window.prompt('Link URL')
    if (!url) return
    exec('createLink', url)
  }

  const wrapSelectionInTag = (tag: 'code' | 'pre') => {
    focusEditor()
    const selection = window.getSelection()
    const text = selection?.toString()
    // No placeholder wording — an empty block just shows its background color,
    // ready to type into (a zero-width space keeps it from collapsing to nothing).
    const content = text ? escapeHtml(text) : '&#8203;'
    // execCommand('insertHTML') can drop a <pre> wrapper around block content in
    // Chromium, so block-vs-inline is a CSS class on <code>, not <pre> nesting.
    const html =
      tag === 'code'
        ? `<code>${content}</code>`
        : `<code class="code-block">${content}</code><p><br></p>`
    insertHtml(html)
  }

  const handleImageFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      insertHtml(`<img src="${reader.result}" alt="${escapeHtml(file.name)}" />`)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div
      style={{
        border: '1px solid #d9d9d9',
        borderRadius: 8,
        overflow: 'hidden',
      }}
    >
      <div
        ref={editorRef}
        contentEditable
        onInput={emitChange}
        onBlur={emitChange}
        data-testid={testId}
        data-placeholder="İdeyanızı yazın..."
        className="rich-text-editor"
        style={{
          minHeight: 168,
          padding: '12px 14px',
          fontFamily: 'inherit',
          fontSize: 14,
          lineHeight: 1.6,
          outline: 'none',
          overflowY: 'auto',
        }}
        suppressContentEditableWarning
      />
      <Space
        size={2}
        wrap
        style={{
          padding: '4px 8px',
          borderTop: '1px solid #f0f0f0',
          background: '#fafafa',
        }}
        data-testid={testId ? `${testId}-toolbar` : undefined}
      >
        <Button type="text" size="small" style={toolbarButtonStyle} icon={<LinkOutlined />} onClick={insertLink} data-testid="rte-link" />
        <Button
          type="text"
          size="small"
          style={toolbarButtonStyle}
          icon={<PictureOutlined />}
          onClick={() => fileInputRef.current?.click()}
          data-testid="rte-image"
        />
        <Divider type="vertical" style={{ margin: '0 2px' }} />
        <Button type="text" size="small" style={toolbarButtonStyle} icon={<BoldOutlined />} onClick={() => exec('bold')} data-testid="rte-bold" />
        <Button type="text" size="small" style={toolbarButtonStyle} icon={<ItalicOutlined />} onClick={() => exec('italic')} data-testid="rte-italic" />
        <Button
          type="text"
          size="small"
          style={toolbarButtonStyle}
          icon={<StrikethroughOutlined />}
          onClick={() => exec('strikeThrough')}
          data-testid="rte-strikethrough"
        />
        <Divider type="vertical" style={{ margin: '0 2px' }} />
        <Button
          type="text"
          size="small"
          style={toolbarButtonStyle}
          icon={<UnorderedListOutlined />}
          onClick={() => exec('insertUnorderedList')}
          data-testid="rte-bullet-list"
        />
        <Button
          type="text"
          size="small"
          style={toolbarButtonStyle}
          icon={<OrderedListOutlined />}
          onClick={() => exec('insertOrderedList')}
          data-testid="rte-numbered-list"
        />
        <Button
          type="text"
          size="small"
          style={{ ...toolbarButtonStyle, fontWeight: 700 }}
          onClick={() => exec('formatBlock', 'blockquote')}
          data-testid="rte-quote"
        >
          "
        </Button>
        <Divider type="vertical" style={{ margin: '0 2px' }} />
        <Button
          type="text"
          size="small"
          style={toolbarButtonStyle}
          icon={<CodeOutlined />}
          onClick={() => wrapSelectionInTag('code')}
          data-testid="rte-inline-code"
        />
        <Button
          type="text"
          size="small"
          style={{ ...toolbarButtonStyle, fontFamily: 'ui-monospace, Consolas, monospace' }}
          onClick={() => wrapSelectionInTag('pre')}
          data-testid="rte-code-block"
        >
          {'</>'}
        </Button>
        <Button
          type="text"
          size="small"
          style={toolbarButtonStyle}
          icon={<TableOutlined />}
          onClick={() => insertHtml(TABLE_HTML)}
          data-testid="rte-table"
        />
      </Space>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        data-testid="rte-image-input"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleImageFile(file)
          e.target.value = ''
        }}
      />
    </div>
  )
}

function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}
