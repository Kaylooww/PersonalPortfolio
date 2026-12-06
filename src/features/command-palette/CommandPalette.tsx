import { useEffect, useRef, useState, type ComponentType } from 'react'
import { BriefcaseBusiness, CornerDownLeft, Download, Folder, FolderCode, Layers3, Mail, Menu, Search, Send, SquareTerminal, Trophy } from 'lucide-react'
import { asset } from '../../content/sections'
import { projects } from '../../content/projects'
import { email, resume } from '../contact/Contact'

type Icon = ComponentType<{ size?: number; strokeWidth?: number }>
interface Item { id: string; label: string; icon: Icon; go: () => void; keywords?: string }

const open = (hash: string) => () => { location.hash = hash }
const download = () => {
  Object.assign(document.createElement('a'), { href: asset(resume), download: '' }).click()
  location.hash = '#home'
}
// Everything is local: apps, each project, and the résumé and email only when they are configured.
const items: Item[] = [
  { id: 'projects', label: 'Go to Projects', icon: FolderCode, go: open('#projects') },
  { id: 'about', label: 'Go to About Me', icon: Folder, go: open('#about'), keywords: 'profile' },
  { id: 'skills', label: 'Go to Skills', icon: Layers3, go: open('#skills'), keywords: 'technologies' },
  { id: 'experience', label: 'Go to Experience', icon: BriefcaseBusiness, go: open('#experience'), keywords: 'journey education work' },
  { id: 'achievements', label: 'Go to Achievements', icon: Trophy, go: open('#achievements'), keywords: 'certifications' },
  { id: 'contact', label: 'Go to Contact', icon: Send, go: open('#contact'), keywords: 'email github linkedin' },
  ...(resume ? [{ id: 'resume', label: 'Download résumé', icon: Download, go: download, keywords: 'resume cv' }] : []),
  ...(email ? [{ id: 'email', label: 'Email ' + email, icon: Mail, go: () => { location.href = 'mailto:' + email }, keywords: 'contact' }] : []),
  { id: 'search', label: 'Search projects', icon: Search, go: open('#projects') },
  { id: 'quick-view', label: 'Open Quick View', icon: Menu, go: open('#quick-view'), keywords: 'overview recruiter' },
  { id: 'terminal', label: 'Open Terminal', icon: SquareTerminal, go: open('#terminal') },
  ...projects.map(project => ({ id: 'project-' + project.id, label: 'Project: ' + project.title, icon: FolderCode,
    go: open('#project-detail/' + project.id), keywords: [project.description, project.category, ...project.tags].join(' ') })),
]

export function CommandPalette() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  // The window focuses its own body when it opens; take focus back on the next frame.
  useEffect(() => { requestAnimationFrame(() => input.current?.focus()) }, [])
  const term = query.trim().toLowerCase()
  const shown = items.filter(item => (item.label + ' ' + (item.keywords ?? '')).toLowerCase().includes(term))
  const current = shown[Math.min(active, shown.length - 1)]
  useEffect(() => { document.getElementById('palette-' + current?.id)?.scrollIntoView({ block: 'nearest' }) }, [current])
  const move = (step: number) => setActive(index => (Math.min(index, shown.length - 1) + step + shown.length) % shown.length)
  return <div className="palette">
    <div className="palette-search"><Search size={22} strokeWidth={1.75} aria-hidden="true" />
      <input ref={input} role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list"
        aria-activedescendant={current ? 'palette-' + current.id : undefined} aria-label="Search apps, projects and actions"
        placeholder="Search or type a command…" value={query} autoComplete="off" spellCheck={false}
        onChange={event => { setQuery(event.target.value); setActive(0) }}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); if (shown.length) move(event.key === 'ArrowDown' ? 1 : -1) }
          else if (event.key === 'Enter') { event.preventDefault(); current?.go() }
        }} />
      <kbd aria-hidden="true">⌘ K</kbd></div>
    <ul id="palette-list" role="listbox" aria-label="Results">{shown.map(item => <li key={item.id} id={'palette-' + item.id} role="option"
      aria-selected={item === current} onClick={item.go} onMouseMove={() => setActive(shown.indexOf(item))}>
      <item.icon size={18} strokeWidth={1.75} />{item.label}{item === current && <CornerDownLeft size={13} aria-hidden="true" />}</li>)}</ul>
    <p className="palette-empty" role="status">{shown.length ? '' : `No results for “${query.trim()}”. Try a section name such as projects or contact.`}</p>
    <p className="palette-keys" aria-hidden="true"><span>↑ ↓ Navigate</span><span>↵ Select</span><span>Esc Close</span></p>
  </div>
}
