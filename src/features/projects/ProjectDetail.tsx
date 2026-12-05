import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, FolderOpen, ImageOff, Video } from 'lucide-react'
import { asset } from '../../content/sections'
import { projects, type Project } from '../../content/projects'

function Action({ label, url, primary = false }: { label: string; url: string; primary?: boolean }) {
  return url ? <a className={primary ? 'primary' : 'secondary'} href={url} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={15} /></a>
    : <span className="detail-pending">{label} · not linked yet</span>
}

export function ProjectDetail({ project }: { project?: Project }) {
  const [media, setMedia] = useState<'screenshot' | 'video'>('screenshot')
  const back = <a className="secondary detail-back" href="#projects"><ArrowLeft size={16} />Projects</a>
  if (!project) return <div className="project-detail">{back}<div className="project-empty"><FolderOpen strokeWidth={1.5} />
    <p>{projects.length ? 'This project isn’t in the collection.' : 'Projects are on their way. Check back soon.'}</p></div></div>
  const slot = media === 'video'
    ? project.video ? <video src={asset(project.video)} controls preload="metadata" poster={project.image && asset(project.image)} />
      : <span><Video size={24} strokeWidth={1.5} />Video coming soon</span>
    : project.image ? <img src={asset(project.image)} alt={project.imageAlt ?? ''} />
      : <span><ImageOff size={24} strokeWidth={1.5} />Screenshot coming soon</span>
  return <div className="project-detail" data-project={project.id}>{back}
    <div className="detail-layout">
      <div>
        <h2>{project.title}</h2>
        <p className="eyebrow">Project overview</p><p className="detail-overview">{project.description}</p>
        <dl className="detail-facts">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          {project.tags.length > 0 && <div><dt>Technologies</dt><dd>{project.tags.join(', ')}</dd></div>}
          <div><dt>Problem / solution</dt><dd>{project.problem} → {project.solution}</dd></div>
          {project.features.length > 0 && <div><dt>Key features</dt>
            <dd><ul>{project.features.map((feature, i) => <li key={i}>{feature}</li>)}</ul></dd></div>}
        </dl>
      </div>
      <div className="detail-side">
        <div className="detail-media">{slot}</div>
        <div className="detail-media-switch" role="group" aria-label="Project media">
          <button aria-pressed={media === 'screenshot'} onClick={() => setMedia('screenshot')}>Screenshot</button>
          <span aria-hidden="true">/</span>
          <button aria-pressed={media === 'video'} onClick={() => setMedia('video')}>Video</button>
        </div>
        <div className="detail-actions"><Action label="GitHub" url={project.repository} /><Action label="Live demo" url={project.demo} primary /></div>
      </div>
    </div>
  </div>
}
