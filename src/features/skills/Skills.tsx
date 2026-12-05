import { useState } from 'react'
import { skillCategories, skills, type SkillCategory } from '../../content/skills'
import { CorePreview } from './CorePreview'

const used = skillCategories.filter(category => skills.some(skill => skill.category === category))
const nodes = skills.map(({ id, icon }) => ({ id, icon }))

// The orbit, the category chips and the list all drive one selection and one detail line.
export function Skills() {
  const [category, setCategory] = useState<'All' | SkillCategory>('All')
  const [selected, setSelected] = useState<string | null>(null)
  const current = skills.find(skill => skill.id === selected)
  const visible = category === 'All' ? skills : skills.filter(skill => skill.category === category)
  const choose = (next: 'All' | SkillCategory) => {
    setCategory(next)
    setSelected(next === 'All' ? null : skills.find(skill => skill.category === next)?.id ?? null)
  }
  return <div className="skills">
    <div className="skill-categories" role="group" aria-label="Skill categories">
      {(['All', ...used] as const).map(id => <button key={id} aria-pressed={category === id} onClick={() => choose(id)}>{id}</button>)}
    </div>
    <CorePreview className="skills-orbit"
      orbit={{ nodes, selected, active: visible.map(skill => skill.id), onSelect: setSelected }} />
    <div className="skill-detail" aria-live="polite">
      <p className="eyebrow">{current ? current.category : 'Select a technology'}</p>
      <p>{current ? <><strong>{current.name}</strong> · {current.description}</> : skills.length
        ? 'Explore a category or select an orbiting icon.' : 'Technologies are on their way. Check back soon.'}</p>
    </div>
    {skills.length > 0 && <div className="skill-list">{(category === 'All' ? used : [category]).map(group =>
      <div key={group} className="skill-row" role="group" aria-label={group}><span>{group}</span>
        <ul>{visible.filter(skill => skill.category === group).map(skill => <li key={skill.id}>
          <button aria-pressed={selected === skill.id} onClick={() => setSelected(skill.id)}>{skill.name}</button></li>)}</ul>
      </div>)}</div>}
  </div>
}
