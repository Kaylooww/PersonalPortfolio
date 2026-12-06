import { useSyncExternalStore } from 'react'

export interface Preferences {
  theme: 'dark' | 'light'
  wallpaper: boolean      // dynamic wallpaper motion
  sound: boolean          // ambient audio, off until the visitor turns it on
  reducedMotion: boolean
}

const key = 'astraos-preferences'
// First use follows the system reduced-motion setting; audio always starts off.
const defaults = (): Preferences => {
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  return { theme: 'dark', wallpaper: true, sound: false, reducedMotion: reduce }
}

// Stored text comes from the visitor's browser: keep only fields of the right type, default the rest.
export function parse(raw: string | null): Preferences {
  const base = defaults()
  let value: unknown
  try { value = JSON.parse(raw ?? 'null') } catch { return base }
  if (!value || typeof value !== 'object') return base
  const v = value as Record<string, unknown>
  const flag = (name: 'wallpaper' | 'sound' | 'reducedMotion') => typeof v[name] === 'boolean' ? v[name] as boolean : base[name]
  return { theme: v.theme === 'light' || v.theme === 'dark' ? v.theme : base.theme,
    wallpaper: flag('wallpaper'), sound: flag('sound'), reducedMotion: flag('reducedMotion') }
}

const load = () => { try { return parse(localStorage.getItem(key)) } catch { return defaults() } }
let current = load()
const listeners = new Set<() => void>()
const apply = () => {
  document.documentElement.dataset.theme = current.theme
  document.documentElement.dataset.motion = current.reducedMotion ? 'reduce' : 'full'
}
apply()

export function setPreference<K extends keyof Preferences>(name: K, value: Preferences[K]) {
  current = { ...current, [name]: value }
  try { localStorage.setItem(key, JSON.stringify(current)) } catch { /* blocked or full storage: the choice lasts this visit */ }
  apply()
  listeners.forEach(listener => listener())
}
export const preferences = () => current
export const usePreferences = () => useSyncExternalStore(listener => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}, preferences)
