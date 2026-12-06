import { useEffect, useState, useSyncExternalStore } from 'react'
import { Desktop } from './components/Desktop'
import { PortfolioWindow } from './components/PortfolioWindow'
import { ReviewIndex, ReviewStrip } from './components/Review'
import { Section } from './features/Section'
import { Boot, introSeen } from './features/boot/Boot'
import { isSurface } from './content/sections'
import { taskById } from './content/tasks'

const subscribe = (update: () => void) => {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}

export function App() {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1))
  const selected = hash.startsWith('review/') ? taskById.get(hash.slice(7)) : undefined
  // #project-detail/<id> opens one project; ids are compared as written, never decoded.
  const project = hash.startsWith('project-detail/') ? hash.slice(15) : undefined
  const surface = selected?.surface ?? (isSurface(hash) ? hash : project !== undefined ? 'project-detail'
    : hash.startsWith('review/') ? 'review' : 'home')
  // The intro plays once per session on the normal entry; #boot replays it on demand.
  const [intro, setIntro] = useState(() => (hash === '' || hash === 'home') && !introSeen())
  // Ctrl+K or Cmd+K opens the command palette from anywhere.
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); location.hash = '#command-palette' }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  return <>
    <Desktop surface={surface} />
    {surface === 'home' && selected && <aside className="desktop-review"><ReviewStrip task={selected} /></aside>}
    {surface !== 'home' && surface !== 'boot' && <PortfolioWindow title={surface} closeTo={selected ? '#review' : '#home'}>
      {selected && <ReviewStrip task={selected} />}
      {surface === 'review' ? <ReviewIndex /> : <Section surface={surface} selected={selected} project={project} />}
    </PortfolioWindow>}
    {(intro || surface === 'boot') && <Boot onDone={() => intro ? setIntro(false) : location.hash = selected ? '#review' : '#home'}>
      {selected && <aside className="desktop-review"><ReviewStrip task={selected} /></aside>}</Boot>}
  </>
}
