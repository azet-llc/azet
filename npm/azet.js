#!/usr/bin/env node
// azet by way of npm. The first start fetches azet itself with its own installer (https://azet.io/install.sh, install.ps1 on Windows) into ~/.azet.
// From then on this only starts it: azet keeps itself up to date, and takes nothing that is not signed by AZET.
'use strict'
const { spawn, spawnSync } = require('child_process'), { readFileSync } = require('fs'), { constants, homedir } = require('os'), { join } = require('path')
const win = process.platform === 'win32', home = process.env.AZET_HOME || join(homedir(), '.azet')
const current = () => { try { return readFileSync(join(home, 'current'), 'utf8').trim() } catch { return '' } }

function start() {
  const at = join(home, 'versions', current()), azet = spawn(join(at, 'bin', win ? 'azet-agent.exe' : 'azet-agent'), [join(at, 'app', 'azet.mjs'), ...process.argv.slice(2)], { stdio: 'inherit' })
  for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => { if (s !== 'SIGINT') azet.kill(s) }) // ctrl+c reaches it by itself
  azet.on('error', (e) => { process.stderr.write(`azet: ${e.message}\n`); process.exit(1) })
  azet.on('exit', (code, signal) => process.exit(signal ? 128 + (constants.signals[signal] || 0) : code))
}
async function install() {
  process.stderr.write(`azet is not on this computer yet. Fetching it into ${home} (about 65 MB, once)\n`)
  // What it says goes to stderr: of `npx azet-cli -p "…" | jq` the answer alone goes on. AZET_PREPARE: PATH stays as it is, npm has seen to that.
  const run = (cmd, args, input) => spawnSync(cmd, args, { stdio: [input ? 'pipe' : 'ignore', 2, 2], input, env: Object.assign({}, process.env, { AZET_PREPARE: '1', AZET_NODE: process.execPath }) })
  if (win) run('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', 'irm https://azet.io/install.ps1 | iex'])
  else if (!spawnSync('curl', ['--version']).error) run('sh', ['-c', 'curl -fsSL https://azet.io/install.sh | sh'])
  else { // a small container, such as node:24-slim
    const r = await fetch('https://azet.io/install.sh').catch((e) => process.stderr.write(`${e.cause || e}\n`))
    if (r.ok) run('sh', ['-s'], await r.text())
  }
  if (!current()) { process.stderr.write('azet could not be fetched. Other ways to get it: https://azet.io/products/harness\n'); process.exit(1) }
}
if (current()) start(); else install().then(start)
