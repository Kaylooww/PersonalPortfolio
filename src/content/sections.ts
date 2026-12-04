export const apps = [
  ['about', 'About Me'], ['projects', 'Projects'], ['skills', 'Skills'],
  ['experience', 'Experience'], ['achievements', 'Achievements'], ['contact', 'Contact'],
] as const

export const titles = {
  home: 'Desktop',
  about: 'About Me', projects: 'Projects', skills: 'Skills', experience: 'Experience',
  achievements: 'Achievements', contact: 'Contact', 'project-detail': 'Project details',
  'quick-view': 'Quick View', terminal: 'Terminal', 'command-palette': 'Command Palette',
  settings: 'Settings', boot: 'Startup', 'review-checks': 'Release checks', review: 'Task review',
} as const
export type Surface = keyof typeof titles
export const isSurface = (value: string): value is Surface => Object.hasOwn(titles, value)
export const asset = (path: string) => import.meta.env.BASE_URL + path
