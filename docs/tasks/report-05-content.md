# 05 A. GitHub 기반 콘텐츠 작업 보고서

## 프로젝트와 근거

로컬 GitHub 자료의 README와 파일 목록에서 프로젝트 설명과 기술을 확인했습니다. 구현 언어는 `languages.json`과 실제 소스 경로를 함께 확인했습니다.

| slug | layer | status | language | featured | 근거 |
| --- | --- | --- | --- | --- | --- |
| `badass` | network | in-progress | Shell | true | README 소개와 “What make up gives you”의 GNS3·Docker·FRRouting 환경, “Status”의 VXLAN·EVPN 검증 및 VirtualBox GUI 확인 항목. Shell이 언어 집계에서 가장 큰 비중을 차지합니다. |
| `ft_ping` | network | done | C | true | README가 없어 `srcs/icmp.c`, `srcs/socket.c`, `includes/ft_ping.h`와 C 언어 집계를 근거로 요약했습니다. |
| `malloc` | systems | done | C | true | README 소개와 “Allocation Flow”, “Size Classes”의 공유 라이브러리, mmap, 크기별 할당 방식 및 “Thread Safety”의 pthread 뮤텍스. |
| `webserv` | services | done | C++ | true | README의 “Key Features”, “Tech Stack”, “Architecture Overview”에 HTTP/1.1, epoll, 비차단 CGI, 가상 호스트, 시그널 종료가 나옵니다. `srcs/CgiHandler.cpp` 등 서버 구현 파일을 기준으로 C++을 선택했습니다. |
| `ecommerce_api` | services | done | TypeScript | true | README의 “Tech Stack”과 “Features”에 NestJS 주문 처리, Go 재고 서비스, PostgreSQL, Redis가 나옵니다. 주 서비스는 `src/app.module.ts` 등 TypeScript 파일에 있습니다. |
| `inception-of-things` | platform | done | Shell | true | README의 “Part 1”과 “Part 2”의 Vagrant·K3s 구성, “Part 3”의 k3d·Argo CD 배포. `p1/scripts/setup.sh`, `p2/scripts/setup.sh` 등 Shell 스크립트가 구성을 실행합니다. |
| `cloud-1` | platform | done | YAML | true | README의 “Architecture”와 “Deploy”에 Ubuntu, Nginx TLS, WordPress, Ansible·Docker Compose가 나옵니다. 배포를 정의하는 `ansible/playbook.yml`, 역할별 작업 파일과 `srcs/docker-compose.yml`을 기준으로 YAML을 선택했습니다. |
| `portfolio` | services | done | TypeScript | false | README의 소개와 “Run locally”에 정적 포트폴리오와 콘텐츠 위치가 나옵니다. `frontend/src/content/`의 TypeScript 파일과 `frontend/vite.config.ts`를 확인했습니다. |

상태는 05 문서의 기준에 따라 지정했습니다. 도구 목록은 레이어별로 5개, 3개, 6개, 6개이며, 각 근거 링크는 해당 기술을 쓰는 프로젝트의 slug를 가리킵니다. 프로젝트 URL과 프로필의 `siteRepoUrl`은 현재 저장소명 `Donghan5/portfolio`를 사용합니다.

## 대표 카드에서 제외한 저장소

| 저장소 | 이유 |
| --- | --- |
| `chatapp` | 확정된 결정에 따라 콘텐츠에서 제거했습니다. |
| `total-perspective-vortex`, `multilayer_perceptron` | ML 프로젝트이며 `mentionedProjects`의 GitHub 링크로 유지했습니다. |
| `portfolio` | 지정된 대로 `featured: false`로 유지했습니다. |
| `quiz_app`, `weather_app`, `component_catalog_page` | 프런트엔드 연습 프로젝트로 제외했습니다. |
| `CoDarling`, `App_ios_project_planit` | 취미 앱으로 제외했습니다. |
| `GenAI-Roadmap-with-Notes-Using-LangChain`, `Donghan5` | 각각 포크와 프로필 저장소입니다. |
| `Weather_API`, `learning_kafka` | 서비스 레이어는 HTTP 서버 구현과 주문·재고 서비스에 집중했습니다. |
| `ci_cd_project`, `inception`, `iot-deployment-donghank`, `NetPractice`, `embedded_piscine`, `minishell`, `minitalk`, `philosopher` | 스냅샷에 README가 없어 파일 목록만으로 설명할 수 있는 범위가 좁았습니다. |
| `lem-ipc`, `libasm`, `nm` | 시스템 레이어는 메모리 할당 전략과 스레드 동기화가 문서화된 `malloc`을 골랐습니다. |
| `override`, `rainfall`, `snow-crash` | 보안 과제이며 이번 대표 카드의 서비스·배포·시스템 구현 주제에서 제외했습니다. |
| `42_Course`, `blackhole_render`, `CPP_Modules`, `cue`, `data_end_to_end`, `Donghan5.github.io`, `ft_linear_regression`, `ft_printf`, `ft_transcendence`, `get_next_line`, `Learn2Slither`, `libft`, `matrix`, `miniRT`, `pdf_translator`, `prediction_of_world_cup`, `push_swap`, `so_long`, `Understanding_of_ML` | 전체 저장소 목록에만 있고 별도 README·파일 목록 스냅샷이 제공되지 않았습니다. |

## TODO(donghan)

- `projects.ts`와 `profile.ts`의 프랑스어·한국어 문구를 검토합니다.
- `ft_ping`의 지원 옵션과 소켓 동작을 확인합니다. 현재 요약은 파일명으로 확인되는 ICMP·소켓 모듈까지만 담았습니다.

## 검증과 인계

- `frontend/`의 `npm run format && npm run lint && npm run build`가 모두 통과했습니다.
- 작업 범위는 콘텐츠 파일 3개와 이 보고서입니다. 타입 변경이 필요하지 않았습니다.
- 변경은 작업 트리에 남겼습니다. Claude가 검토 후 커밋하고 `refactor/manpage`에 머지한 뒤 화면을 확인합니다.
