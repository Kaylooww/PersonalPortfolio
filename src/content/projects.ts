export interface Project {
  id: string          // letters, numbers and dashes; it becomes the #project-detail/<id> address
  title: string
  description: string // the card text and the project overview
  tags: string[]      // shown as Technologies
  category: string    // a filter chip, for example 'Web', 'Mobile' or 'Other'
  featured: boolean
  image?: string      // a file under public/, used on the card and as the screenshot; leave it out for a placeholder
  imageAlt?: string
  video?: string      // a video file under public/, for example 'media/project-one.mp4'
  role: string
  problem: string
  solution: string
  features: string[]
  repository: string  // full URLs; an empty one shows a "not linked yet" placeholder
  demo: string
}

const details = { role: '[MY ROLE]', problem: '[PROBLEM]', solution: '[SOLUTION]', features: ['[KEY FEATURE]', '[KEY FEATURE]'],
  repository: '', demo: '' }

// Sample records: replace them with your own projects. Ids must be unique.
export const projects: Project[] = [
  { id: 'project-one', title: '[PROJECT NAME 1]', description: '[PROJECT DESCRIPTION]', tags: ['[TECHNOLOGY]'], category: 'Web',
    featured: true, image: 'art/astra-core.webp', imageAlt: '[PROJECT SCREENSHOT]', ...details },
  { id: 'project-two', title: '[PROJECT NAME 2]', description: '[PROJECT DESCRIPTION]', tags: ['[TECHNOLOGY]'], category: 'Mobile',
    featured: true, image: 'art/profile-sculpture.webp', imageAlt: '[PROJECT SCREENSHOT]', ...details },
  { id: 'project-three', title: '[PROJECT NAME 3]', description: '[PROJECT DESCRIPTION]', tags: ['[TECHNOLOGY]'], category: 'Other',
    featured: false, ...details },
]
