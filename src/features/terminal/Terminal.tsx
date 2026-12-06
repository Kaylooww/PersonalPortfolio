import { useEffect, useRef, useState, type ReactNode } from 'react'
import { asset } from '../../content/sections'
import { resume } from '../contact/Contact'

// The whole allowlist. Input is only compared with these names and shown back as text; nothing is evaluated or sent anywhere.
const commands = [
  ['help', 'Show commands'], ['about', 'Open profile'], ['projects', 'Browse work'], ['skills', 'View technologies'],
  ['experience', 'View journey'], ['achievements', 'See recognition'], ['contact', 'Get in touch'], ['resume', 'Open résumé'],
  ['clear', 'Clear terminal'], ['exit', 'Close terminal'],
] as const
const pages = ['about', 'projects', 'skills', 'experience', 'achievements', 'contact']

const help = <><p className="terminal-note">Portfolio commands</p>
  <dl className="terminal-help">{commands.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl></>

function Prompt({ children }: { children?: ReactNode }) {
  return <><span className="terminal-user">visitor@astraos</span> ~ $ {children}</>
}

export function Terminal() {
  const [lines, setLines] = useState<{ input: string; output: ReactNode }[]>([])
  const [value, setValue] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const end = useRef<HTMLDivElement>(null)
  // The window focuses its own body when it opens; take focus back on the next frame.
  useEffect(() => { requestAnimationFrame(() => input.current?.focus()) }, [])
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [lines])
  const run = (typed: string) => {
    const name = typed.trim().toLowerCase()
    if (name === 'clear') return setLines([])
    if (name === 'exit') { location.hash = '#home'; return }
    if (pages.includes(name)) { location.hash = '#' + name; return }
    let output: ReactNode = null
    if (name === 'help') output = help
    else if (name === 'resume') {
      if (resume) {
        const link = Object.assign(document.createElement('a'), { href: asset(resume), download: '' })
        link.click()
        output = <p>Downloading résumé…</p>
      } else output = <p>No résumé has been added yet. Try <strong>contact</strong>.</p>
    } else if (name) output = <p>Command not found: {typed.trim()}. Type <strong>help</strong> to see commands.</p>
    setLines(previous => [...previous, { input: typed, output }])
  }
  return <div className="terminal" onClick={() => { if (!getSelection()?.toString()) input.current?.focus() }}>
    {lines.length === 0 && <p className="terminal-note">Type <strong>help</strong> to see what you can open.</p>}
    <div role="log" aria-live="polite" aria-label="Terminal output">{lines.map((line, i) => <div key={i} className="terminal-entry">
      <p className="terminal-command"><Prompt>{line.input}</Prompt></p>{line.output}</div>)}</div>
    <form className="terminal-command" onSubmit={event => { event.preventDefault(); run(value); setValue('') }}>
      <label htmlFor="terminal-input"><Prompt /></label>
      <input id="terminal-input" ref={input} value={value} onChange={event => setValue(event.target.value)} maxLength={200}
        autoComplete="off" autoCapitalize="off" spellCheck={false} aria-describedby="terminal-hint" />
      <span id="terminal-hint" className="visually-hidden">Type a command such as help, projects or exit, then press Enter.</span>
    </form>
    <div ref={end} />
  </div>
}
