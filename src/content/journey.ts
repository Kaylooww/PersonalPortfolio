export interface JourneyEntry {
  id: string            // unique
  kind: 'Work experience' | 'Education' | 'Internship' | 'Milestone'
  title: string         // the line under the kind, for example a job title, degree or milestone
  role: string          // role and organization appear when the entry is expanded; empty ones are left out
  organization: string
  start: string         // 'YYYY-MM' (shown as 'Jun 2024') or 'YYYY'; it sets the timeline order
  end: string           // 'YYYY-MM', 'YYYY' or 'Present'; empty for a single date
  details: string
}

// 'newest-first' or 'oldest-first'. Entries with the same start keep the order written below.
export const journeyOrder: 'newest-first' | 'oldest-first' = 'newest-first'

// Sample records: replace them with your own education, work, internships and milestones.
export const journey: JourneyEntry[] = [
  { id: 'work', kind: 'Work experience', title: '[EXPERIENCE]', role: '[ROLE]', organization: '[ORGANIZATION]',
    start: '[DATE]', end: '', details: '[EXPERIENCE DETAILS]' },
  { id: 'education', kind: 'Education', title: '[EDUCATION]', role: '[DEGREE]', organization: '[SCHOOL]',
    start: '[DATE]', end: '', details: '[EDUCATION DETAILS]' },
  { id: 'internship', kind: 'Internship', title: '[INTERNSHIP]', role: '[ROLE]', organization: '[ORGANIZATION]',
    start: '[DATE]', end: '', details: '[INTERNSHIP DETAILS]' },
  { id: 'milestone', kind: 'Milestone', title: '[MILESTONE]', role: '', organization: '',
    start: '[DATE]', end: '', details: '[MILESTONE DETAILS]' },
]
