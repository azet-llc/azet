// azet for programs: import { azet } from 'azet-cli'
// It starts the azet that the command starts, as `azet -p --json`, and hands on what that one tells: whatever the command can do, a program can.
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const LAUNCHER = fileURLToPath(new URL('./azet.js', import.meta.url))
const TAKES = { model: '--model', effort: '--effort', resume: '--resume', fork: '--fork', maxSteps: '--max-steps', maxCredits: '--max-credits' }, IS = { readOnly: '--read-only', sandbox: '--sandbox', noTools: '--no-tools', noSession: '--no-session' }

/** One job. Wait for it, and there is its result; go through it, and there is each step as it comes. */
export function azet(task, options = {}) {
  const { cwd, addDirs = [], schema, env, apiKey, signal, onLog } = options, args = ['-p', '--json']
  for (const [k, flag] of Object.entries(TAKES)) if (options[k] !== undefined) args.push(flag, String(options[k]))
  for (const [k, flag] of Object.entries(IS)) if (options[k]) args.push(flag)
  for (const d of addDirs) args.push('--add-dir', d)
  const dir = schema && mkdtempSync(join(tmpdir(), 'azet-sdk-')); if (dir) { writeFileSync(join(dir, 'schema.json'), JSON.stringify(schema)); args.push('--schema', join(dir, 'schema.json')) }
  const long = task.length > 20_000; if (!long) args.push('--', task) // a command line has an end, on Windows after 32,767 characters
  const child = spawn(process.execPath, [LAUNCHER, ...args], { cwd, env: { ...process.env, ...(apiKey ? { AZET_API_KEY: apiKey } : {}), ...env }, stdio: [long ? 'pipe' : 'ignore', 'pipe', 'pipe'], windowsHide: true })
  child.stdin?.on('error', () => {}).end(task)
  const stop = () => { if (process.platform === 'win32') spawn('taskkill', ['/pid', String(child.pid), '/t', '/f'], { stdio: 'ignore', windowsHide: true }); else child.kill('SIGTERM') }
  if (signal?.aborted) stop(); else signal?.addEventListener('abort', stop, { once: true })

  const seen = [], waiting = new Set(), wake = () => { for (const w of waiting) w(); waiting.clear() }; let session, last, over = false, log = ''
  child.stderr.setEncoding('utf8').on('data', (t) => { log = (log + t).slice(-4000); onLog?.(t) })
  const read = (async () => { for await (const line of createInterface({ input: child.stdout })) { let e; try { e = JSON.parse(line) } catch { continue } if (e.type === 'session') session = e.id; if (e.type === 'done') last = e; seen.push(e); wake() } })()
  const ended = Promise.all([new Promise((ok, no) => { child.once('error', no); child.once('close', ok) }), read]).then(() => {
    if (signal?.aborted) throw signal.reason
    if (!last) throw new Error(log.trim().split('\n').slice(-5).join('\n') || 'azet ended without a word') // it never began: a key that does not hold, an option it does not know
    return { ok: last.ok, answer: last.answer, data: schema && last.ok ? JSON.parse(last.answer) : undefined, why: last.why, session, steps: last.steps, credits: last.credits }
  }).finally(() => { over = true; wake(); signal?.removeEventListener('abort', stop); if (dir) rmSync(dir, { recursive: true, force: true }) })
  ended.catch(() => {}) // whoever waits for it hears of it
  return {
    then: (ok, no) => ended.then(ok, no), catch: (no) => ended.catch(no), finally: (f) => ended.finally(f), stop,
    async *[Symbol.asyncIterator]() { for (let n = 0; ; n++) { while (n >= seen.length && !over) await new Promise((ok) => waiting.add(ok)); if (n >= seen.length) break; yield seen[n] } await ended },
  }
}
export default azet
