// Shared heading-parsing helpers for the legal document reading experience.
// MarkdownLegal uses the same ordered list to stamp ids onto rendered
// headings, and LegalPageLayout uses it to build the sticky table of
// contents — keeping the two perfectly in sync without duplicating parsing.

export function slugify(text) {
  return (
    text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 60) || 'section'
  )
}

// Returns an ordered array of { level, text, id } for every #, ## and ###
// heading in the document, with de-duplicated, stable ids.
export function extractHeadings(content) {
  const lines = content.split('\n')
  const headings = []
  const seen = new Map()

  lines.forEach((raw) => {
    const line = raw.trim()
    const match = /^(#{1,3})\s+(.*)$/.exec(line)
    if (!match) return
    const level = match[1].length
    const text = match[2].replace(/\*\*/g, '').trim()
    const base = slugify(text)
    const count = seen.get(base) || 0
    seen.set(base, count + 1)
    const id = count === 0 ? base : `${base}-${count}`
    headings.push({ level, text, id })
  })

  return headings
}

// Builds a readable table of contents from the top-level (#) headings,
// skipping the leading title/company-name lines that repeat the page title.
export function tocFromHeadings(headings, pageTitle = '') {
  const isTitleNoise = (text) => {
    const upper = text.toUpperCase()
    return upper === pageTitle.toUpperCase() || /^HOLORA/.test(upper)
  }

  const topLevel = headings.filter((h) => h.level === 1)
  let cut = 0
  while (cut < topLevel.length && cut < 4 && isTitleNoise(topLevel[cut].text)) {
    cut += 1
  }
  return topLevel.slice(cut)
}
