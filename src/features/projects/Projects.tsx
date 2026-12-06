import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, FolderOpen, ImageOff, Search, X } from 'lucide-react'
import { asset } from '../../content/sections'
import { projects, type Project } from '../../content/projects'
import { ProjectDetail } from './ProjectDetail'
import { usePreferences } from '../settings/preferences'

const featured = projects.filter(project => project.featured)
const categories = [...new Set(projects.map(project => project.category))]
const initial = featured.length ? 'featured' : 'all'

// A card with a video previews it, muted, while hovered or focused; leaving removes the video, which stops it.
// The still stays underneath, and reduced motion keeps only the still.
export function ProjectCard({ project }: { project: Project }) {
  const { reducedMotion } = usePreferences()
  const [preview, setPreview] = useState(false)
  const timer = useRef(0)
  const eligible = !!project.video && !reducedMotion
  // A short pause on hover so moving the pointer across the grid doesn't start every video.
  const start = (delay: number) => { if (!eligible) return; clearTimeout(timer.current); timer.current = window.setTimeout(() => setPreview(true), delay) }
  const end = () => { clearTimeout(timer.current); setPreview(false) }
  useEffect(() => () => clearTimeout(timer.current), [])
  return <a className="project-card" href={'#project-detail/' + project.id} data-project={project.id}
    onPointerEnter={event => { if (event.pointerType === 'mouse') start(200) }} onPointerLeave={end} onFocus={() => start(0)} onBlur={end}>
    <div className="project-media">{project.image
      ? <img src={asset(project.image)} alt={project.imageAlt ?? ''} loading="lazy" />
      : <span><ImageOff size={22} strokeWidth={1.5} />No preview yet</span>}
      {preview && eligible && <video src={asset(project.video!)} muted loop playsInline autoPlay aria-hidden="true" />}</div>
    <h3>{project.title}</h3><p>{project.description}</p>
    {project.tags.length > 0 && <ul className="project-tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
    <span className="project-open">View project <ArrowUpRight size={14} /></span>
  </a>
}

// `open` is undefined for the explorer, a project id for its details, or '' for the first featured project.
export function Projects({ open, children }: { open?: string; children: ReactNode }) {
  const [list, setList] = useState<string>(initial)   // 'featured', 'all' or a category
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const inList = list === 'featured' ? featured : list === 'all' ? projects : projects.filter(project => project.category === list)
  const shown = inList.filter(project => [project.title, project.description, project.category, ...project.tags]
    .some(text => text.toLowerCase().includes(term)))
  const filtered = term !== '' || list !== initial
  const reset = () => { setQuery(''); setList(initial) }
  const where = list === 'featured' ? 'featured projects' : list === 'all' ? 'projects' : `${list} projects`
  const detail = open === undefined ? undefined : open ? projects.find(project => project.id === open) : featured[0] ?? projects[0]
  const lastOpened = useRef<string>(undefined)
  useEffect(() => {
    const id = lastOpened.current
    lastOpened.current = detail?.id
    // Back from a project: refocus its card once the window has focused its own body.
    if (open === undefined && id) requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(`.project-card[data-project="${CSS.escape(id)}"]`)?.focus())
  }, [open])
  if (open !== undefined) return <ProjectDetail key={detail?.id} project={detail} />
  return <div className="projects">
    <div className="projects-head">{children}
      <label className="project-search"><Search size={17} strokeWidth={1.75} aria-hidden="true" />
        <input type="search" placeholder="Search projects…" aria-label="Search projects" value={query}
          onChange={event => setQuery(event.target.value)}
          // Escape clears a typed search first instead of closing the window.
          onKeyDown={event => { if (event.key === 'Escape' && query) { event.preventDefault(); setQuery('') } }} />
      </label>
    </div>
    <div className="project-lists" role="group" aria-label="Project filters">
      {[['featured', 'Featured'], ['all', 'All Projects'], ...categories.map(category => [category, category])].map(([id, label]) =>
        <button key={id} aria-pressed={list === id} onClick={() => setList(id)}>{label}</button>)}
      {filtered && <button className="project-reset" onClick={reset}><X size={14} />Clear filters</button>}
    </div>
    <p className="visually-hidden" role="status">{shown.length} {shown.length === 1 ? 'project' : 'projects'} shown</p>
    {shown.length ? <div className="project-grid">{shown.map(project => <ProjectCard key={project.id} project={project} />)}</div>
      : <div className="project-empty"><FolderOpen strokeWidth={1.5} />
        <p>{!projects.length ? 'Projects are on their way. Check back soon.'
          : term ? `No ${where} match “${query.trim()}”.` : 'No featured projects yet.'}</p>
        {projects.length > 0 && <button className="outline-button" onClick={reset}>{term ? 'Clear filters' : 'Show all projects'}</button>}</div>}
  </div>
}
