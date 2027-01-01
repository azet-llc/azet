# AZET Harness

**먼저 퇴근하세요. 엑셀, 견적서, 답장까지 다 해 놓을게요.**

말만 하는 AI 말고, 사람처럼 일하는 AI예요. 신청서, 파일 정리, 자료 찾기, 코드까지 한꺼번에 맡기세요. 일마다 맞는지 확인하고, 무엇을 바꿨는지 보여 줘요. 한 번 알려 준 방식은 기억해서 날마다 더 똑똑해져요. Mac · Windows · Linux 에서 쓰고, AZET LLC 가 만들어요.

[Read in English](README.md)

```
> 나 먼저 퇴근할게. 내일 아침까지 이것 좀 해 줘.
  1. 세금계산서 폴더를 엑셀 한 장으로 정리하고 거래처별 합계 내기
  2. 한빛치과에 보낼 견적서 쓰기: 도시락 40개, 한 개 12,000원
  3. 문의 폴더의 세 통에 답장 초안 쓰기
  4. 신청서.hwpx 를 가게정보.txt 내용으로 채우기
  5. 다운로드 폴더를 달마다 나눠 정리하기

  다섯 가지 모두 아침까지 마쳐 두었습니다.

  세금계산서_정리.xlsx   12건, 거래처 4곳, 합계 5,019,960원
  견적서_한빛치과        480,000원에 부가세 10%, 합계 528,000원. 늘 쓰시는 형식대로
  문의/답장              초안 3개, 보내지는 않음
  신청서_작성완료.hwpx   여섯 칸 모두 채움
  다운로드               파일 11개를 10월, 11월, 12월로
```

가게는 연습용으로 지어냈고, 일은 진짜예요(답은 줄여 옮겼어요). 이 다섯 가지를 영어와 한국어로 세 번씩 맡겼더니 서른 건이 모두 맞았어요. 한 번에 1분 반에서 5분 걸렸어요.

azet 이 일하는 동안에는 컴퓨터가 잠들지 않아요. 결제, 발송, 영구 삭제는 시키신 것만 하고, 허락이 필요하면 기다려요.

## 설치

| | 두 번 누르기 | 한 줄 |
|---|---|---|
| Mac | [azet.pkg](https://azet.io/get/harness?on=mac) | `curl -fsSL https://azet.io/install.sh \| sh` |
| Windows | [azet-setup.exe](https://azet.io/get/harness?on=win) | `irm https://azet.io/install.ps1 \| iex` |
| Linux, WSL | | `curl -fsSL https://azet.io/install.sh \| sh` |

Homebrew: `brew install azet-llc/tap/azet`. npm: `npm install -g azet-cli`, 한번 써 보려면 `npx azet-cli`. Alpine 에서는 `apk add bash git` 을 먼저 치세요. ARM 윈도우에도 깔려요.

내 홈 폴더에만 설치되고 비밀번호를 묻지 않아요. 처음에는 가입 없이 작은 무료 크레딧으로 시작해요(네트워크마다 한 번). 창으로 쓰고 싶으면 [AZET Desktop](https://azet.io/download)을 받으세요. 브라우저가 들어 있고 폰에서도 이어져요.

한국어 컴퓨터에서는 화면이 한국어로 나와요. 대화 중에 `/lang en` 을 치면 영어로, `/lang ko` 를 치면 다시 한국어로 바뀌어요.

## 쓰는 법

```sh
azet                              # 파일이 있는 폴더에서 대화 시작
azet "이 폴더의 세금계산서를 거래처별로 합쳐 줘"
azet -p "…"                       # 한 가지만 하고 답을 적은 뒤 끝내기
azet -c                           # 이 폴더의 마지막 대화 이어서 하기
azet diff | undo | redo           # 마지막에 바뀐 것 보기 | 되돌리기 | 다시 하기
azet review                       # 바뀐 것을 검토만 하기
azet -w login-fix                 # Git 작업본을 따로 꺼내서 하기(동시에 시켜도 안 섞여요)
azet --add-dir ../api             # 다른 폴더도 같이 열기
azet --read-only                  # 보기만 하고 아무것도 안 바꾸기
azet --sandbox                    # 이 폴더 안의 파일만 바꾸기
azet doctor                       # 모두 괜찮은지 살펴보기
```

PDF, 한글(HWP · HWPX), 워드, 엑셀, 파워포인트 파일과 사진을 그 프로그램 없이 읽고, 엑셀 · 워드 · 한글 · PDF 파일을 만들어요.

일하는 중에도 그냥 적으면 돼요. Enter 는 이 단계가 끝나면, Tab 은 일이 다 끝나면 전하고, Esc 는 멈춰요. 파일은 창에 끌어다 놓고, 그림은 Ctrl+V 로 붙이고, `@` 로 파일을 찾아요. `?` 를 누르면 단축키가 다 나와요. 일이 끝나면 마지막 줄에 바뀐 파일, 확인한 결과, 되돌리는 법이 나와요.

대화 중에 `/` 를 치면 명령이 다 나와요. 자주 쓰는 것:

- `/undo` 는 방금 한 일이 바꾼 파일을 이름을 바꾼 것 · 지운 것까지 되돌려요. `/diff` 로 보고 `/redo` 로 다시 해요. 일주일 동안 보관해요.
- `/plan` 은 계획을 먼저 보여 주고, 좋다고 하신 뒤에 시작해요. `/goal` 은 정한 목표를 이룰 때까지 이어서 해요.
- `/loop 10분마다 배포가 끝났는지 봐 줘` 는 대화를 열어 둔 동안 정한 시간마다 되풀이해요. 기다리는 동안에는 크레딧을 쓰지 않고, 그 사이에도 이야기할 수 있어요.
- `/bg` 는 하던 일을 그대로 두고 다른 대화를 열어요. `/resume` 에 모든 대화와 지금 하는 일이 보이고, `/resume 견적서` 처럼 치면 지난 대화를 찾아요.
- `/btw` 는 일하는 중에 잠깐 물어볼 때 써요. `/agents` 는 도우미가 무엇을 하는지 보여 주고, 더 시킬 수도 있어요.
- `/phone` 은 하던 대화를 휴대폰에서 이어 가요. 나온 그림을 카메라로 비추면 돼요. `/share` 는 대화를 30일 동안 읽을 수 있는 링크를 만들어요. 둘 다 내 컴퓨터에서 잠가서 보내고, 푸는 열쇠는 저희 서버로 오지 않아요.
- `/rewind` 는 앞의 말로 돌아가요. 파일도 같이 되돌릴 수 있어요. `/fork` 는 복사본에서 이어 가요.
- `/model` 은 대화 중에 모델을 바꿔요.

## 코드 저장소에서

여러 일을 동시에 시키고, 일마다 풀 리퀘스트를 받고, 병합만 하세요. [개발자 안내서](https://azet.io/products/harness-code-ko)

```sh
azet -w login-fix "…"             # 이 일만의 작업본에서 하기(-w "#12": 풀 리퀘스트)
azet commit                       # 여기서 한 일만 커밋하기
azet pr                           # 풀 리퀘스트 올리기. 열려 있으면 고쳐 쓰기
azet watch                        # 병합될 때까지 챙기기: 실패한 검사, 리뷰, 충돌
azet review 12                    # 12번 풀 리퀘스트를 읽기만 하고 검토하기
azet from claude                  # 이 폴더에서 Claude Code 와 하던 일 이어서 하기(codex 도 돼요)
azet servers                      # azet 을 닫아도 남는 서버: start shop "npm run dev", log, stop
```

- `/cloud 결제 테스트를 보강해 줘` 는 커밋된 것의 사본과 함께 일을 AZET 클라우드에 맡겨요. 노트북을 덮어도 계속하고, 고친 것은 새 브랜치로 돌아와요. GitHub 이 없어도 돼요. [클라우드에 있는 것](https://azet.io/products/harness-code-ko#away)
- `AGENTS.md` 와 `CLAUDE.md`, `.claude` 의 스킬 · 명령 · 도우미를 읽어요. 저장소에 든 MCP 서버와 훅은 한 번 보고 켜요: `azet trust`. 풀 리퀘스트를 꺼낸 작업본은 따로 여쭤봐요.
- 팀이 `.claude/settings.json` 의 `deny` 와 `ask` 에 적어 둔 것을 지켜요. 도우미는 제 파일에 적힌 도구만 써요. `allow` 는 가져오지 않아요. 허락은 직접 하시면 돼요.
- 만든 화면은 이 컴퓨터의 Chrome 이나 Edge 로 직접 눌러 봐요. 폰 크기와 컴퓨터 크기로 열어 손님이 하듯 누르고 적으면서, 덮여서 안 눌리는 단추, 눌러도 아무 일이 없는 단추, 화면에 안 보이는 오류를 찾아요.
- 병합과 승인은 하지 않아요. 풀 리퀘스트가 조용하면 `azet watch` 는 크레딧을 쓰지 않아요.
- GitLab 에서는 `azet pr` 이 병합 요청을 올리고 `azet review 12` 가 그것을 읽어요. 따로 깔 것은 없어요. `azet watch` 는 `glab` 에 로그인돼 있으면 거기서도 돼요. 병합 요청마다 검토를 받으려면: [.gitlab-ci.yml](https://azet.io/products/harness-code-ko#auto)
- 검토할 때 볼 것은 기본 브랜치의 `REVIEW.md` 에 적어 두세요.
- `/security-review` 는 바뀐 것에서 남이 해를 끼칠 수 있는 곳만 찾아요. 될 수 있으면 내 컴퓨터에서 직접 해 봐요.
- Zed, 젯브레인, Neovim 에서는 `azet acp` 로 편집기 안에서 일해요. 읽는 파일, 고친 곳, 명령의 출력이 그 자리에 보여요. [넣는 법](https://azet.io/integrations#editor)
- GitHub Actions 에서는 `uses: azet-llc/azet-action@v1` 한 줄이면 새 풀 리퀘스트마다 검토해요. 하고 싶은 말을 적으면 다른 일도 해요. [azet-action](https://github.com/azet-llc/azet-action/blob/main/README.ko.md)
- 일 하나에 쓸 크레딧을 정할 수 있어요: `azet -p --max-credits 50 "…"`. 다 쓰면 무엇을 했고 무엇이 남았는지 말해요.
- 내 프로그램에서도 불러요: `npm install azet-cli` 뒤에 `import { azet } from 'azet-cli'`, `await azet('…')`. [쓰는 법](npm/README.md#in-your-own-program)

## 날마다 더 똑똑해져요

견적서 쓰는 법을 한 번만 알려 주세요. 거래처 이름 뒤에 「귀중」, 부가세는 따로 한 줄, 맨 끝에 유효기간. 다음 견적서부터는 어느 폴더에서든 말하지 않아도 그대로 나와요. 파일 이름 짓는 법, 거래처 사정, 내가 일하는 방식도 마찬가지예요.

기억은 홈 폴더의 `AZET/memory` 에 글 파일로 남아요. 언제든 보고, 고치고, 지울 수 있어요.

## 쓰던 앱 연결하기

대화에 말하면 돼요. "내 노션을 연결해서 다음 주 예약을 엑셀로 정리해 줘. 날마다 손님이 몇 명인지도." 무엇을 연결하는지 azet 이 먼저 보여 주고, 「네」 하고 그 앱의 화면에서 로그인하면 하던 일을 바로 이어서 해요. 다음부터는 어느 대화에서나 쓸 수 있어요.

Claude Code 같은 다른 AI 도구에 맞춰 나온 스킬, 플러그인, MCP 서버도 여기서 써요.

```sh
azet add notion                             # 이름만 적으면 되는 앱과 서비스 44곳
azet add anthropics/skills pdf              # GitHub 에 있는 스킬과 플러그인
azet add npx -y @playwright/mcp@latest      # 도구 서버를 켜는 명령이나 주소
azet add npx skills add obra/superpowers    # 다른 도구의 설명에 나온 설치 줄, 그 앞에 azet add
azet add                                    # 지금 연결된 것과 이름 전부 보기
azet remove notion                          # 다시 빼고, 이 컴퓨터의 로그인도 지우기
```

같이 들어오는 프로그램은 넣기 전에 하나하나 보여 드려요. 그 프로그램은 내 컴퓨터에서 내가 할 수 있는 일을 다 할 수 있으니, 믿는 곳의 것만 넣으세요.

## 다른 회사 모델 쓰기

처음에는 AZET AI 로 일해요. 내 키가 있으면 OpenAI, Anthropic, Google, OpenRouter 등 26곳의 모델과 Ollama, LM Studio, 내 서버도 골라 쓸 수 있어요.

```sh
azet login openai                 # 키를 붙여 넣거나, 엔터를 눌러 ChatGPT 요금제로 로그인
azet login anthropic              # google, xai, openrouter, ollama … 도 같아요
azet models                       # 고를 수 있는 모델 보기
azet --model openai/gpt-6.2-sol   # 이 대화는 이 모델로
```

내 키로 쓰는 대화는 AZET 를 거치지 않고 그 회사로 바로 가고, 요금도 그 회사에 내요.

## 정하는 건 나

결제나 주문, 보내거나 올리기, 아주 지우기, 비밀번호나 키 알려 주기. 이 네 가지는 시키신 것만 해요. 보낼 글을 azet 이 썼거나 처음 보는 가격이 나오면 먼저 보여 드려요. 남이 돌리고 있는 프로그램을 말없이 끄지 않고, 알려 주지 않은 로그인을 찾아다니지도 않아요.

azet 의 키와 내 프로젝트의 키 · 비밀번호는 모델이 읽기 전에 가려요. `.env` 의 그 줄을 고치거나 명령에 쓸 때는 azet 이 진짜 값을 넣어요.

- 해도 되는 것과 절대 안 되는 것 정하기: `~/.config/azet/policy.json`. 여기에 `"hosts": ["registry.npmjs.org", "*.github.com"]` 을 적으면 `azet --sandbox` 는 그 주소에만 접속해요. Claude Code 에 적어 둔 `allowedDomains` 도 지켜요. 윈도우에서는 `HTTPS_PROXY` 를 따르지 않는 프로그램까지는 막지 못해요.
- 폴더마다 일하는 법: `AGENTS.md`
- 내 도구 서버(MCP): `azet mcp`
- 훅은 Claude Code 형식 그대로: `~/.config/azet/hooks.json`. 명령, 주소, MCP 서버의 도구, 모델에게 묻는 말, 직접 확인하는 도우미 가운데 무엇이든 훅이 돼요. 단계를 막거나, 고쳐 쓰거나(`updatedInput`), 먼저 여쭤보게 하거나, 말을 보탤 수 있어요
- 회사 네트워크에서는 `HTTPS_PROXY` 를 거쳐 나가고, 컴퓨터가 믿는 인증서를 믿어요
- 환경 변수에 든 키는 셸에서 빼 둬요. 명령에 필요한 것은 이름을 적어 주세요: `AZET_ENV=NPM_TOKEN azet`
- 우리에게 오는 것은 쓴 횟수와, 이름 · 주소 · 숫자를 가린 오류 문구뿐이에요. 하신 말과 파일은 보내지 않아요. 끄기: `azet telemetry off`

쓰는 법이 궁금하면 azet 에게 물어보세요. 무엇이 되고 안 되는지 알고 있어요. 안 되는 것이나 바라는 것은 대화에서 `/feedback`, 터미널에서 `azet feedback` 으로 보내 주세요.

새 버전으로 스스로 바뀌어요(`AZET_NO_UPDATE=1` 로 꺼요). AZET 이 서명한 것만 받고, 문제가 생긴 버전은 저절로 앞 버전으로 되돌려요. [버전마다 바뀐 것](https://github.com/azet-llc/azet/releases). 지우기: `azet uninstall`

이 저장소에는 내려받는 파일만 있어요. azet 은 AZET LLC 의 소프트웨어예요(`LICENSE`). 안에 든 오픈소스의 고지는 설치 폴더의 `NOTICES.txt` 에 있어요.

문의: hello@azet.io
