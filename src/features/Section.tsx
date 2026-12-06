import { ArrowRight } from 'lucide-react'
import { apps, titles, type Surface } from '../content/sections'
import { tasks, type Task } from '../content/tasks'
import { Skills } from './skills/Skills'
import { About } from './about/About'
import { Projects } from './projects/Projects'
import { Journey } from './experience/Journey'
import { Achievements } from './achievements/Achievements'
import { Contact } from './contact/Contact'

const subtitles: Partial<Record<Surface, string>> = {
  about: 'Profile', projects: 'Project explorer', 'project-detail': 'Project explorer',
  skills: 'Technologies', experience: 'Experience & education', achievements: 'Recognition',
  contact: 'Contact', 'quick-view': 'Portfolio overview', terminal: 'System tools',
  'command-palette': 'System tools', settings: 'Preferences', boot: 'Startup sequence',
  'review-checks': 'Development',
}

export function TaskSlot({ task }: { task: Task }) {
  return <article className="task-slot" data-task={task.id}>
    <div className="slot-meta"><span className="slot-dot" /><code>{task.id} · {task.done ? 'Check implementation' : 'Planned'}</code></div>
    <h3>{task.name}</h3><p>{task.deliver}</p>
  </article>
}

export function Section({ surface, selected, project }: { surface: Surface; selected?: Task; project?: string }) {
  const pending = tasks.filter(t => t.surface === surface && !t.id.startsWith('P00-'))
  const heading = <header className="section-heading">
    <p className="eyebrow">{subtitles[surface]}</p>
    <h2>{surface === 'experience' ? 'My Journey' : surface === 'skills' ? 'My Skill Set' : surface === 'contact' ? 'Get in touch' : titles[surface]}</h2>
  </header>
  return <>
    {surface === 'about' ? <About>{heading}</About> : surface === 'projects' || surface === 'project-detail'
      // One Projects instance serves both views, so Back finds the explorer as it was left.
      ? <Projects open={surface === 'project-detail' ? project ?? '' : undefined}>{heading}</Projects> : heading}
    {surface === 'skills' && <Skills />}
    {surface === 'experience' && <Journey />}
    {surface === 'achievements' && <Achievements />}
    {surface === 'contact' && <Contact />}
    {surface === 'quick-view' && <nav className="quick-outline" aria-label="Portfolio outline">
      {apps.map(([id, name]) => <a key={id} href={'#' + id}>{name}<ArrowRight size={15} /></a>)}</nav>}
    <div className="slot-list">{pending.map(task => <div key={task.id} className={selected?.id === task.id ? 'selected-slot' : ''}>
      <TaskSlot task={task} /></div>)}</div>
  </>
}
