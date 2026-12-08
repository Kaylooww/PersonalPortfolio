import type { ReactNode } from 'react'
import { ArrowDown } from 'lucide-react'
import { asset } from '../../content/sections'
import { profile } from '../../content/portfolio'
import { CorePreview } from '../skills/CorePreview'

const facts = [['Education', profile.education], ['Interests', profile.interests],
  ['Development philosophy', profile.philosophy]] as const

// The section heading joins the text column so the sculpture sits beside it, as in the design.
export function About({ children }: { children: ReactNode }) {
  return <div className="about-layout">
    <div className="about-text">{children}
      <p className="about-intro">{profile.about}</p>
      <dl className="about-facts">{facts.map(([label, value]) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {profile.resume && <a className="primary" href={asset(profile.resume)} download>Download résumé <ArrowDown size={15} /></a>}
    </div>
    {profile.photo
      ? <figure className="about-photo"><img src={asset(profile.photo)} alt={'Portrait of ' + profile.name} width={760} height={950} /></figure>
      : <CorePreview className="about-sculpture" model="models/profile-sculpture.glb" poster="art/profile-sculpture.webp"
        name="Profile sculpture" alt="Five stacked lavender ribbons rising in a single wave, from deep violet to pale lilac." />}
  </div>
}
