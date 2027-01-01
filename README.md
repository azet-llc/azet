# AZET Harness

**Go home. The spreadsheet, the quote and the replies will be done.**

Chatbots talk. AZET works like a person. Leave it the whole list: spreadsheets, quotes, replies, forms, files, research, code. It does each job, checks it and shows you every change. It remembers how you like things done, so it gets smarter every day. For Mac, Windows and Linux, by AZET LLC.

[한국어로 읽기](README.ko.md)

```
> I'm heading home. Please have these done by morning:
  1. Put the invoices folder into one spreadsheet, with a total for each supplier
  2. Write a quote for Cedar Dental: 40 box lunches at $12 each
  3. Draft replies to the three emails in the mail folder
  4. Fill in vendor-form.docx from shop.txt
  5. Sort the downloads folder into a folder for each month

  All five jobs are finished and saved in the work folder.

  invoices-summary.xlsx    12 invoices, 4 suppliers, $5,678.79
  quote-cedar-dental.docx  $480 + 8% tax = $518.40, in your usual quote style
  replies                  three drafts, nothing sent
  vendor-form.docx         all six boxes filled
  downloads                11 files into October, November and December
```

The café is made up, the work is real, and the answer is shortened. We left azet these five jobs six times, in English and in Korean. All thirty came out right, in 1½ to 5 minutes a time.

Your computer stays awake while azet works. It never pays, sends or permanently deletes anything you didn't ask for: if it needs a yes, it waits for you.

## Install

| | Double-click | One line |
|---|---|---|
| Mac | [azet.pkg](https://azet.io/get/harness?on=mac) | `curl -fsSL https://azet.io/install.sh \| sh` |
| Windows | [azet-setup.exe](https://azet.io/get/harness?on=win) | `irm https://azet.io/install.ps1 \| iex` |
| Linux, WSL | | `curl -fsSL https://azet.io/install.sh \| sh` |

Homebrew: `brew install azet-llc/tap/azet`. npm: `npm install -g azet-cli`, or `npx azet-cli` to try it. On Alpine, run `apk add bash git` first. Windows on ARM works too.

It installs into your home folder without a password. You don't need an account to start: the first run comes with a small free credit, once per network. If you'd rather have a window, a built-in browser and your phone along, get [AZET Desktop](https://azet.io/download).

## Use it

```sh
azet                              # start a chat in the folder with your files
azet "add up the invoices in this folder by supplier"
azet -p "…"                       # do one task, print the answer and exit
azet -c                           # continue the last chat in this folder
azet diff | undo | redo           # show the last changes here, undo them, redo them
azet review                       # review the changes here without touching anything
azet -w login-fix                 # work in a Git checkout of its own, so jobs side by side never mix
azet --add-dir ../api             # open another folder too
azet --read-only                  # look but change nothing
azet --sandbox                    # change files in this folder only
azet doctor                       # check that everything works
```

It reads PDF, Word, Excel, PowerPoint, Hangul (HWP, HWPX) files and photos without the apps that made them, and it makes Excel, Word, Hangul and PDF files.

Keep typing while it works. Enter sends your message after the current step, Tab saves it for when the work is done, Esc stops. Drag files into the window, paste a picture with Ctrl+V, find a file with `@`, or run a command yourself with `!`. `?` shows every shortcut. When a job is done, the last lines tell you which files changed, how the result was checked and how to undo it.

Type `/` in a chat to see all the commands. The ones you'll use most:

- `/undo` puts back every file the last job changed, even renamed or deleted ones. `/diff` shows the changes, `/redo` brings them back. Kept for a week.
- `/plan` shows you the plan and waits for your OK before anything changes. `/goal` keeps working until the goal you set is met.
- `/loop 10m is the deploy through?` does something again and again while the chat is open. Waiting uses no credit, and you can go on talking meanwhile.
- `/bg` keeps a job running while you open another chat. `/resume` lists every chat and what each one is doing. `/resume invoice` finds an old one by what was said in it.
- `/btw` asks a side question while the work keeps going. `/agents` shows the helpers azet started and lets you message them.
- `/phone` continues the chat on your phone: point the camera at the code. `/share` makes a link that lets somebody read the chat for 30 days. Both are encrypted on your computer, and the key is never sent to our server.
- `/rewind` goes back to an earlier message, and can take your files back with it. `/fork` continues in a copy.
- `/model` switches models in the middle of a chat.

## In your repository

Open several jobs at once, get a pull request out of each, and do the merge yourself. [Guide for developers](https://azet.io/products/harness-code)

```sh
azet -w login-fix "…"             # a checkout of its own for this job (-w "#12": a pull request)
azet commit                       # commit what was done here, and only that
azet pr                           # open a pull request, or bring the open one up to date
azet watch                        # look after it until the merge: failed checks, reviews, conflicts
azet review 12                    # review pull request 12 without touching anything
azet from claude                  # carry on your last Claude Code chat in this folder (or: codex)
azet servers                      # servers that stay on when azet is closed: start shop "npm run dev", log, stop
```

- `/cloud add tests for the payments` hands a job to AZET's cloud, with a copy of what is committed here. It goes on with your laptop closed, and what it commits comes back as a new branch. It needs no GitHub. [What the cloud has](https://azet.io/products/harness-code#away)
- azet reads `AGENTS.md` and `CLAUDE.md`, and the skills, commands and helpers in `.claude`. MCP servers and hooks that a repository brings run once you've seen them and said yes: `azet trust`. The checkout of a pull request is asked about separately.
- What your team lists under `deny` and `ask` in `.claude/settings.json` holds here too, and a helper has only the tools its page gives it. `allow` isn't taken over: that's for you to decide.
- It tries out the pages it builds, with the Chrome or Edge on your computer: as wide as a phone or a computer, clicking and typing the way a visitor would. It finds buttons that something else covers, buttons that do nothing, and errors that never show on the page.
- It never merges or approves. While a pull request is quiet, `azet watch` uses no credit.
- On GitLab, `azet pr` opens a merge request and `azet review 12` reads one, with nothing else to install. `azet watch` works there once you're signed in to `glab`. To have every merge request reviewed: [.gitlab-ci.yml](https://azet.io/products/harness-code#auto)
- Keep a `REVIEW.md` on your default branch to say what a review should look at.
- `/security-review` looks only for what somebody could do harm with in your changes. Where it can, it tries that on your computer.
- In Zed, JetBrains IDEs and Neovim, `azet acp` works inside the editor: each file it reads, each change and the output of each command show up there. [How to set it up](https://azet.io/integrations#editor)
- On GitHub Actions, `uses: azet-llc/azet-action@v1` reviews every new pull request, or does a job in your own words. [azet-action](https://github.com/azet-llc/azet-action)
- One task can have a limit: `azet -p --max-credits 50 "…"`. At the limit azet says what is done and what is left.

## Smarter every day

Tell it once how you write a quote: the customer's name in capitals, tax on its own line, "Valid for 14 days" at the bottom. The next quote comes out that way, in any folder, without a reminder. The same goes for how you name files, who your customers are and how you like things done.

What it remembers is kept as plain text in the `AZET/memory` folder in your home folder. You can read it, change it or delete it.

## Connect your apps

Say it in the chat: "Connect my Notion, then put next week's bookings into a spreadsheet, with the guests for each day." azet shows you what it's about to connect, you say yes and sign in on the app's own page, and it goes straight on with the job. After that it's there in every chat.

Skills, plugins and MCP servers made for Claude Code and other AI tools work here too:

```sh
azet add notion                             # one of 44 apps and services it knows by name
azet add anthropics/skills pdf              # skills and plugins from GitHub
azet add npx -y @playwright/mcp@latest      # a tool server, by its command or its address
azet add npx skills add obra/superpowers    # the install line from a README, with azet add in front
azet add                                    # what you have connected, and all the names
azet remove notion                          # take one off again, and sign out of it here
```

Notion, Stripe, PayPal, Square, Airtable, Canva, Dropbox, Calendly, monday.com, ClickUp, Todoist, Linear, Typeform, Klaviyo, Intercom, Zapier, Miro, Wix and Webflow all connect by name. azet shows you every program that a skill or a server brings before you say yes. Those programs can do whatever you can on your computer, so add only what you trust.

## Use other companies' models

AZET AI works right away. With your own key you can also use models from 26 other companies, including OpenAI, Anthropic, Google and OpenRouter, plus Ollama, LM Studio or a server of your own.

```sh
azet login openai                 # paste your key, or press Enter to sign in with your ChatGPT plan
azet login anthropic              # or google, xai, openrouter, ollama …
azet models                       # list the models you can use
azet --model openai/gpt-6.2-sol   # use this one for this chat
```

One model can lead while the helpers run on another: `{ "model": "azet", "helper": "openai/gpt-6.2-sol" }` in `~/.config/azet/models.json`. With your own key, a chat goes straight to that company instead of through AZET, and you pay that company.

## You stay in charge

azet never does these four things unless you ask for them: pay or order something, send or post something, delete something for good, or give away a password or key. If it wrote the message itself, or found a price you haven't seen, it shows you first. It also doesn't end a program somebody else is running, or go looking for a sign-in you didn't point it to.

Keys and passwords, azet's own and your project's, are hidden before a model reads the file or output they appear in. When azet edits a line of your `.env` or uses it in a command, it puts the real value back.

- Your rules for what may run and what never may: `~/.config/azet/policy.json`. With `"hosts": ["registry.npmjs.org", "*.github.com"]` in it, `azet --sandbox` connects to those hosts only. The `allowedDomains` you have for Claude Code count too. On Windows, a program that ignores `HTTPS_PROXY` isn't stopped.
- Instructions for a folder: `AGENTS.md`
- Your MCP servers: `azet mcp` tries each one. azet can also write a short program that calls them many times over, like sixty orders looked up and added in one go
- Your hooks, in Claude Code's format: `~/.config/azet/hooks.json`. A hook is a command, an address, a tool of an MCP server, a question to the model or a helper that checks for itself. It can stop a step, rewrite it (`updatedInput`), have you asked first or add to it
- On a company network: azet goes through `HTTPS_PROXY` and trusts the certificates your computer trusts
- Keys in environment variables stay out of the shell. Name the ones a command needs: `AZET_ENV=NPM_TOKEN azet`
- For scripts: `azet -p --json` streams events, and `azet -p --schema shape.json` answers in JSON that matches your schema
- In your own program: `npm install azet-cli`, then `import { azet } from 'azet-cli'` and `await azet('…')`. [How](npm/README.md#in-your-own-program)
- What we receive: usage counts, and error messages with names, addresses and numbers masked. Never your words or files. Turn it off with `azet telemetry off`

Not sure how something works? Ask azet: it knows what it can do and what it can't. Something wrong or missing? `/feedback` in a chat or `azet feedback` in a terminal, and your words reach us.

azet updates itself (`AZET_NO_UPDATE=1` turns that off). It installs only what AZET has signed, and goes back by itself from a version that turns out to have a mistake. [What changed in each version](https://github.com/azet-llc/azet/releases). To remove it: `azet uninstall`.

This repository holds release downloads only. azet is proprietary software of AZET LLC (see `LICENSE`). Notices for the open-source software inside are in `NOTICES.txt` in the installation folder.

Questions: hello@azet.io
