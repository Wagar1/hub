# PRD — Rich Post Editor

## 1. Summary
Replace the plain-text description field on the New Idea form with a Reddit-style rich content editor: formatting toolbar (bold, italic, strikethrough, link, lists, quote, inline code, code block, table), plus image insertion. Formatting applies live as you type/click — not a separate raw-syntax view. The idea detail page renders the resulting content properly formatted.

## 2. Status
**Built, and revised once already.** Shipped first as a Markdown-syntax toolbar over a plain textarea (see "Superseded approach" below), then rebuilt as a live `contentEditable` WYSIWYG editor after explicit feedback that seeing raw `**bold**` syntax while typing was confusing — see section 3.

## 3. Tech Approach
- Editor: a `contentEditable` `<div>` (`src/components/RichTextEditor.tsx`). Toolbar buttons call `document.execCommand` (`bold`, `italic`, `strikeThrough`, `insertUnorderedList`, `insertOrderedList`, `formatBlock`/`blockquote`, `createLink`) or `insertHTML` (code, code block, table, image) — formatting is visible immediately, no separate preview step.
- Code block uses a `<code class="code-block">` element, not `<pre>` — `execCommand('insertHTML')` was observed dropping a `<pre>` wrapper around block content in Chromium, so block-vs-inline styling is a CSS class instead of tag nesting.
- Image button opens a file picker; the selected image is read as a base64 data URL via `FileReader` and inserted as an `<img>`.
- Content is stored and passed around as **HTML**, not Markdown — `idea.description` now holds sanitized HTML.
- Rendering: `src/components/RichTextContent.tsx` sanitizes with `dompurify` before `dangerouslySetInnerHTML` — required since this is now user-authored HTML rendered directly, not text passed through a Markdown parser.

### Superseded approach (kept for history, not current)
The original build used a plain `<textarea>` + toolbar that inserted Markdown syntax (`**bold**`, fenced code blocks, etc.), rendered via `react-markdown` + `remark-gfm` on the detail page. Simpler to build and avoided any HTML-sanitization concern, but users saw raw markdown syntax while typing instead of live formatting, which was confusing enough to warrant the rebuild. `react-markdown`/`remark-gfm` were removed once the WYSIWYG version replaced it.

## 4. Core Features

### 4.1 Formatting Toolbar
- [x] Bold, italic, strikethrough
- [x] Inline code, code block (background-colored, no placeholder wording — an empty block just shows its styling, ready to type into)
- [x] Bullet list, numbered list
- [x] Blockquote
- [x] Link (prompts for URL, applies to the current selection)
- [x] Table (inserts a starter table, editable in place)

### 4.2 Image Insertion
- [x] Toolbar button opens a file picker (image types only)
- [x] Selected image is embedded as an `<img>` with a data URL `src`
- [ ] No file size validation in this phase — acceptable for a mock/demo; flag as a real limitation if this goes further (data URLs bloat the in-memory idea content)

### 4.3 Rendering
- [x] Idea detail page renders `description` as sanitized, formatted HTML (headings, bold/italic, lists, tables, code blocks, images at a reasonable max width)
- [x] Rendered output stays within the existing corporate/professional visual style

## 5. Non-Goals (for now)
- No video embeds, polls, or GIF picker.
- No real image hosting/CDN — images are embedded directly as data URLs, consistent with this app having no backend yet.
- No autosave/drafts.
- Comments stay plain text for now — rich content is scoped to idea descriptions only in this phase.

## 6. Data Model
- No schema change — `Idea.description` stays a `string`; it now contains sanitized HTML instead of Markdown or plain prose. Existing seed idea descriptions are plain text with no markup, which renders identically either way, so no migration was needed.

## 7. Acceptance Criteria
- Acceptance criteria is that all E2E tests pass — Playwright coverage in `ralph/playwright_tests` covers: each toolbar button formats live/inserts the expected element, image insertion embeds a data URL `<img>`, the code-block button produces no placeholder text, and the detail page renders bold/table/etc. as real HTML elements (not raw markup).
