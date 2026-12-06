import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { asset } from '../../content/sections'
import { preferences } from '../settings/preferences'

const seenKey = 'astraos-intro-seen'
// Blocked storage counts as seen, so a visitor without sessionStorage never gets the intro on every load.
export const introSeen = () => { try { return sessionStorage.getItem(seenKey) === '1' } catch { return true } }

export function Boot({ onDone, children }: { onDone: () => void; children?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    try { sessionStorage.setItem(seenKey, '1') } catch { /* see introSeen */ }
    if (preferences().reducedMotion) return onDone()
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])
  return <dialog ref={dialog} className="boot" aria-label="Starting AstraOS"
    onCancel={event => { event.preventDefault(); onDone() }}
    onAnimationEnd={event => { if (event.animationName === 'boot-out') onDone() }}>
    <div className="boot-horizon" style={{ backgroundImage: 'url(' + asset('art/lacuna-dawn.webp') + ')' }} />
    <svg className="boot-mark" viewBox="7 7 34 30" aria-hidden="true"><path d="M7 37 24 7l17 30-17-9-17 9Zm17-20-7 13 7-4 7 4Z" fillRule="evenodd" /></svg>
    <p className="boot-status" role="status">Booting AstraOS…</p>
    <div className="boot-progress" aria-hidden="true"><span /></div>
    <button className="secondary boot-skip" onClick={onDone}>Skip intro <ArrowRight size={14} /></button>
    {children}
  </dialog>
}
