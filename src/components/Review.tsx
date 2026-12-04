import { ArrowLeft, ArrowUpRight, Check, Circle } from 'lucide-react'
import { phases, tasks, type Task } from '../content/tasks'

export function ReviewStrip({ task }: { task: Task }) {
  return <section className="review-strip" aria-label="Selected task">
    <a href="#review"><ArrowLeft size={14} /> All tasks</a>
    <div><code>{task.id} · {task.done ? 'Complete' : 'Planned'}</code><strong>{task.name}</strong>
      <p>{task.verify}</p></div>
  </section>
}

export function ReviewIndex() {
  return <><header className="section-heading"><p className="eyebrow">Development</p><h2>Task review</h2>
    <p>{tasks.filter(task => task.done).length} of {tasks.length} tasks complete. Select a task to inspect its section.</p></header>
    <div className="review-list">{phases.map(phase => <section key={phase}><h3>{phase}</h3>
      {tasks.filter(t => t.phase === phase).map(t => <a key={t.id} href={'#review/' + t.id}>
        {t.done ? <Check aria-label="Complete" /> : <Circle aria-label="Planned" />}
        <code>{t.id}</code><span>{t.name}</span><ArrowUpRight /></a>)}</section>)}</div></>
}
