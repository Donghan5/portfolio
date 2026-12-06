# 05 — man-page 스타일 + GitHub 기반 프로젝트

`docs/tasks/00-decisions.md`를 먼저 읽어라 (2026-11-30 디자인 변경 포함).
공통 기반: `refactor/manpage` 브랜치의 첫 커밋 (`Project.language`, `Tool`, `ToolGroup` 타입, `toolchain.ts` 임시 데이터).

| 파트    | 담당   | 브랜치 / 위치                                           | 건드리는 파일                                                 |
| ------- | ------ | ------------------------------------------------------- | ------------------------------------------------------------- |
| A. 내용 | Codex  | `refactor/github-content` (`.worktrees/github-content`) | `frontend/src/content/` 만                                    |
| B. 화면 | Claude | `refactor/manpage`                                      | `src/pages/`, `src/components/`, `src/i18n/`, `src/index.css` |

A가 끝나면 Claude가 `refactor/github-content`를 `refactor/manpage`에 머지하고 화면을 다시 확인한다.

## A. 내용 — GitHub 저장소에서 프로젝트 다시 고르기 (Codex)

자료: GitHub API로 미리 받아 둔 폴더(프롬프트에 경로가 있다). 저장소마다 `README.md`, `languages.json`, `tree.txt`(파일 목록), 그리고 전체 목록 `repos.json`. 네트워크는 쓰지 않는다.

1. **`projects.ts`**
   - `chatapp`은 완전히 뺀다.
   - 백엔드 / 인프라 / 데브옵스 / 시스템 / 네트워크 지원자에게 근거가 되는 저장소에서 `featured: true` 카드 6~9개를 고른다. 프런트엔드 연습(quiz_app, weather_app, component_catalog_page), 취미 앱(CoDarling, App_ios_project_planit), 포크, 프로필 저장소는 제외.
   - ML(total-perspective-vortex, multilayer_perceptron)과 `portfolio` 항목을 어디에 보일지는 `00-decisions.md`(내용 규칙)를 따른다. `portfolio`의 `repoUrl`은 `https://github.com/Donghan5/portfolio`.
   - 각 항목: `layer`(network / systems / services / platform, ML 프로젝트는 `machine learning`. `types.ts`의 `Project['layer']`를 따른다), `status`(README에 진행 중이라고 쓰여 있거나 BADASS면 `in-progress`, 아니면 `done`), `language`(languages.json과 파일 목록으로 판단한 실제 구현 언어. GitHub 집계가 틀린 경우가 있다: webserv는 HTML로 잡히지만 C++), `stack`(소문자 기술 용어 2~4개), `summary`(en/fr/ko 한 문장), `repoUrl`.
   - **README나 파일 목록에 근거가 없는 내용은 쓰지 않는다.** 숫자는 README에 있는 것만. README가 없는 저장소는 파일 목록으로 확인되는 것만 쓰고 `TODO(donghan)` 주석을 단다.
2. **`toolchain.ts`**: 네 레이어 각각 3~6개 도구. `name`(고유명사 그대로), `detail`(소문자 짧은 설명), `evidence`(그 도구를 실제로 쓰는 project slug. 반드시 `projects`에 있는 slug). 숙련도 라벨은 넣지 않는다.
3. **`profile.ts`**: `siteRepoUrl`을 `https://github.com/Donghan5/portfolio`로 (저장소 이름이 바뀌었다).
4. `types.ts`는 바꾸지 않는다. 바꿔야 하면 보고서에 적는다.
5. `frontend/`에서 `npm run format && npm run lint && npm run build` 통과 후 커밋. push 하지 않는다.
6. 보고서 `docs/tasks/report-05-content.md`: 고른 프로젝트와 근거(README의 어느 부분), 뺀 저장소와 이유, `TODO(donghan)` 목록.

## B. 화면 — man-page 스타일 (Claude)

- 헤더: 사이트 이름, 실제 빌드 SHA 칩(`__BUILD_INFO__`, 없으면 `local`), 내비게이션 `>_ man` 등, 언어 토글.
- 히어로: 경로 라벨, 이름, 한 줄 소개, 버튼, 구직 배지.
- 섹션은 `>> [0n] ~/NAME` 제목 + 오른쪽 경로 라벨: `[01] ~/MAN DONGHAN`(NAME / SYNOPSIS / DESCRIPTION / AVAILABILITY / SEE ALSO), `[02] ~/TOOLCHAIN`(레이어별, 근거 링크), `[03] ~/PROJECTS`(`>_ name` 카드), `[04] ~/NOTES`, `[05] ~/CAREER`, `[06] ~/CONTACT`.
- 넓은 화면에서 왼쪽에 섹션 인덱스(00–06), 800px 이하에서 숨김.
- 번역 규칙, 접근성, 반응형 기준은 04와 같다. /status는 헤더 스타일만 맞춘다.
