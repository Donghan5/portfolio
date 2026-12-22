# 05 A. Report on the GitHub-based content work

## Projects and evidence

Project descriptions and technologies were confirmed from the READMEs and file lists in the local GitHub material. Implementation languages were confirmed from both `languages.json` and the actual source paths.

| slug | layer | status | language | featured | Evidence |
| --- | --- | --- | --- | --- | --- |
| `badass` | network | in-progress | Shell | true | The README introduction, the GNS3/Docker/FRRouting environment in "What make up gives you", and the VXLAN/EVPN verification and VirtualBox GUI check items in "Status". Shell has the largest share in the language tally. |
| `ft_ping` | network | done | C | true | There is no README, so the summary is based on `srcs/icmp.c`, `srcs/socket.c`, `includes/ft_ping.h`, and the C language tally. |
| `malloc` | systems | done | C | true | The README introduction, the shared library, mmap, and size-based allocation in "Allocation Flow" and "Size Classes", and the pthread mutex in "Thread Safety". |
| `webserv` | services | done | C++ | true | HTTP/1.1, epoll, non-blocking CGI, virtual hosts, and signal shutdown appear in the README's "Key Features", "Tech Stack", and "Architecture Overview". C++ was chosen based on server implementation files such as `srcs/CgiHandler.cpp`. |
| `ecommerce_api` | services | done | TypeScript | true | NestJS order processing, a Go inventory service, PostgreSQL, and Redis appear in the README's "Tech Stack" and "Features". The main service is in TypeScript files such as `src/app.module.ts`. |
| `inception-of-things` | platform | done | Shell | true | The Vagrant/K3s setup in the README's "Part 1" and "Part 2", and the k3d/Argo CD deployment in "Part 3". Shell scripts such as `p1/scripts/setup.sh` and `p2/scripts/setup.sh` run the setup. |
| `cloud-1` | platform | done | YAML | true | Ubuntu, Nginx TLS, WordPress, and Ansible/Docker Compose appear in the README's "Architecture" and "Deploy". YAML was chosen based on `ansible/playbook.yml`, which defines the deployment, the per-role task files, and `srcs/docker-compose.yml`. |
| `portfolio` | services | done | TypeScript | false | The README introduction and "Run locally" describe a static portfolio and where its content lives. Checked the TypeScript files in `frontend/src/content/` and `frontend/vite.config.ts`. |

Statuses were set according to the criteria in document 05. The tool lists have 5, 3, 6, and 6 entries per layer, and each evidence link points to the slug of a project that uses that technology. Project URLs and the profile's `siteRepoUrl` use the current repository name `Donghan5/portfolio`.

## Repositories excluded from the featured cards

| Repository | Reason |
| --- | --- |
| `chatapp` | Removed from the content according to the confirmed decisions. |
| `total-perspective-vortex`, `multilayer_perceptron` | ML projects, kept as GitHub links in `mentionedProjects`. |
| `portfolio` | Kept at `featured: false` as specified. |
| `quiz_app`, `weather_app`, `component_catalog_page` | Excluded as frontend exercise projects. |
| `CoDarling`, `App_ios_project_planit` | Excluded as hobby apps. |
| `GenAI-Roadmap-with-Notes-Using-LangChain`, `Donghan5` | A fork and the profile repository, respectively. |
| `Weather_API`, `learning_kafka` | The services layer focuses on the HTTP server implementation and the order/inventory services. |
| `ci_cd_project`, `inception`, `iot-deployment-donghank`, `NetPractice`, `embedded_piscine`, `minishell`, `minitalk`, `philosopher` | No README in the snapshot, so the file list alone supported only a narrow description. |
| `lem-ipc`, `libasm`, `nm` | For the systems layer, `malloc` was chosen because its allocation strategy and thread synchronization are documented. |
| `override`, `rainfall`, `snow-crash` | Security assignments, excluded from this round's featured topics of service, deployment, and systems implementation. |
| `42_Course`, `blackhole_render`, `CPP_Modules`, `cue`, `data_end_to_end`, `Donghan5.github.io`, `ft_linear_regression`, `ft_printf`, `ft_transcendence`, `get_next_line`, `Learn2Slither`, `libft`, `matrix`, `miniRT`, `pdf_translator`, `prediction_of_world_cup`, `push_swap`, `so_long`, `Understanding_of_ML` | Only in the full repository list; no separate README or file-list snapshot was provided. |

## TODO(donghan)

- Review the French and Korean wording in `projects.ts` and `profile.ts`.
- Check the supported options and socket behaviour of `ft_ping`. The current summary covers only the ICMP and socket modules that the file names confirm.

## Verification and handoff

- `npm run format && npm run lint && npm run build` in `frontend/` all pass.
- The scope of the work is 3 content files and this report. No type change was needed.
- Changes were left in the working tree. Claude reviews them, commits, merges into `refactor/manpage`, and then checks the screens.
