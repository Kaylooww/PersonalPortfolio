import { ArrowLeft, ArrowRight, Box, FileText, FolderOpen } from 'lucide-react'
import { apps, titles, type Surface } from '../content/sections'
import { tasks, type Task } from '../content/tasks'
import { CorePreview } from './skills/CorePreview'

const subtitles: Partial<Record<Surface, string>> = {
  about: 'Profile', projects: 'Project explorer', 'project-detail': 'Project explorer',
  skills: 'Technologies', experience: 'Experience & education', achievements: 'Recognition',
  contact: 'Get in touch', 'quick-view': 'Portfolio overview', terminal: 'System tools',
  'command-palette': 'System tools', settings: 'Preferences', boot: 'Startup sequence',
  'review-checks': 'Development',
}

export function TaskSlot({ task }: { task: Task }) {
  return <article className="task-slot" data-task={task.id}>
    <div className="slot-meta"><span className="slot-dot" /><code>{task.id} · {task.done ? 'Check implementation' : 'Planned'}</code></div>
    <h3>{task.name}</h3><p>{task.deliver}</p>
  </article>
}

export function Section({ surface, selected }: { surface: Surface; selected?: Task }) {
  const pending = tasks.filter(t => t.surface === surface && !t.id.startsWith('P00-'))
  return <>
    <header className="section-heading">
      <p className="eyebrow">{subtitles[surface]}</p>
      <h2>{surface === 'experience' ? 'My Journey' : surface === 'skills' ? 'My Skill Set' : titles[surface]}</h2>
    </header>
    {surface === 'skills' && <CorePreview />}
    {surface === 'about' && <div className="content-placeholder"><FileText /><span>[ABOUT ME]</span></div>}
    {surface === 'projects' && <a className="project-placeholder" href="#project-detail"><FolderOpen />
      <span><strong>[PROJECT NAME]</strong><small>[PROJECT DESCRIPTION]</small></span><ArrowRight /></a>}
    {surface === 'project-detail' && <><a className="back-link" href="#projects"><ArrowLeft size={15} />Projects</a>
      <div className="content-placeholder"><Box /><span>[PROJECT SCREENSHOT] / [PROJECT VIDEO]</span></div></>}
    {surface === 'quick-view' && <nav className="quick-outline" aria-label="Portfolio outline">
      {apps.map(([id, name]) => <a key={id} href={'#' + id}>{name}<ArrowRight size={15} /></a>)}</nav>}
    <div className="slot-list">{pending.map(task => <div key={task.id} className={selected?.id === task.id ? 'selected-slot' : ''}>
      <TaskSlot task={task} /></div>)}</div>
  </>
}
