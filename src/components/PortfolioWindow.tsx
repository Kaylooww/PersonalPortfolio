import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { titles, type Surface } from '../content/sections'

export function PortfolioWindow({ title, closeTo, children }: {
  title: Surface; closeTo: string; children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = dialog.current!
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    node.showModal()
    return () => {
      node.close()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    const area = scrollArea.current
    if (area) {
      area.scrollTop = 0
      area.focus({ preventScroll: true })
    }
  }, [title])
  const close = () => { location.hash = closeTo }
  return <dialog ref={dialog} aria-labelledby="window-title" className={'portfolio-window view-' + title}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => {
      if (event.target !== dialog.current) return
      const box = dialog.current.getBoundingClientRect()
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close()
    }}>
    <header className="windowbar"><span className="window-mark" aria-hidden="true">◈</span>
      <span id="window-title">{titles[title]}</span><button onClick={close} aria-label="Close window"><X size={17} /></button></header>
    <div className="window-body" ref={scrollArea} tabIndex={-1}>{children}</div>
  </dialog>
}
