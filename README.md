# azet

The AI coding agent by AZET LLC, for Mac, Windows and Linux: tasks side by side, a real browser it can use, terminals for Claude Code, Codex and Gemini CLI, every major model, memory, scheduled tasks, MCP and subagents.

## Install

Mac and Linux:

```sh
curl -fsSL https://azet.io/install.sh | sh      # on a Mac also: brew install azet-llc/tap/azet
```

Windows (PowerShell; needs Git for Windows):

```powershell
irm https://azet.io/install.ps1 | iex
```

Mac app, no terminal needed (signed and notarized): [azet.dmg](https://github.com/azet-llc/azet/releases/latest/download/azet.dmg)

The first run needs no account: it starts with a small free credit, once per network.

## Use

```sh
azet                              # in any project folder
azet -p "fix the failing test"    # one task, then exit
azet -p @shot.png "what is wrong on this screen?"
azet -c                           # carry on the last conversation
azet --ask                        # ask before commands that delete, push or send data out
azet --sandbox                    # writes stay in this folder (Mac and Linux)
azet app                          # tasks side by side in a window (on Windows without its terminals)
azet doctor                       # check this computer's setup
```

Inside azet, `/plan` gets a plan first and changes nothing until you agree, `/undo` puts back the files azet changed (`/redo` takes that back), and `/help` lists the commands you need most. Your own rules: `~/.config/azet/policy.json`. Project instructions: `AGENTS.md`. MCP servers: `azet mcp add`.

This repository holds release downloads only. azet is proprietary software of AZET LLC (see `LICENSE`); third-party components keep their own licenses (`LICENSE-pi`, `THIRD_PARTY_NOTICES.md`).

Questions: hello@azet.io
