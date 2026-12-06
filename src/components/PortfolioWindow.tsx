import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Copy, Minus, Square, X } from 'lucide-react'
import { titles, type Surface } from '../content/sections'
import { preferences } from '../features/settings/preferences'

type Offset = { x: number; y: number }
const phone = '(max-width: 850px)'
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max))
// Kept across minimize so the window's shortcut reopens it where it was left; closing forgets it.
let minimized: { title: Surface; offset: Offset; max: boolean } | null = null

export function PortfolioWindow({ title, closeTo, children }: {
  title: Surface; closeTo: string; children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  const drag = useRef<Offset | null>(null)
  const [restored] = useState(() => minimized?.title === title ? minimized : null)
  const [offset, setOffset] = useState<Offset>(restored?.offset ?? { x: 0, y: 0 })
  const [max, setMax] = useState(restored?.max ?? false)
  useEffect(() => {
    const node = dialog.current!
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    minimized = null
    node.showModal()
    return () => {
      node.close()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  // Exit motion without delaying the close: copy the window as it looked, then let the real one go at once.
  // Runs while the window is still on the page; the copy is only added once it has really left.
  useLayoutEffect(() => {
    const node = dialog.current!
    return () => {
      if (preferences().reducedMotion) return
      // A plain element, not a second dialog, with the window's look and none of its ids or media.
      const box = node.getBoundingClientRect(), ghost = document.createElement('div')
      ghost.className = node.className + ' window-ghost'; ghost.inert = true; ghost.setAttribute('aria-hidden', 'true')
      ghost.append(...node.cloneNode(true).childNodes)
      ghost.querySelectorAll('[id], video, canvas').forEach(child => child.matches('video, canvas') ? child.remove() : child.removeAttribute('id'))
      Object.assign(ghost.style, { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px', translate: 'none' })
      // React's development double-mount calls this without removing the window: no copy then.
      queueMicrotask(() => {
        if (node.isConnected) return
        document.body.append(ghost)
        window.setTimeout(() => ghost.remove(), 400)
        ghost.addEventListener('animationend', () => ghost.remove())
      })
    }
  }, [])
  useEffect(() => {
    const area = scrollArea.current
    if (area) {
      area.scrollTop = 0
      area.focus({ preventScroll: true })
    }
  }, [title])
  // Keep the whole window inside the viewport; `next` is relative to the offset currently applied.
  const place = (next: (current: Offset) => Offset) => setOffset(current => {
    const box = dialog.current!.getBoundingClientRect()
    const left = box.left - current.x, top = box.top - current.y, wanted = next(current)
    return { x: clamp(wanted.x, -left, innerWidth - box.width - left), y: clamp(wanted.y, -top, innerHeight - box.height - top) }
  })
  useEffect(() => {
    if (max) return
    const refit = () => place(current => current)
    refit()
    window.addEventListener('resize', refit)
    return () => window.removeEventListener('resize', refit)
  }, [max, title])
  const close = () => { minimized = null; location.hash = closeTo }
  const minimize = () => { minimized = { title, offset, max }; location.hash = closeTo }
  const toggleMax = () => { if (!matchMedia(phone).matches) setMax(value => !value) }
  return <dialog ref={dialog} aria-labelledby="window-title" className={'portfolio-window view-' + title + (max ? ' maximized' : '')}
    style={{ '--window-x': offset.x + 'px', '--window-y': offset.y + 'px' } as CSSProperties}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => {
      if (event.target !== dialog.current) return
      const box = dialog.current.getBoundingClientRect()
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close()
    }}>
    <header className="windowbar" onDoubleClick={event => { if (!(event.target as Element).closest('button')) toggleMax() }}
      onPointerDown={event => {
        if (max || event.button !== 0 || (event.target as Element).closest('button') || matchMedia(phone).matches) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { x: event.clientX - offset.x, y: event.clientY - offset.y }
      }}
      onPointerMove={event => { const start = drag.current
        if (start) place(() => ({ x: event.clientX - start.x, y: event.clientY - start.y })) }}
      onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
      <span className="window-mark" aria-hidden="true">◈</span><span id="window-title">{titles[title]}</span>
      <div className="window-controls">
        <button onClick={minimize} aria-label="Minimize window"><Minus size={15} /></button>
        <button className="window-max" onClick={toggleMax} aria-label={max ? 'Restore window' : 'Maximize window'}>
          {max ? <Copy size={13} /> : <Square size={13} />}</button>
        <button onClick={close} aria-label="Close window"><X size={17} /></button>
      </div>
    </header>
    <div className="window-body" ref={scrollArea} tabIndex={-1}>{children}</div>
  </dialog>
}
