import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { asset } from '../../content/sections'
import { profile } from '../../content/portfolio'
import { projects } from '../../content/projects'
import { skillCategories, skills } from '../../content/skills'
import { ProjectCard } from '../projects/Projects'
import { dates, entries } from '../experience/Journey'
import { Achievements } from '../achievements/Achievements'
import { Contact } from '../contact/Contact'

const facts = [['Education', profile.education], ['Interests', profile.interests], ['Development philosophy', profile.philosophy]]
const groups = skillCategories.filter(category => skills.some(skill => skill.category === category))

// One scroll over the same records the apps read, so nothing here can drift from them.
export function QuickView() {
  return <div className="quick-view">
    <header className="quick-hero" style={{ backgroundImage: `linear-gradient(90deg, #10131cf2 30%, #10131c66), url(${asset('art/lacuna-dawn.webp')})` }}>
      <div className="quick-crumbs"><p className="eyebrow">AstraOS / Quick View</p>
        <a className="secondary" href="#home"><ArrowLeft size={15} />Desktop</a></div>
      <h2>{profile.name}</h2><p className="quick-title">{profile.title}</p><p>{profile.tagline}</p>
    </header>
    <section aria-labelledby="qv-about"><h3 id="qv-about">About Me</h3><p className="quick-lead">{profile.about}</p>
      <dl className="about-facts">{facts.map(([label, value]) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
    <section aria-labelledby="qv-projects"><h3 id="qv-projects">Projects</h3>
      {projects.length ? <div className="project-grid">{projects.map(project => <div key={project.id} className="quick-project">
        <ProjectCard project={project} />
        {(project.repository || project.demo) && <p className="quick-links">
          {project.repository && <a href={project.repository} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={14} /></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo<ArrowUpRight size={14} /></a>}</p>}
      </div>)}</div> : <p className="quick-lead">Projects are on their way. Check back soon.</p>}</section>
    <section aria-labelledby="qv-skills"><h3 id="qv-skills">Skills</h3>
      {groups.length ? <dl className="quick-skills">{groups.map(group => <div key={group}><dt>{group}</dt>
        <dd>{skills.filter(skill => skill.category === group).map(skill => <p key={skill.id}><strong>{skill.name}</strong> · {skill.description}</p>)}</dd></div>)}</dl>
        : <p className="quick-lead">Technologies are on their way. Check back soon.</p>}</section>
    <section aria-labelledby="qv-journey"><h3 id="qv-journey">My Journey</h3>
      {entries.length ? <ol className="quick-journey">{entries.map(entry => <li key={entry.id}>
        <p className="quick-date">{dates(entry)}</p>
        <div><strong>{entry.kind} · {entry.title}</strong>
          <p>{[entry.role, entry.organization].filter(Boolean).join(' · ')}</p><p>{entry.details}</p></div></li>)}</ol>
        : <p className="quick-lead">My journey is on its way. Check back soon.</p>}</section>
    <section aria-labelledby="qv-achievements"><h3 id="qv-achievements">Achievements</h3><Achievements /></section>
    <section aria-labelledby="qv-contact"><h3 id="qv-contact">Contact</h3><Contact /></section>
  </div>
}
