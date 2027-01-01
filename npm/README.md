# azet-cli

The AI agent for your terminal. It works in your repository, opens pull requests and reviews them, and does the spreadsheets and paperwork too. Mac, Windows, Linux.

```sh
npm install -g azet-cli   # then type: azet
npx azet-cli              # or try it without installing anything by npm
```

```sh
azet                                    # a chat in this folder
azet "the tests fail. find out why"     # a chat that starts with a job
azet -p "summarize what changed"        # one job, the answer, done
azet -w login-fix                       # a checkout of its own for each job
azet review "#12"                       # reads a pull request and touches nothing
```

- **No key needed to try it.** The first start comes with a small free credit, once per network. `azet login` signs you in.
- **Your team's setup works as it is:** `AGENTS.md`, `CLAUDE.md`, and the skills, commands, helpers, hooks and rules in `.claude`.
- **It doesn't pay, send or delete anything you didn't ask for**, and `/undo` puts your files back.

Guide for developers: https://azet.io/products/harness-code · GitHub Action: https://github.com/azet-llc/azet-action

## In your own program

```js
import { azet } from 'azet-cli'

const { answer } = await azet('why does the build fail?', { cwd: 'app', readOnly: true })
```

An answer in a shape of your own, and a limit:

```js
const { ok, data, why, credits } = await azet('which routes have no test?', {
  maxCredits: 50,
  schema: { type: 'object', properties: { routes: { type: 'array', items: { type: 'string' } } }, required: ['routes'] },
})
```

Each step as it comes, and another job in the same chat afterwards:

```js
const job = azet('make the tests green again')
for await (const step of job) if (step.type === 'tool') console.log(step.name, step.arguments)
const { session } = await job
await azet('now write down in CHANGELOG.md what you changed', { resume: session })
```

It starts the same azet as the command, with the sign-in of the computer, `AZET_API_KEY` or `apiKey`. Jobs can run side by side. All options and steps are in the types. In other languages: run `azet -p --json "task"` and read a line of JSON for each step, the last of them with `"type": "done"`.

## What this package is

A small launcher and the library above, without dependencies and without an install script. The first time you start it, it fetches azet into `~/.azet` with the installer from https://azet.io (about 65 MB, with its own Node). After that it only starts azet, which keeps itself up to date and installs nothing that isn't signed by AZET. To take it off, `azet uninstall` shows you the line that removes `~/.azet`. Then `npm uninstall -g azet-cli`.

---

터미널에서 일하는 AI예요. 저장소에서 일하고, 풀 리퀘스트를 올리고 검토해요. 스프레드시트와 서류도 해요. `npm install -g azet-cli` 를 치고 `azet` 으로 시작하세요. 한국어 안내: https://azet.io/products/harness-code-ko
