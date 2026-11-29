function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]!)
}

function inline(value: string): string {
  let html = escapeHtml(value)
  html = html.replace(/(\[PLACEHOLDER[^\]]*\])/g, '<mark class="legal-placeholder">$1</mark>')
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>')
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    const safeHref = href.startsWith('/') || href.startsWith('https://') || href.startsWith('mailto:') ? href : '#'
    const target = safeHref.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : ''
    return `<a href="${safeHref}"${target}>${label}</a>`
  })
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  return html
}

function slug(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
}

export interface LegalDocument {
  title: string
  version: string
  effectiveDate: string
  lastUpdated: string
  html: string
}

export function renderLegalMarkdown(source: string): LegalDocument {
  const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n/)
  const field = (name: string, fallback: string) =>
    frontmatter?.[1].match(new RegExp(`^${name}:\\s*["']?([^\\r\\n"']+)`, 'm'))?.[1] ?? fallback
  const body = source.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '')
  const lines = body.split(/\r?\n/)
  const output: string[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }

    if (line.startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].startsWith('|')) {
        const cells = lines[i].split('|').slice(1, -1).map((cell) => cell.trim())
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(cells)
        i++
      }
      if (rows.length) {
        const [header, ...data] = rows
        output.push(`<div class="legal-table-wrap" tabindex="0"><table><thead><tr>${header.map((cell) => `<th scope="col">${inline(cell)}</th>`).join('')}</tr></thead><tbody>${data.map((row) => `<tr>${header.map((_cell, index) => `<td>${inline(row[index] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
      }
      continue
    }

    if (line.startsWith('>')) {
      const quote: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) quote.push(lines[i++].replace(/^> ?/, ''))
      const content = quote.join('\n')
      const quoteLines = content.split('\n')
      const label = quoteLines.find((part) => part.startsWith('## '))?.slice(3) ?? 'Summary'
      const bullets = quoteLines.flatMap((part) => {
        const item = part.match(/^\s*-\s+(.*)$/)
        return item ? [`<li>${inline(item[1])}</li>`] : []
      })
      output.push(`<aside class="legal-summary" aria-label="${escapeHtml(label)}"><h2 id="the-short-version">${inline(label)}</h2><ul>${bullets.join('')}</ul></aside>`)
      continue
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/)
    if (heading) {
      const level = heading[1].length
      const text = heading[2].replace(/\s*\{#([^}]+)\}\s*$/, '')
      const id = slug(text)
      if (level === 1) { i++; continue }
      else output.push(`<h${level} id="${id}"><a class="legal-heading-link" href="#${id}" aria-label="Link to ${escapeHtml(text)}">#</a>${inline(text)}</h${level}>`)
      i++
      continue
    }

    if (/^\s*-\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) items.push(`<li>${inline(lines[i++].replace(/^\s*-\s+/, ''))}</li>`)
      output.push(`<ul>${items.join('')}</ul>`)
      continue
    }

    const paragraph: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|>\s?|\||\s*-\s+)/.test(lines[i])) paragraph.push(lines[i++])
    if (paragraph.length) output.push(`<p>${paragraph.map(inline).join(' ')}</p>`)
  }

  const title = body.match(/^#\s+(.+)$/m)?.[1] ?? 'Legal information'
  return {
    title,
    version: field('version', '1.0'),
    effectiveDate: field('effectiveDate', '[PLACEHOLDER: confirm effective date]'),
    lastUpdated: field('lastUpdated', '[PLACEHOLDER: confirm last updated date]'),
    html: output.join('\n'),
  }
}
