export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  featured: boolean
  image?: string      // a file under public/; leave it out to show the media placeholder
  imageAlt?: string
}

// Sample records: replace them with your own projects. Ids must be unique.
export const projects: Project[] = [
  { id: 'project-one', title: '[PROJECT NAME 1]', description: '[PROJECT DESCRIPTION]', tags: ['[TECHNOLOGY]'],
    featured: true, image: 'art/astra-core.webp', imageAlt: '[PROJECT SCREENSHOT]' },
  { id: 'project-two', title: '[PROJECT NAME 2]', description: '[PROJECT DESCRIPTION]', tags: ['[TECHNOLOGY]'],
    featured: true, image: 'art/profile-sculpture.webp', imageAlt: '[PROJECT SCREENSHOT]' },
  { id: 'project-three', title: '[PROJECT NAME 3]', description: '[PROJECT DESCRIPTION]', tags: ['[TECHNOLOGY]'],
    featured: false },
]
