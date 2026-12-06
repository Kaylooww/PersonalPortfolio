import { Award, Maximize2 } from 'lucide-react'
import { asset } from '../../content/sections'
import { achievements } from '../../content/achievements'

// A record without a certificate shows its kind's decorative render from the Figma Achievements window.
export function Achievements() {
  if (!achievements.length) return <div className="project-empty achievements-empty"><Award strokeWidth={1.5} />
    <p>Achievements and certifications are on their way. Check back soon.</p></div>
  return <ul className="achievements">{achievements.map(item => <li key={item.id} className="achievement" data-achievement={item.id}>
    {item.image ? <a className="achievement-media certificate" href={asset(item.image)} target="_blank" rel="noreferrer"
      aria-label={`View ${item.name} certificate full size (opens in a new tab)`}>
      <img src={asset(item.image)} alt={item.imageAlt ?? `${item.name} certificate`} loading="lazy" /><span><Maximize2 size={14} />View certificate</span></a>
      : <div className="achievement-media"><img src={asset(item.kind === 'Achievement' ? 'art/medal.svg' : 'art/crystal.svg')} alt="" />
        <span>No certificate image</span></div>}
    <p className="eyebrow">{item.kind}</p>
    <h3>{item.name}</h3><p className="achievement-text">{item.description}</p>
    <p className="achievement-meta"><span>{item.organization}</span><span>{item.date}</span></p>
  </li>)}</ul>
}
