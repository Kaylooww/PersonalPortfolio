import { useEffect, useState } from 'react'
import { ArrowUpRight, Folder, FolderCode, Github, Layers3, LayoutGrid, Play, Search, Send, Settings,
  SquareTerminal, Volume2, VolumeX } from 'lucide-react'
import { apps, asset, type Surface } from '../content/sections'
import { profile } from '../content/portfolio'
import { setPreference } from '../features/settings/preferences'
import { play, stop, useAmbient } from '../features/environment/ambient'
import { Wallpaper } from '../features/environment/Wallpaper'

const Mark = (_: { strokeWidth?: number }) => <img src={asset('icons/astra.svg')} alt="" />
// [label, surface it opens, icon]; GitHub falls back to Contact until a profile URL is set.
const dock = [
  ['Home', 'home', Mark], ['About Me', 'about', Folder], ['Projects', 'projects', FolderCode],
  ['Skills', 'skills', Layers3], ['Terminal', 'terminal', SquareTerminal], ['GitHub', 'github', Github],
  ['Contact', 'contact', Send], ['Settings', 'settings', Settings],
] as const

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const handle = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(handle)
  }, [])
  return <time dateTime={now.toISOString()}>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
}

export function Desktop({ surface }: { surface: Surface }) {
  const playing = useAmbient()
  return <main className="desktop" id="desktop">
    <Wallpaper />
    <header className="menubar">
      <a className="brand" href="#home"><Mark />AstraOS</a>
      <span className="menu-name">Desktop</span>
      <nav aria-label="System controls">
        <a className="utility" href="#command-palette" aria-label="Open command palette" aria-keyshortcuts="Control+K Meta+K"><Search /></a>
        <button className="utility" aria-label="Ambient sound" aria-pressed={playing}
          onClick={() => { setPreference('sound', !playing); if (playing) stop(); else play() }}>{playing ? <Volume2 /> : <VolumeX />}</button>
        <a className="utility" href="#settings" aria-label="Open settings"><Settings /></a>
        <Clock />
      </nav>
    </header>

    <div className="workspace">
      <nav className="shortcuts" aria-label="Portfolio applications">
        {apps.map(([id, name]) => <a key={id} href={'#' + id}>
          <img src={asset('icons/' + id + '.svg')} alt="" /><span>{name}</span>
        </a>)}
      </nav>
      <section className="hero" aria-labelledby="hero-name">
        <p className="greeting">Hello, I’m</p><h1 id="hero-name">{profile.name}</h1>
        <p className="profession">{profile.title}</p><p className="tagline">{profile.tagline}</p>
        <div className="hero-actions"><a className="primary" href="#projects"><Play size={14} fill="currentColor" />Explore My Space</a>
          <a className="secondary" href="#quick-view">Quick View <ArrowUpRight size={15} /></a></div>
      </section>
      <aside className="widgets" aria-label="Portfolio highlights">
        <a className="widget identity" href="#skills" aria-label="Explore the Astra Core in Skills">
          <img src={asset('art/astra-core.webp')} alt="" /><div><strong>AstraOS v1.0</strong><span>Personal portfolio OS</span>
          <small><i />{profile.availability}</small></div></a>
        <section className="widget focus-widget"><h2>Current focus</h2><strong>{profile.focus}</strong><span>{profile.technology}</span></section>
        <a className="widget feature-widget" href="#project-detail"><h2>Featured project <ArrowUpRight size={13} /></h2>
          <div><span className="feature-ring" /><p><strong>{profile.featuredProject}</strong>
            <small>View project <ArrowUpRight size={12} /></small></p></div></a>
      </aside>
    </div>

    <nav className="dock" aria-label="Application dock">{dock.map(([name, id, Icon]) =>
      <a href={id === 'github' ? profile.github || '#contact' : '#' + id} key={name}
        {...(id === 'github' && profile.github ? { target: '_blank', rel: 'noreferrer' } : {})}
        aria-label={id === 'github' && !profile.github ? 'GitHub contact details' : name}
        aria-current={id === surface || (id === 'projects' && surface === 'project-detail') ? 'page' : undefined}>
        <span className="dock-tooltip" aria-hidden="true">{name}</span><Icon strokeWidth={1.6} /></a>)}</nav>
    {/* Figma Tablet and Mobile: Home, Projects and Quick View with the Astra mark, folder and grid glyphs. */}
    <nav className="mobile-nav" aria-label="Mobile navigation"><a href="#home" aria-current={surface === 'home' ? 'page' : undefined}><Mark />Home</a>
      <a href="#projects" aria-current={surface === 'projects' || surface === 'project-detail' ? 'page' : undefined}><FolderCode />Projects</a>
      <a href="#quick-view" aria-current={surface === 'quick-view' ? 'page' : undefined}><LayoutGrid />Quick View</a></nav>
  </main>
}
