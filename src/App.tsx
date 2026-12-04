import { useSyncExternalStore } from 'react'
import { Desktop } from './components/Desktop'
import { PortfolioWindow } from './components/PortfolioWindow'
import { ReviewIndex, ReviewStrip } from './components/Review'
import { Section } from './features/Section'
import { isSurface } from './content/sections'
import { taskById } from './content/tasks'

const subscribe = (update: () => void) => {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}

export function App() {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1))
  const selected = hash.startsWith('review/') ? taskById.get(hash.slice(7)) : undefined
  const surface = selected?.surface ?? (isSurface(hash) ? hash : hash.startsWith('review/') ? 'review' : 'home')
  return <>
    <Desktop surface={surface} />
    {surface === 'home' && selected && <aside className="desktop-review"><ReviewStrip task={selected} /></aside>}
    {surface !== 'home' && <PortfolioWindow title={surface} closeTo={selected ? '#review' : '#home'}>
      {selected && <ReviewStrip task={selected} />}
      {surface === 'review' ? <ReviewIndex /> : <Section surface={surface} selected={selected} />}
    </PortfolioWindow>}
  </>
}
