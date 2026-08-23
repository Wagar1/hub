import DOMPurify from 'dompurify'

export function RichTextContent({ content, 'data-testid': testId }: { content: string; 'data-testid'?: string }) {
  const clean = DOMPurify.sanitize(content)
  return (
    <div
      className="rich-text-content"
      data-testid={testId}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  )
}
