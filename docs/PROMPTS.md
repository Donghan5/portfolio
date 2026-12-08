# 붙여넣을 프롬프트 모음 (순서대로)

준비: 이 폴더의 `00-decisions.md`, `03-claude-integration.md`, `04-redesign.md`를 레포의 `docs/tasks/`에 넣고
(기존 03은 덮어쓰기), `docs/design/`에 `home.dc.html`, `status.dc.html`을 넣는다.

---

## ① 지금 돌고 있는 Codex 세션에 (방향 수정)

```
방향이 바뀌었어. 레포 루트의 docs/tasks/00-decisions.md 를 읽어. 이 문서가 02번 문서보다 우선이야.
챗봇 기능을 완전히 없앤다. 02번 문서의 A·B 섹션은 취소하고 아래대로 해줘.

1. 이미 만든 frontend/api/ 전체(chat.ts, health.ts, _lib/, cron/)와 evals/, 관련 테스트는 삭제(또는 해당 커밋 revert).
2. groq-sdk, @upstash/ratelimit, @upstash/redis 를 추가했다면 제거. 다른 테스트가 없으면 vitest 도 제거.
3. CommandPalette.tsx 를 삭제. 이걸 import 하는 곳이 Claude 소유 파일(App.tsx 등)이면 수정하지 말고 보고에 "Claude가 제거할 것"으로 적어.
4. C(삭제 정리)와 D(Prettier 설정, CI)는 그대로 진행. CI는 lint + build 만. .env.example 은 만들지 마.
5. 끝나면 최종 보고를 레포 루트의 docs/tasks/report-02.md 로 저장. 수동 작업 목록에 포함:
   Groq API 키 폐기, Render 서비스 삭제, Supabase documents 테이블·match_documents 함수 삭제,
   Vercel 환경변수 VITE_API_URL·SUPABASE_*·CRON_SECRET·GROQ_* 제거.
```

## ② 지금 돌고 있는 Claude Code 세션에 (방향 수정)

```
방향이 바뀌었어. 레포 루트의 docs/tasks/00-decisions.md 를 읽어. 이 문서가 01번 문서보다 우선이야.
- 챗봇은 완전히 없앤다. content/types.ts 의 faq 필드와 데이터는 뺀다.
- 'Portfolio RAG' 프로젝트는 featured: false 로 내리고 TODO(donghan) 표시.
- App.tsx 등 네 소유 파일에서 CommandPalette import/렌더링을 제거 (컴포넌트 파일 자체는 Codex가 지운다).
- 디자인은 지금 바꾸지 마 (04 단계에서 한다). 데이터 흐름 정리만 끝내.
끝나면 최종 보고를 레포 루트의 docs/tasks/report-01.md 로 저장.
```

## ③ 둘 다 끝나면 — 레포 루트(main)에서 새 Claude Code 세션

```
docs/tasks/00-decisions.md 와 docs/tasks/03-claude-integration.md 를 읽고 그대로 끝까지 진행해줘.
두 브랜치는 .worktrees/content(refactor/content), .worktrees/backend(refactor/chat-backend) 에 있어.
끝나면 git worktree remove 로 두 worktree 를 정리해. push 는 하지 마. 나에게 질문하지 마.
```

→ 결과 확인 후 직접 `git push origin main`.

## ④ 통합 확인 후 — 새 Claude Code 세션 (디자인 구현)

```
docs/tasks/00-decisions.md 와 docs/tasks/04-redesign.md 를 읽고 그대로 끝까지 진행해줘.
디자인 레퍼런스는 docs/design/home.dc.html 과 docs/design/status.dc.html 이야.
main 에서 refactor/redesign 브랜치를 만들어 작업하고, push 는 하지 마. 나에게 질문하지 마.
```

→ `npm run preview`로 직접 보고, 번역 TODO 검토 후 머지·push.

---

## 사람이 직접 할 일 (에이전트 작업과 별개)
- [ ] Groq API 키 폐기
- [ ] Render 서비스(portfolio-rag-backend) 삭제, Koyeb 앱이 남아 있으면 삭제
- [ ] Supabase: `documents` 테이블과 `match_documents` 함수 삭제 (같은 프로젝트의 다른 앱 테이블은 건드리지 않기)
- [ ] Vercel 환경변수 정리, 크론 제거 확인
- [ ] 04 결과물의 FR/KO 번역 검토
