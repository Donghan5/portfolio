# 00 — 확정된 결정 사항 (모든 에이전트가 먼저 읽을 것)

이 문서가 다른 task 문서와 충돌하면 **이 문서가 우선**한다.

## 사이트의 목적
- 동한(Donghan Kim)의 포트폴리오. 42 Paris(RNCP 7) 학생으로서 **백엔드 / 인프라 / 데브옵스 인턴십**을 구한다.
- 인턴십: **2027년 7월 시작, 6개월 이상, 파리.** (원격/remote EU 문구는 쓰지 않는다.)
- 언어: **영어(기본) / 프랑스어 / 한국어** 세 가지를 지원한다.
- CV 다운로드는 **제공하지 않는다**(링크, 버튼 모두 없음).
- 블로그: Medium — https://medium.com/@donghan.kim02 (아직 글 없음, "planned"로 표시).

## 아키텍처
- **챗봇 기능은 완전히 제거한다.** RAG, `/api/chat`, LLM, 레이트 리밋, eval, ⌘K 채팅 위젯 모두 없음.
- 사이트는 **정적 사이트**(Vite + React + Tailwind v4, Vercel 배포)다. 서버, DB, 런타임 비밀 키가 없다.
- 삭제 대상: `api-gateway/`, `rag-service/`, `koyeb.yaml`, `render.yaml`, `frontend/api/`(전체), `CommandPalette.tsx`, `NEXT_STEPS.md`, `claude.md`, Supabase 관련 코드 전부.
- 포트폴리오 내용의 유일한 원본은 `frontend/src/content/`다.

## 디자인
- 확정 시안: **C안(home) + /status 페이지.** 레퍼런스 파일은 `docs/design/home.dc.html`, `docs/design/status.dc.html`.
- 어두운 배경(#0E1110), 표면 #161A18, 선 #2A302D, 본문 #E8EBE7, 보조 #9BA39E, 강조 #F2A541(주황), 완료 표시 #4CC38A. 폰트 Inter + JetBrains Mono.
- 섹션 제목은 `$ ls projects/`, `$ cat notes/`, `$ git log --career` 같은 명령어 라벨. 가짜 터미널, 타이핑 애니메이션은 쓰지 않는다.
- 프로젝트는 스택 레이어로 분류: L1 network / L2 systems / L3 services / L4 platform. 각 카드에 상태 라벨(`done` / `in progress`).

## 내용 규칙
- **숫자와 사실을 지어내지 않는다.** 측정한 적 없는 수치는 넣지 않는다. 확실하지 않은 내용은 `TODO(donghan)`로 표시한다.
- 대표 프로젝트: webserv, Inception of Things, cloud-1, chatapp, malloc, BADASS(in progress). ML 프로젝트(TPV, MLP)는 메인에서 내리고 GitHub 링크로만 언급한다. `Portfolio RAG` 항목은 `featured: false`.
- 경력: 42 Paris(2024 — present), 대한민국 육군 병장(2020 — 2022).
- 연락처: donghank@student.42.fr, linkedin.com/in/donghan-kim01, github.com/Donghan5, Medium.

## 작업 방식
- 비밀 키를 코드나 커밋에 넣지 않는다. push는 사람이 한다.
- 포매팅은 Prettier가 결정한다. 전체 포매팅은 03 단계에서 한 번만 한다.
- 각 단계가 끝나면 최종 보고에 남긴다: 한 일, 못 한 일, `TODO(donghan)` 목록, 사람이 해야 할 수동 작업.
