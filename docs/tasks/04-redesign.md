# 04 — Claude Code: C안 디자인 구현 + /status + 3개 언어 (`refactor/redesign`)

`docs/tasks/00-decisions.md`를 먼저 읽어라. 03 통합이 끝난 `main`에서 `refactor/redesign` 브랜치를 만들어 작업한다.

## 디자인 레퍼런스
- `docs/design/home.dc.html` (메인), `docs/design/status.dc.html` (/status).
- 이 파일들은 디자인 캔버스 원본이다. 인라인 스타일과 `{{...}}` 템플릿 자리, `<sc-for>` 반복이 섞여 있다. **시각 명세로만 읽고**, 현재 스택(React 19 + Tailwind v4)으로 다시 구현한다. `support.js`, `<x-dc>`, `DCLogic` 같은 캔버스 런타임은 가져오지 않는다.
- 레퍼런스의 고정 폭(`width: 1120px`)은 무시하고, `max-width` 컨테이너 + 가운데 정렬 + 반응형으로 만든다. 800px 이하에서 2열 그리드는 1열로, 내비게이션은 줄바꿈되게 한다.
- 레퍼런스의 `[...]` 자리와 예시 데이터는 실제 데이터 또는 `TODO(donghan)`로 바꾼다.

## 1. 내용 스키마 갱신 — `frontend/src/content/`
- `Project`에 `layer: 'network' | 'systems' | 'services' | 'platform'`, `status: 'done' | 'in-progress'` 추가. 기존 Track 분류는 이것으로 대체.
- `Note { kind: string; title: string; url?: string; status: 'planned' | 'published' }` 추가. 지금은 레퍼런스의 4개 예시를 `planned`로 넣는다.
- `Availability { role; start; duration; location; languages }` 추가: 2027년 7월 / 6개월 이상 / Paris, France / EN·FR(B2)·KO.
- 링크에 Medium 추가: https://medium.com/@donghan.kim02. CV 관련 필드는 두지 않는다.

## 2. 3개 언어 (EN 기본 / FR / KO)
- 경로: `/`(en), `/fr`, `/ko`, 그리고 `/status`, `/fr/status`, `/ko/status`. react-router 사용.
- UI 문구는 `frontend/src/i18n/{en,fr,ko}.ts`의 사전으로, 프로젝트 설명 등 내용은 `content/`에서 locale별 텍스트를 갖게 한다 (`{ en, fr, ko }` 형태 또는 locale별 파일 — 더 단순한 쪽을 택하고 이유를 보고).
- FR/KO 번역은 초안을 작성하되 각 파일 상단에 `// TODO(donghan): 번역 검토` 를 단다. 고유명사, 기술 용어, 명령어 라벨(`$ ls projects/`)은 번역하지 않는다.
- 상단 EN / FR / KO 토글: 현재 경로를 유지한 채 locale만 바꾼다. `<html lang>`을 갱신하고, 선택은 localStorage에 저장(try/catch로 감싸기). 각 locale 페이지에 `hreflang` 대체 링크를 둔다.

## 3. 메인 페이지 (home.dc.html 기준)
순서: 헤더(로고, projects / notes / career / status 링크, 언어 토글) → 인턴 배지 + 히어로 + 버튼(Get in touch = mailto, Availability, GitHub) → `$ ls projects/` 카드 그리드 → `$ cat notes/` (Medium) → `$ git log --career` → Availability 블록 → 푸터(email, linkedin, github, medium).
- 기존 컴포넌트(About, Projects, Experience, Contact, Navbar, 히어로)는 새 구조로 교체한다. 프로필 사진은 쓰지 않는다. 사용하지 않게 된 CSS와 Font Awesome은 제거한다.

## 4. /status 페이지 (status.dc.html 기준)
- **지어낸 값 금지.** 빌드 시점에 알 수 있는 실제 값만 보여준다:
  - 마지막 배포: Vercel 빌드 환경변수 `VERCEL_GIT_COMMIT_SHA`(앞 7자리), `VERCEL_GIT_COMMIT_MESSAGE`, `VERCEL_GIT_COMMIT_REF`를 Vite `define`으로 주입하고, 없으면 `local`로 표시. 빌드 시각도 표시.
  - CI: GitHub Actions 워크플로 배지 이미지(`https://github.com/Donghan5/portfolio_RAG/actions/workflows/ci.yml/badge.svg`)와 Actions 링크.
  - Website 행: "Operational" (페이지가 떠 있다는 것 자체가 근거).
  - TLS 만료일, 가동률, 지연시간, 가동 확인 주기: 값 대신 "planned"로 표시하고, 60일 막대는 회색 + "No data yet".
- 레퍼런스의 "Example data" 라벨 대신 "Live metrics: planned" 한 줄을 둔다.
- 런북 3개를 `docs/runbooks/`에 짧게 작성하고 GitHub 파일 링크로 연결: `site-down.md`(Vercel 상태 확인 → 최근 배포 확인 → 롤백), `rollback.md`(Vercel에서 이전 배포 promote 하는 절차), `domain-tls.md`(도메인 갱신일, DNS 레코드 위치, 인증서는 Vercel 자동 관리). 확실하지 않은 계정 정보는 `TODO(donghan)`.

## 5. 품질
- 접근성: 진짜 `<a>`/`<button>`, 아이콘만 있는 요소에 `aria-label`, 키보드 포커스 표시, 대비 4.5:1 이상, `prefers-reduced-motion` 존중.
- `npm run lint && npm run build` 통과. 가능하면 `npm run preview`로 6개 경로(`/`, `/fr`, `/ko`, 각 `/status`)를 열어 렌더링을 확인한다.
- 커밋은 기능 단위로 나누고, push 하지 않는다.
- 최종 보고: 구현한 것, 레퍼런스와 다르게 한 부분과 이유, `TODO(donghan)` 목록(번역 검토 포함), 수동 작업(예: Vercel 프로젝트 설정 확인).
