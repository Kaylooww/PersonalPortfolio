import { useState } from 'react'
import { Milestone } from 'lucide-react'
import { journey, journeyOrder, type JourneyEntry } from '../../content/journey'

const direction = journeyOrder === 'newest-first' ? -1 : 1
// Array sort is stable, so equal starts keep the order they were written in.
export const entries = [...journey].sort((a, b) => direction * (a.start < b.start ? -1 : a.start > b.start ? 1 : 0))

// '2024-06' reads as 'Jun 2024'; a year, 'Present' or a placeholder shows as written.
const month = (value: string) => /^\d{4}-\d{2}$/.test(value)
  ? new Date(+value.slice(0, 4), +value.slice(5) - 1).toLocaleDateString('en', { month: 'short', year: 'numeric' }) : value
export const dates = (entry: JourneyEntry) => entry.end ? month(entry.start) + ' – ' + month(entry.end) : month(entry.start)

// Each entry opens on its own; several can be open at once.
export function Journey() {
  const [open, setOpen] = useState<string[]>([])
  const toggle = (id: string) => setOpen(ids => ids.includes(id) ? ids.filter(other => other !== id) : [...ids, id])
  if (!entries.length) return <div className="project-empty journey-empty"><Milestone strokeWidth={1.5} />
    <p>My journey is on its way. Check back soon.</p></div>
  return <ol className="journey">{entries.map(entry => {
    const expanded = open.includes(entry.id)
    const path = expanded ? [entry.role, entry.organization, entry.title].filter(Boolean) : [entry.title]
    return <li key={entry.id} className="journey-item">
      <button aria-expanded={expanded} aria-controls={entry.details ? 'journey-' + entry.id : undefined} onClick={() => toggle(entry.id)}>
        <span className="journey-text"><strong>{entry.kind}</strong>
          <span className="journey-path">{path.map((part, i) => <span key={i}>{part}</span>)}</span></span>
        <span className="journey-date">{dates(entry)}</span>
        <span className="journey-sign" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      {entry.details && <p id={'journey-' + entry.id} className="journey-details" hidden={!expanded}>{entry.details}</p>}
    </li>
  })}</ol>
}
