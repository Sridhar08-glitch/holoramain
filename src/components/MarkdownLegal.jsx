// Lightweight markdown-to-JSX renderer for long-form legal text.
// Supports #, ##, ### headings, "- " bullet lists, and plain paragraphs.
// This intentionally avoids pulling in a markdown dependency since the
// legal source files only use a small, predictable subset of syntax.
//
// Headings are stamped with ids from the shared extractHeadings() helper so
// the sticky table-of-contents sidebar (LegalPageLayout) can deep-link and
// scroll-spy into the document.

import { extractHeadings } from '../lib/legalHeadings.js'

function renderInline(text) {
  // Convert **bold** segments to <strong>, keep everything else as plain text.
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return <span key={i}>{part}</span>
  })
}

export default function MarkdownLegal({ content }) {
  const headings = extractHeadings(content)
  let headingCursor = 0
  const nextHeadingId = () => {
    const id = headings[headingCursor]?.id
    headingCursor += 1
    return id
  }

  const lines = content.split('\n')
  const blocks = []
  let listBuffer = []

  const flushList = (key) => {
    if (listBuffer.length) {
      blocks.push(
        <ul key={`ul-${key}`}>
          {listBuffer.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>
      )
      listBuffer = []
    }
  }

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim()

    if (line === '') {
      flushList(idx)
      return
    }

    if (line.startsWith('### ')) {
      flushList(idx)
      blocks.push(
        <h3 id={nextHeadingId()} key={idx}>
          {renderInline(line.slice(4))}
        </h3>
      )
      return
    }
    if (line.startsWith('## ')) {
      flushList(idx)
      blocks.push(
        <h2 id={nextHeadingId()} key={idx}>
          {renderInline(line.slice(3))}
        </h2>
      )
      return
    }
    if (line.startsWith('# ')) {
      flushList(idx)
      blocks.push(
        <h1 id={nextHeadingId()} key={idx}>
          {renderInline(line.slice(2))}
        </h1>
      )
      return
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      listBuffer.push(line.slice(2))
      return
    }

    flushList(idx)
    blocks.push(<p key={idx}>{renderInline(line)}</p>)
  })
  flushList('end')

  return <div className="prose-legal">{blocks}</div>
}
