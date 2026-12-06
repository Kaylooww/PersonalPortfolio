import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react'
import { asset } from '../../content/sections'
import { profile } from '../../content/portfolio'

// Only well-formed values become actions; anything else is treated as not configured.
export const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email) ? profile.email : ''
const web = (url: string) => /^https:\/\/[^\s]+$/.test(url) ? url : ''
const links = [['GitHub', web(profile.github)], ['LinkedIn', web(profile.linkedIn)]].filter(([, url]) => url)
// The résumé must be a local file under public/, never an outside address.
export const resume = profile.resume && !/^[a-z]+:|^\/\//i.test(profile.resume) ? profile.resume : ''

export function Contact() {
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle')
  const address = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (copy !== 'copied') return
    const timer = setTimeout(() => setCopy('idle'), 4000)
    return () => clearTimeout(timer)
  }, [copy])
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopy('copied')
    } catch {
      // Denied or unavailable: select the address so it can be copied by hand.
      setCopy('failed')
      if (address.current) getSelection()?.selectAllChildren(address.current)
    }
  }
  return <div className="contact">
    {email ? <>
      <p ref={address} className="contact-email">{email}</p>
      <div className="contact-actions">
        <button className={copy === 'copied' ? 'primary' : 'secondary'} onClick={copyEmail}>
          {copy === 'copied' ? <>Copied <Check size={15} /></> : 'Copy email'}</button>
        <a className={copy === 'copied' ? 'secondary' : 'primary'} href={'mailto:' + email}>Open email app <ArrowUpRight size={15} /></a>
      </div>
      <p className="contact-status" role="status">{copy === 'copied' ? 'Email copied'
        : copy === 'failed' ? 'Copying isn’t available here. The address above is selected, so copy it with your keyboard or menu.' : ''}</p>
    </> : <p className="contact-email contact-missing">Email coming soon</p>}
    {(links.length > 0 || resume) && <div className="contact-more">
      {links.map(([name, url]) => <a key={name} className="contact-link" href={url} target="_blank" rel="noreferrer">
        <span>{name}</span><strong>{url.replace(/^https:\/\/(www\.)?/, '')}<ArrowUpRight size={15} /></strong></a>)}
      {resume && <a className="secondary contact-resume" href={asset(resume)} download>Download résumé <ArrowDown size={15} /></a>}
    </div>}
  </div>
}
