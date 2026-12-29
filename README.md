# AZET Harness

`azet` is the AI by AZET LLC that gets work done on your own computer, for Mac, Windows and Linux. Say what you want done, in your own words: a stack of tax invoices added up, a form filled in, a spreadsheet made, replies drafted, a folder tidied, a page looked up, a program written or repaired.

AZET Harness(`azet`)는 내 컴퓨터에서 일을 끝까지 해 주는 AZET 의 AI 입니다. 세금계산서 PDF 합치기, 한글 신청서 채우기, 엑셀 만들기, 답장 초안, 폴더 정리처럼 하고 싶은 일을 말로 적으면 됩니다.

## Install · 설치

| | Double-click · 두 번 누르기 | One line · 한 줄 |
|---|---|---|
| Mac | [azet.pkg](https://azet.io/get/harness?on=mac) | `curl -fsSL https://azet.io/install.sh \| sh` |
| Windows | [azet-setup.exe](https://azet.io/get/harness?on=win) | `irm https://azet.io/install.ps1 \| iex` |
| Linux | | `curl -fsSL https://azet.io/install.sh \| sh` |

Homebrew: `brew install azet-llc/tap/azet`

It goes into your own home folder, asks for no password and needs nothing else on the computer. The first run needs no account: it starts with a small free credit, once per network. In a window, with its own browser and on your phone too: [AZET Desktop](https://azet.io/download).

내 홈 폴더에만 설치되고 비밀번호를 묻지 않습니다. 처음에는 가입 없이 무료 크레딧으로 시작합니다. 자세한 안내: [azet.io/products/harness-ko](https://azet.io/products/harness-ko)

## Use

```sh
azet                              # a chat, in the folder with your files
azet "add up the invoices in this folder by supplier"
azet -p "…"                       # one task, print the answer, leave
azet -c                           # go on with the last chat of this folder
azet diff | undo | redo           # what the last work in this folder changed; take it back; do it again
azet review                       # look over what was changed here; it alters nothing
azet --read-only                  # only look
azet --sandbox                    # change files in this folder only
azet doctor                       # is everything all right?
```

It reads PDF, Hangul (HWP, HWPX), Word, Excel, PowerPoint files and photos without the programs that made them, and makes Excel, Word, Hangul and PDF files.

Just type while it works: Enter tells it after this step, Tab when the work is done, Esc stops it. Drop files on the window, paste a picture with Ctrl+V, find a file with `@`, run a command yourself with `!`. Ctrl+O shows every step in full, `?` all the keys. When the work is done, the last lines say which files changed, what was run at the end to check it and what that said, and how to take it all back.

`/help` shows the commands:

- `/plan` shows a plan first and does nothing until you agree to it. `/goal` works on until the goal you gave is met.
- `/undo` takes back what the last work changed, whatever changed it, files that were renamed or deleted too. `/diff` shows it, `/redo` does it again. Kept for a week.
- `/model` changes the model in the middle of the chat.
- `/resume <words>` finds an earlier chat by what was said in it. azet looks there too when you speak of "the quote from last month".
- `/bg` leaves this chat at its work and opens another; `/resume` shows them all and what each does now. `/fork` goes on in a copy, `/tree` shows where the chat branched.
- `/rewind` goes back to something you said, to say it differently, and takes the files back too if you like. `/btw` asks something on the side while the work goes on.
- `/agents` opens the helpers: what each was told, did and said. You can tell one more while it works.
- `/review` looks over what was changed and alters nothing. `/init` writes down in `AGENTS.md` how work is done in a folder.
- `/copy`, `/export`, `/status`, `/effort`, `/permission`, `/ps`.

일하는 중에 그냥 적으면 됩니다. Enter 는 이 단계가 끝나면, Tab 은 일이 다 끝나면 전하고, Esc 는 멈춥니다. 파일은 창에 끌어다 놓고, 그림은 Ctrl+V 로 붙이고, `@` 로 파일을 찾습니다. `?` 를 누르면 단축키가 나옵니다. 일이 끝나면 마지막 줄에 바뀐 파일, 끝에 돌려 확인한 결과, 되돌리는 법이 나옵니다. `/bg` 를 치면 하던 일은 그대로 두고 다른 대화를 열 수 있고, `/resume` 에 모든 대화와 지금 하는 일이 보입니다.

대화 중에 `/help` 를 치면 명령이 나옵니다. `/plan` 은 계획을 먼저 보여 주고 동의한 뒤에 시작하고, `/undo` 는 방금 한 일이 바꾼 파일을 이름을 바꾼 것 · 지운 것까지 그대로 되돌립니다. "지난달에 만든 견적서"처럼 말하면 지난 대화를 찾아봅니다.

## Models of other companies · 다른 회사 모델

AZET AI works from the start. With a key of your own you can use the models of 26 other companies, OpenAI, Anthropic, Google and OpenRouter among them, and Ollama, LM Studio or a server of your own:

```sh
azet login openai                 # or anthropic, google, xai, openrouter, ollama …
azet models                       # what can be chosen now
azet --model openai/gpt-6.2-sol   # this chat works with that model
```

One can lead and the helpers run on another: `{ "model": "azet", "helper": "openai/gpt-6.2-sol" }` in `~/.config/azet/models.json`. On your own key a chat goes straight to that company, not through AZET, and you pay that company.

처음에는 AZET AI 로 일합니다. 내 키가 있으면 `azet login openai` 처럼 연결해 26곳의 모델을 골라 쓰고, 대화 중에 `/model` 로 바꿉니다. 그때 대화는 AZET 를 거치지 않고 그 회사로 바로 갑니다.

## What it asks, and what it keeps to itself

Four things always need your own yes, whatever it was told: paying or ordering, sending or posting something, deleting what cannot be brought back, and giving away a password or key. What you ordered in so many words counts as that yes; words azet wrote for you, or a price you have not seen, are shown to you first. A key azet works with is covered before a model reads the file or the output it turns up in.

- Your own rules, what may run and what never may: `~/.config/azet/policy.json`
- Instructions for a folder: `AGENTS.md`
- Your own tool servers (MCP): `azet mcp`. With them azet can write a short program that calls them many times over: sixty orders looked up and added in one go
- Your own hooks, in the format of Claude Code: `~/.config/azet/hooks.json`. A hook can stop a step or add to it; one that rewrites a step (`updatedInput`) is not followed yet
- For programs: `azet -p --json` streams what happens, `azet -p --schema shape.json` answers as JSON in the shape you give
- What reaches us: counts, and error messages with names, addresses and numbers masked. Never your words or files. Off: `azet telemetry off`

A new version comes by itself once a day (`AZET_NO_UPDATE=1` stops that). To take azet off: `azet uninstall`.

This repository holds release downloads only. azet is proprietary software of AZET LLC (see `LICENSE`). The notices of the open-source software inside are in `NOTICES.txt` in the installation folder.

Questions: hello@azet.io
