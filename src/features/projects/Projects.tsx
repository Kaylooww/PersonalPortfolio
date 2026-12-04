import { useState } from 'react'
import { ArrowUpRight, FolderOpen, ImageOff } from 'lucide-react'
import { asset } from '../../content/sections'
import { projects, type Project } from '../../content/projects'

function ProjectCard({ project }: { project: Project }) {
  return <a className="project-card" href="#project-detail" data-project={project.id}>
    <div className="project-media">{project.image
      ? <img src={asset(project.image)} alt={project.imageAlt ?? ''} loading="lazy" />
      : <span><ImageOff size={22} strokeWidth={1.5} />No preview yet</span>}</div>
    <h3>{project.title}</h3><p>{project.description}</p>
    {project.tags.length > 0 && <ul className="project-tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
    <span className="project-open">View project <ArrowUpRight size={14} /></span>
  </a>
}

export function Projects() {
  const featured = projects.filter(project => project.featured)
  const [list, setList] = useState<'featured' | 'all'>(featured.length ? 'featured' : 'all')
  const shown = list === 'featured' ? featured : projects
  return <div className="projects">
    <div className="project-lists" role="group" aria-label="Project list">
      {([['featured', 'Featured'], ['all', 'All Projects']] as const).map(([id, label]) =>
        <button key={id} aria-pressed={list === id} onClick={() => setList(id)}>{label}</button>)}
    </div>
    {shown.length ? <div className="project-grid">{shown.map(project => <ProjectCard key={project.id} project={project} />)}</div>
      : <div className="project-empty"><FolderOpen strokeWidth={1.5} />
        <p>{projects.length ? 'No featured projects yet.' : 'Projects are on their way. Check back soon.'}</p>
        {projects.length > 0 && <button className="outline-button" onClick={() => setList('all')}>Show all projects</button>}</div>}
  </div>
}
