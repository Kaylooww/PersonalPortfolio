import { useEffect, useRef } from 'react'
import { asset } from '../../content/sections'
import { usePreferences } from '../settings/preferences'

const reach = 12 // px of parallax at the screen edge

// The bundled still is always the base layer. Dynamic wallpaper adds drifting fog and pointer parallax,
// unless reduced motion is on; a hidden tab pauses the drift.
export function Wallpaper() {
  const { wallpaper, reducedMotion } = usePreferences()
  const moving = wallpaper && !reducedMotion
  const layer = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = layer.current!
    const pause = () => { node.dataset.paused = String(document.hidden) }
    pause()
    document.addEventListener('visibilitychange', pause)
    if (!moving) return () => document.removeEventListener('visibilitychange', pause)
    let frame = 0
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        node.style.setProperty('--parallax-x', ((.5 - event.clientX / innerWidth) * 2 * reach).toFixed(1) + 'px')
        node.style.setProperty('--parallax-y', ((.5 - event.clientY / innerHeight) * 2 * reach * .5).toFixed(1) + 'px')
      })
    }
    window.addEventListener('pointermove', follow)
    return () => {
      document.removeEventListener('visibilitychange', pause)
      window.removeEventListener('pointermove', follow)
      cancelAnimationFrame(frame)
      node.style.removeProperty('--parallax-x'); node.style.removeProperty('--parallax-y')
    }
  }, [moving])
  return <div ref={layer} className={'landscape' + (moving ? ' moving' : '')} aria-hidden="true">
    <div className="landscape-still" style={{ backgroundImage: 'url(' + asset('art/lacuna-dawn.webp') + ')' }} />
    {moving && <><div className="fog fog-far" /><div className="fog fog-near" /></>}
  </div>
}
