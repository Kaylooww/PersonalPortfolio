export const skillCategories = ['Frontend', 'Backend', 'Databases', 'Design', 'Development Tools'] as const
export type SkillCategory = typeof skillCategories[number]

export interface Skill {
  id: string            // unique
  name: string
  category: SkillCategory
  description: string
  icon: string          // the short glyph drawn on its orbit tile, up to about four characters
}

// Sample records: replace them with your own technologies.
export const skills: Skill[] = [
  { id: 'frontend', name: '[FRONTEND TECHNOLOGY]', category: 'Frontend', description: '[TECHNOLOGY DESCRIPTION]', icon: '</>' },
  { id: 'backend', name: '[BACKEND TECHNOLOGY]', category: 'Backend', description: '[TECHNOLOGY DESCRIPTION]', icon: '{ }' },
  { id: 'databases', name: '[DATABASE TECHNOLOGY]', category: 'Databases', description: '[TECHNOLOGY DESCRIPTION]', icon: 'SQL' },
  { id: 'design', name: '[DESIGN TOOL]', category: 'Design', description: '[TECHNOLOGY DESCRIPTION]', icon: '◇' },
  { id: 'tools', name: '[DEVELOPMENT TOOL]', category: 'Development Tools', description: '[TECHNOLOGY DESCRIPTION]', icon: '>_' },
]
