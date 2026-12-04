import { readdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
const dir = path.join(root, 'docs/phases')
const folders = (await readdir(dir, { withFileTypes: true })).filter(item => item.isDirectory())
const tasks = new Map()
const surfaces = new Set(['home','about','projects','project-detail','skills','experience','achievements',
  'contact','quick-view','terminal','command-palette','settings','boot','review-checks'])
const index = await readFile(path.join(root, 'MILESTONES.md'), 'utf8')
for (const folder of folders.sort((a, b) => a.name.localeCompare(b.name))) {
  const doc = (await readFile(path.join(dir, folder.name, 'PHASE.md'), 'utf8')).replaceAll('\r', '')
  const blocks = doc.split(/^### /m).slice(1)
  assert(blocks.length, 'Empty phase: ' + folder.name)
  for (const block of blocks) {
    const head = /^\[([ x])\] (P\d{2}-\d{2}) · (.+)/.exec(block)
    assert(head, 'Malformed heading in ' + folder.name)
    const [, mark, id] = head
    assert.equal(id.slice(1, 3), folder.name.slice(0, 2), 'Phase number mismatch for ' + id)
    assert(!tasks.has(id), 'Duplicate ID ' + id)
    const field = label => {
      const line = block.split('\n').find(line => line.startsWith(label + ': '))
      assert(line, id + ' missing ' + label)
      return line.slice(label.length + 2)
    }
    assert(surfaces.has(field('Surface').replaceAll('`', '')), id + ' invalid surface')
    assert.equal(field('Preview'), '`/#review/' + id + '`')
    assert(field('Start in') && field('Deliver') && field('Verify'))
    assert(index.includes('#review/' + id + ')'), id + ' missing from milestone index')
    assert(block.includes('PHASE.md.') && block.includes('stop'), id + ' missing bounded prompt')
    tasks.set(id, { done: mark === 'x', deps: field('Depends on').match(/P\d{2}-\d{2}/g) ?? [] })
  }
}
const visited = new Set()
const visiting = new Set()
function visit(id) {
  if (visited.has(id)) return
  assert(!visiting.has(id), 'Cyclic prerequisite at ' + id)
  visiting.add(id)
  const task = tasks.get(id)
  for (const dep of task.deps) {
    assert(tasks.has(dep), id + ' depends on unknown ' + dep)
    if (task.done) assert(tasks.get(dep).done, id + ' is complete before ' + dep)
    visit(dep)
  }
  visiting.delete(id)
  visited.add(id)
}
for (const id of tasks.keys()) visit(id)
console.log(folders.length + ' phases, ' + tasks.size + ' reviewable tasks, ' +
  [...tasks.values()].filter(t => t.done).length + ' complete.')
