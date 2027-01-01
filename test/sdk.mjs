// The library of npm/, against an azet that only says what it was started with: node test/sdk.mjs
import assert from 'node:assert/strict'
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { azet } from '../npm/sdk.mjs'

const home = mkdtempSync(join(tmpdir(), 'azet-')), at = join(home, 'versions/1'); for (const d of ['bin', 'app']) mkdirSync(join(at, d), { recursive: true }); writeFileSync(join(home, 'current'), '1')
if (process.platform === 'win32') copyFileSync(process.execPath, join(at, 'bin/azet-agent.exe')); else { writeFileSync(join(at, 'bin/azet-agent'), `#!/bin/sh\nexec "${process.execPath}" "$@"\n`); chmodSync(join(at, 'bin/azet-agent'), 0o755) }
writeFileSync(join(at, 'app/azet.mjs'), `
import { readFileSync } from 'node:fs'
const args = process.argv.slice(2), has = (f) => args.includes(f), put = (e) => console.log(JSON.stringify(e)), at = args.indexOf('--'), task = at < 0 ? readFileSync(0, 'utf8') : args[at + 1]
if (task === 'broken') { console.error('azet: no such thing'); process.exit(1) }
put({ type: 'session', id: 's-1' }); console.log('not a step')
if (task === 'forever') setInterval(() => {}, 1000)
else {
  put({ type: 'text', text: task.slice(0, 20) })
  const shape = has('--schema') && JSON.parse(readFileSync(args[args.indexOf('--schema') + 1], 'utf8')), told = shape ? { shape } : { args: args.slice(0, at < 0 ? undefined : at), length: task.length, key: process.env.AZET_API_KEY }
  put({ type: 'done', ok: task !== 'no', answer: JSON.stringify(told), steps: 1, ...(task === 'no' ? { why: 'because' } : {}) })
}
`)
const env = { AZET_HOME: home }, steps = [], late = []

const job = azet('-x is no option', { env, cwd: home, model: 'm', maxCredits: 5, readOnly: true, sandbox: false, addDirs: ['a', 'b'], apiKey: 'azk_x' })
for await (const s of job) steps.push(s.type)
const r = await job, told = JSON.parse(r.answer)
assert.deepEqual(steps, ['session', 'text', 'done']); for await (const s of job) late.push(s.type); assert.deepEqual(late, steps, 'gone through once more')
assert.deepEqual(told.args, ['-p', '--json', '--model', 'm', '--max-credits', '5', '--read-only', '--add-dir', 'a', '--add-dir', 'b'])
assert.equal(told.key, 'azk_x'); assert.equal(told.length, 15); assert.equal(r.session, 's-1'); assert.equal(r.ok, true)

assert.equal(JSON.parse((await azet('x'.repeat(50_000), { env })).answer).length, 50_000, 'longer than a command line may be')
assert.deepEqual((await azet('shape', { env, schema: { type: 'object' } })).data, { shape: { type: 'object' } })
const no = await azet('no', { env }); assert.equal(no.ok, false); assert.equal(no.why, 'because')
await assert.rejects(async () => { await azet('broken', { env }) }, /no such thing/)
await assert.rejects(async () => { for await (const _ of azet('broken', { env })); }, /no such thing/)
const stop = new AbortController(); setTimeout(() => stop.abort(new Error('enough')), 600)
await assert.rejects(async () => { await azet('forever', { env, signal: stop.signal }) }, /enough/)
assert.equal((await Promise.all([1, 2, 3].map((n) => azet(`${n}`, { env })))).length, 3)

rmSync(home, { recursive: true }); console.log('ok')
