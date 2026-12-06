export interface Achievement {
  id: string              // unique
  kind: 'Achievement' | 'Certification'
  name: string
  organization: string
  date: string            // shown as written, for example 'Jun 2024'
  description: string
  image?: string          // a certificate image under public/, for example 'certificates/aws.webp'; leave it out if there is none
  imageAlt?: string
}

// Sample records: replace them with your own achievements and certifications.
export const achievements: Achievement[] = [
  { id: 'achievement', kind: 'Achievement', name: '[ACHIEVEMENT]', organization: '[ORGANIZATION]', date: '[DATE]', description: '[DESCRIPTION]' },
  { id: 'certification', kind: 'Certification', name: '[CERTIFICATION]', organization: '[ORGANIZATION]', date: '[DATE]', description: '[DESCRIPTION]' },
]
