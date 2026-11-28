# report-04 — C안 디자인 + /status + 3개 언어 (`refactor/redesign`)

## 한 일

- **내용 스키마** (`frontend/src/content/`)
  - `Project`: `layer`(network/systems/services/platform), `status`(done/in-progress), `summary`(locale별), `stack`. Track 분류 삭제.
  - `Note`(`notes.ts`, 레퍼런스 4개를 `planned`로), `Availability`(`profile.ts`), Medium 링크 추가. CV 필드 없음.
  - 대표 프로젝트 6개: webserv, Inception of Things, cloud-1, chatapp, malloc, BADASS(in progress). Portfolio Website는 `featured: false` 유지.
  - TPV, MLP는 카드 없이 그리드 아래 "GitHub only" 링크 한 줄(`mentionedProjects`).
- **3개 언어**: `/`, `/fr`, `/ko`, 각 `/status`. react-router(v7) 추가.
  - UI 문구는 `src/i18n/{en,fr,ko}.ts`, 내용은 `content/`에서 `{ en, fr, ko }` 형태.
  - **`{ en, fr, ko }`를 고른 이유**: 사실 하나가 한 곳에 있어 언어 간 불일치(한 언어만 고친 수치 등)가 안 생기고, `Localized` 타입이 빠진 번역을 빌드에서 잡아낸다. locale별 파일은 사실(URL, stack, 상태)을 세 번 복사해야 한다.
  - 토글은 현재 경로·해시를 유지한 채 locale만 바꾼다. `<html lang>` 갱신, localStorage 저장(try/catch), 처음 영어 URL로 들어오면 저장된 언어로 이동. 각 페이지에 canonical, `hreflang`(en/fr/ko/x-default) 링크.
- **메인 페이지**: 헤더 → 인턴 배지·히어로·버튼(mailto / #availability / GitHub) → `$ ls projects/` → `$ cat notes/` → `$ git log --career` → Availability → 푸터. 기존 Navbar/About/Projects/Experience/Contact/HomePage, 프로필 사진(`frontend/public/profile_image.JPG`), Font Awesome, 옛 CSS, `skills.ts` 삭제.
- **/status**: Vercel `VERCEL_GIT_COMMIT_SHA`(7자)·`_MESSAGE`·`_REF`와 빌드 시각을 Vite `define`(`__BUILD_INFO__`)으로 주입, 없으면 `local`. CI는 Actions 배지 + 링크. Website = Operational, TLS·지연·가동률·확인 주기 = planned, 60일 막대 회색 + "No data yet". 헤더에 "Live metrics: planned".
- **런북**: `docs/runbooks/site-down.md`, `rollback.md`, `domain-tls.md`. /status에서 GitHub 파일 링크로 연결(ARCHITECTURE.md 포함).
- **문서**: `docs/CONTENT.md`, `ARCHITECTURE.md`, `CLAUDE.md`를 새 구조에 맞게 갱신.
- **확인**: `format:check`, `lint`, `build` 통과. `vite preview` + headless Chrome으로 6개 경로 200 응답, `/`, `/fr`, `/status`, `/ko/status`를 1280px과 390px에서 스크린샷으로 확인. `/fr/status`에서 `lang="fr"`, 제목, hreflang, 토글 링크(`/status`, `/fr/status`, `/ko/status`)를 확인.

## 레퍼런스와 다르게 한 부분

| 부분          | 다르게 한 것                                                                                           | 이유                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| 폭            | 고정 1120px → `max-width` 1120px(status 960px) + 좌우 16/32px                                          | 과제 지시. 800px 이하에서 2열→1열, 내비게이션 줄바꿈                  |
| /status 색상  | 레퍼런스는 밝은 테마, 구현은 사이트와 같은 어두운 토큰                                                 | 00-decisions의 색상 결정과 사이트 일관성. 녹색은 #4CC38A              |
| /status 배너  | "All systems operational" → "Website operational" + 빌드 시각                                          | Website 외 구성 요소는 감시하지 않으므로 "모두 정상"은 근거 없는 주장 |
| Components 표 | Domain & TLS = "Not monitored", CI = Actions 링크, Uptime probe = planned. `<table>`로 구현            | 지어낸 값 금지. 표는 스크린리더용                                     |
| CI 카드       | ✓ lint/test/build 칩 → 실제 배지 이미지                                                                | 칩은 고정값이었고, test 단계는 CI에 없음                              |
| 언어 토글     | `<button aria-pressed>` → `<a aria-current>`                                                           | 언어 전환은 URL 이동이므로 링크가 맞다                                |
| 내비/라벨     | `projects`, `notes`, `career`, `/status`, `HEAD · now`, `done`/`in progress`, 레이어 라벨은 번역 안 함 | 명령어 라벨처럼 경로·코드 성격. 나머지 UI 문구는 번역                 |
| 히어로 h1     | `<br>` 대신 줄마다 `block` span, 모바일 40px                                                           | 반응형                                                                |
| 추가          | 본문 건너뛰기 링크, 그리드 아래 ML 프로젝트 링크 줄                                                    | 접근성 / 00-decisions의 "GitHub 링크로만 언급"                        |

## 머지 전 조정

- /status 구성 요소 표: 800px 미만에서는 구성 요소마다 상태·지연·가동률을 세로로 쌓은 목록으로 표시(가로 스크롤 없음). 800px 이상은 기존 표 유지.
- 홈 Availability: 800px 미만 1열, 800–1023px 2열, 1024px 이상 4열.

## TODO(donghan)

- [ ] **번역 검토**: `src/i18n/fr.ts`, `src/i18n/ko.ts`, `src/content/profile.ts`, `projects.ts`, `experience.ts`, `notes.ts` (각 파일 상단 표시). 특히 KO 히어로 제목은 직역이 아니라 새로 쓴 문장.
- [ ] `projects.ts` cloud-1: 예전 portfolio.json 문구(Scaleway, Nginx, WordPress, MariaDB, TLS) 기반. 맞는지 확인.
- [ ] `projects.ts` malloc: 할당 전략 한 줄, 저장소 URL(지금은 github.com/Donghan5).
- [ ] `projects.ts` BADASS: 저장소 URL(지금은 github.com/Donghan5).
- [ ] `projects.ts` Portfolio Website: `featured: false` 유지 여부. `repoUrl`이 `Donghan5/portfolio`인데 이 레포와 /status 링크는 `Donghan5/portfolio_RAG`. 어느 쪽이 맞는지 확인.
- [ ] `docs/runbooks/*.md`: Vercel 프로젝트 이름/팀, 도메인 등록 업체, 만료일, DNS 관리 위치.
- [ ] 이번에 화면에서 빠진 내용: 아카이브 프로젝트 17개 설명, 42 Paris/군 경력 세부 항목, skills 목록. 커밋 `c320b10`에 남아 있으니 필요하면 되살릴 것.

## 수동 작업

- Vercel 프로젝트 설정 → **Settings → Environment Variables**에서 "Automatically expose System Environment Variables"가 켜져 있는지 확인. 꺼져 있으면 `/status`가 배포에서도 `local`로 나온다.
- Vercel Root Directory가 `frontend`인지 확인(`vercel.json`의 rewrite로 `/fr/status` 같은 경로가 `index.html`로 간다).
- 배포 후 `/status`에서 CI 배지가 보이는지 확인. 레포가 private이면 배지 이미지가 뜨지 않는다.
- hreflang·title은 JS 렌더링 후 `<head>`에 들어간다(SPA). 검색 엔진 노출이 중요해지면 사전 렌더링을 따로 검토.
- `npm run preview`로 직접 보고, 번역 검토 후 머지·push.
