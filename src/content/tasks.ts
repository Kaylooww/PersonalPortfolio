import { isSurface, type Surface } from './sections'

export interface Task {
  id: string
  name: string
  phase: string
  done: boolean
  surface: Surface
  deliver: string
  verify: string
}

const documents = import.meta.glob<string>('../../docs/phases/*/PHASE.md', {
  query: '?raw', import: 'default', eager: true,
})

function field(body: string, label: string) {
  const line = body.split('\n').find(line => line.startsWith(label + ': '))
  if (!line) throw new Error('Missing phase field: ' + label)
  return line.slice(label.length + 2).trim()
}

function parsePhase(source: string): Task[] {
  const [intro, ...blocks] = source.replaceAll('\r', '').split(/^### /m)
  const phase = intro.split('\n')[0].replace(/^# /, '')
  return blocks.map(body => {
    const heading = /^\[([ x])\] (P\d{2}-\d{2}) · ([^\n]+)/.exec(body)
    const surface = field(body, 'Surface').replaceAll('`', '')
    if (!heading || !isSurface(surface)) throw new Error('Invalid task in ' + phase)
    return { id: heading[2], name: heading[3], phase, done: heading[1] === 'x',
      surface, deliver: field(body, 'Deliver'), verify: field(body, 'Verify') }
  })
}

export const tasks = Object.keys(documents).sort().flatMap(path => parsePhase(documents[path]))
export const phases = [...new Set(tasks.map(task => task.phase))]
export const taskById = new Map(tasks.map(task => [task.id, task]))
