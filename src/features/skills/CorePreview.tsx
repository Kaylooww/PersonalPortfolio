import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Box, RotateCcw } from 'lucide-react'
import { asset } from '../../content/sections'
import type { Orbit, Viewer } from './createViewer'
import { preferences } from '../settings/preferences'

// Defaults show the Astra Core; About Me passes its own sculpture. Skills adds selectable orbit nodes.
export function CorePreview({ model = 'models/astra-core.glb', poster = 'art/astra-core.webp', name = 'Astra Core',
  alt = 'A lavender faceted cube with a bright inner crystal and a tilted silver orbit.', className = '', orbit }: {
  model?: string; poster?: string; name?: string; alt?: string; className?: string
  orbit?: Orbit & { selected: string | null; active: string[] }
}) {
  const [requested, setRequested] = useState(() =>
    matchMedia('(min-width: 851px)').matches && !preferences().reducedMotion)
  const [status, setStatus] = useState<'poster' | 'loading' | 'ready' | 'error'>('poster')
  const [attempt, setAttempt] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const viewer = useRef<Viewer | null>(null)
  const select = useRef(orbit?.onSelect)
  select.current = orbit?.onSelect

  useEffect(() => {
    if (!requested || !canvas.current) return
    const element = canvas.current
    const abort = new AbortController()
    let handle: Viewer | undefined
    setStatus('loading')
    const lost = (event: Event) => {
      event.preventDefault()
      if (!abort.signal.aborted) setStatus('error')
    }
    element.addEventListener('webglcontextlost', lost)
    void import('./createViewer').then(async ({ createViewer }) => {
      if (abort.signal.aborted) return
      handle = await createViewer(element, asset(model), abort.signal,
        orbit && { nodes: orbit.nodes, onSelect: id => select.current?.(id) })
      if (abort.signal.aborted) { handle.dispose(); return }
      viewer.current = handle
      setStatus('ready')
    }).catch(() => { if (!abort.signal.aborted) setStatus('error') })
    return () => {
      abort.abort()
      element.removeEventListener('webglcontextlost', lost)
      viewer.current = null
      handle?.dispose()
    }
  }, [requested, attempt])

  const active = JSON.stringify(orbit?.active)
  useEffect(() => {
    if (status === 'ready' && orbit) viewer.current?.highlight(orbit.selected, orbit.active)
  }, [status, orbit?.selected, active])

  const ready = status === 'ready'
  return <figure className={'core-preview ' + className} data-viewer-state={status}>
    <div className="model-stage">
      {!ready && <img className="model-poster" src={asset(poster)} alt={alt} />}
      {requested && <canvas ref={canvas} key={attempt} className={ready ? 'live' : ''}
        role="img" aria-label={'Interactive ' + name + ' 3D model. Drag or use the rotation buttons.'
          + (orbit ? ' Every orbiting technology is also listed below.' : '')} />}
    </div>
    <figcaption><div><strong>{name}</strong><span role="status">
      {ready ? 'Drag to rotate' : status === 'loading' ? 'Loading model…' :
        status === 'error' ? 'Still preview · 3D unavailable' : 'Still preview'}
    </span></div>
    {ready ? <div className="model-controls">
      <button aria-label="Rotate model left" onClick={() => viewer.current?.turn(-1)}><ArrowLeft /></button>
      <button aria-label="Reset model view" onClick={() => viewer.current?.reset()}><RotateCcw /></button>
      <button aria-label="Rotate model right" onClick={() => viewer.current?.turn(1)}><ArrowRight /></button>
    </div> : <button className="outline-button" disabled={status === 'loading'} onClick={() => {
      setRequested(true); setAttempt(number => number + 1)
    }}><Box size={15} />{status === 'error' ? 'Retry 3D' : 'View in 3D'}</button>}
    </figcaption>
  </figure>
}
