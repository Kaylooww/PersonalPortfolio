import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Box, ChevronsLeftRight, CircleUserRound, Github,
  Home, Layers3, Menu, Play, Search, Send, Settings, SquareTerminal, VolumeX } from 'lucide-react'
import { apps, asset } from '../content/sections'
import { profile } from '../content/portfolio'

const dock = [
  ['Home', '#home', Home], ['About Me', '#about', CircleUserRound], ['Projects', '#projects', ChevronsLeftRight],
  ['Skills', '#skills', Layers3], ['Terminal', '#terminal', SquareTerminal],
  ['GitHub', profile.github || '#contact', Github], ['Contact', '#contact', Send], ['Settings', '#settings', Settings],
] as const

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const handle = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(handle)
  }, [])
  return <time dateTime={now.toISOString()}>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
}

export function Desktop() {
  return <main className="desktop" id="desktop">
    <div className="landscape" style={{ backgroundImage: 'url(' + asset('art/lacuna-dawn.webp') + ')' }} />
    <header className="menubar">
      <a className="brand" href="#home"><img src={asset('icons/astra.svg')} alt="" />AstraOS</a>
      <span className="menu-name">Desktop</span>
      <nav aria-label="System controls">
        <a className="utility" href="#command-palette" aria-label="Open command palette"><Search /></a>
        <a className="utility" href="#settings" aria-label="Sound preferences"><VolumeX /></a>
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
          <div><Box size={26} strokeWidth={1.3}/><strong>{profile.featuredProject}</strong><ArrowDownRight size={15} /></div></a>
      </aside>
    </div>

    <nav className="dock" aria-label="Application dock">{dock.map(([name, href, Icon]) =>
      <a href={href} aria-label={name === 'GitHub' && !profile.github ? 'GitHub contact details' : name} key={name}>
        <span className="dock-tooltip">{name}</span><Icon strokeWidth={1.6} /></a>)}</nav>
    <nav className="mobile-nav" aria-label="Mobile navigation"><a href="#home"><Home />Home</a>
      <a href="#projects"><ChevronsLeftRight />Projects</a><a href="#quick-view"><Menu />Quick View</a></nav>
  </main>
}
