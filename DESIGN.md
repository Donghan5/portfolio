# Portfolio Design Specification

> **Status:** Required design contract for all frontend changes.
> **Scope:** donghank.website — all public pages, shared components, and EN/FR/KO locales.
> **Direction:** Minimal Engineering Editorial / Swiss-inspired typography.

## 1. Purpose and authority

The portfolio is an interface for evaluating an engineer, not a demonstration of fashionable UI patterns. Its primary audience is recruiters and hiring managers; its secondary audience is technical interviewers and engineers.

The site MUST communicate who Donghan Kim is, what he does, what he can build, and how to contact him before presenting technical depth or operational details.

This document is the source of truth for presentation-layer decisions. MUST and MUST NOT denote requirements; SHOULD denotes a default that may be changed only for a documented, justified reason. If a requested change conflicts with this document, report the conflict rather than silently bypassing the rule. Do not treat this specification as permission to expand the scope of unrelated work.

## 2. Identity and positioning

- Name: **Donghan Kim**.
- Professional headline: **Software Engineer — Systems & Infrastructure**.
- Education: **42 Paris · RNCP Level 7 Track** (do not imply the qualification has already been awarded).
- Primary statement: **I build software with a focus on systems programming, networking, and infrastructure.**
- Hero technology list, in this order: **C · Linux · Networking · Docker · Kubernetes**.
- Python and C++ MUST NOT appear as representative Hero technologies. C++ project experience MUST be identified as C++98 where applicable. Both languages may appear in relevant project details and secondary skills sections.
- ML Engineering and MLOps may be described as areas of development or interest, not as established professional expertise unless supported by completed work.
- Do not invent employment experience, performance figures, certifications, availability dates, or proficiency ratings. Do not publish an internship start date unless confirmed by the owner.
- Preserve the same meaning and technology priorities in English, French, and Korean. Translate the copy naturally rather than literally translating technical terms or proper names.

## 3. Information architecture

### 3.1 Navigation

Use a simple text-based header: name/wordmark on the left; Projects, About, Contact, and language selection on the right. The name links to the home page. CV, GitHub and LinkedIn should be discoverable from the Hero. Use existing verified destinations only.

Status belongs in the footer, not primary navigation. Avoid terminal prefixes, command aliases, version strings, build hashes, and decorative symbols in navigation. Do not add a new route merely to satisfy the visual layout when an existing section or route is sufficient.

### 3.2 Home page order

1. Hero — identity, professional headline, concise statement, education, representative technologies, primary links.
2. Selected Projects — 4–6 verified projects demonstrating core capabilities.
3. Technical Skills — compact, grouped inventory.
4. About — concise background and technical direction.
5. Contact — clear, direct contact options.
6. Footer — secondary links, Status, and legal/copyright information if already present.

Do not insert a promotional banner, generic value proposition, metrics strip, career timeline, decorative dashboard, or testimonial section without an explicit user request and supporting content.

### 3.3 Progressive disclosure

The home page is a summary, not a technical encyclopedia. Project details may contain architecture, implementation, design decisions, constraints, trade-offs, testing, benchmarks, and limitations. Operational information belongs on Status. The reader MUST be able to understand the home page without opening those secondary pages.

## 4. Hero

The Hero MUST be left-aligned and text-first. The name is the dominant visual element, followed by the professional headline and one short explanatory sentence. Education and the technology list are secondary metadata. Use a single primary action, with other actions as ordinary text links.

Reference content (English):

```text
Donghan Kim
Software Engineer — Systems & Infrastructure

I build software with a focus on systems programming,
networking, and infrastructure.

42 Paris · RNCP Level 7 Track
C · Linux · Networking · Docker · Kubernetes

View Projects     Download CV     GitHub ↗     LinkedIn ↗
```

Rules:
- The five representative technologies MUST be rendered as plain text, not logos, cards, pills or badges. Allow natural wrapping on small screens.
- No terminal prompt, boot sequence, typing effect, decorative code snippet, or abstract background illustration.
- No full-viewport Hero that pushes substantive projects unnecessarily below the fold.
- No generic marketing copy such as “Building the future”, “Crafting digital experiences”, or “Passionate about innovation”.
- Use real links. A CV action may be shown only when a valid document exists.
- A confirmed job availability line is permitted as unobtrusive text; no animated availability badge.

## 5. Projects

### 5.1 Selected projects

Prefer evidence of breadth across systems, networking, backend, and infrastructure over the number of listed assignments. The following are candidate projects, not permission to invent their current status or implementation details:

| Display title | Original project | Evidence |
| --- | --- | --- |
| Memory Allocator | malloc | Memory management, C, mmap |
| HTTP Server | webserv | HTTP/1.1, event-driven I/O, C++98 |
| Data Center Networking | BADASS | BGP EVPN, VXLAN, FRRouting, GNS3 |
| Kubernetes & GitOps | Inception of Things | Kubernetes, deployment, GitOps |
| UNIX Interprocess Communication | lem-ipc | C, IPC, synchronization |
| ELF Symbol Inspector | nm | ELF parsing, symbol tables, C |

Select 4–6 projects based on verified current content. If an in-progress project is included, label it honestly. Do not represent a planned technology or feature as implemented. Keep original assignment names visible in supporting metadata or project detail pages.

### 5.2 Project list

Use a vertically stacked editorial list, separated by whitespace or thin horizontal rules. Each row contains:

- A descriptive project title understandable without knowledge of 42.
- One or two sentences describing what was built and its technical purpose.
- A concise, plain-text technology list.
- A source link and technical-detail link when those destinations exist.
- An optional verified result or measurement, only if meaningful and supported by evidence.
- A quiet text label for an exceptional state such as `In progress` or `Archived`, when useful. Completed projects need no repeated `Done` label.

Do not use a grid of identical rounded project cards, artificial progress bars, generic thumbnails, or redundant badges. Project ordering should reflect relevance and evidence, not merely chronology.

### 5.3 Project details

Use a readable technical article layout. Where available, present the problem, implemented solution, architecture, key design decisions, trade-offs, verification, limitations, and source code. Distinguish personal contributions from team contributions.

Authentic diagrams (memory layouts, event loops, network topology, Kubernetes deployment, IPC flows, observability pipelines) are encouraged where they convey actual implementation. Do not generate decorative architecture diagrams or pretend an unverified diagram is evidence. Use captions and accessible alternatives.

## 6. Technical Skills and About

Organize skills as a compact text list or definition list, not a badge wall or competency dashboard.

Suggested groups, subject to verification against existing project evidence:

| Group | Examples |
| --- | --- |
| Systems | C, Linux, POSIX, IPC |
| Networking | TCP/IP, BGP, EVPN, VXLAN |
| Infrastructure | Docker, Kubernetes, GitOps |
| Development | C++98, Python, TypeScript |

Specific tools belong in the project that demonstrates them. Do not duplicate every skill with an individual explanation and repeated project link. Do not assign arbitrary expertise levels or percentages.

About should briefly explain the 42 Paris background, systems/networking track, and professional direction. It must not repeat the Hero verbatim or turn into an autobiography. Preserve accurate existing facts and avoid claims of credentials not yet obtained.

## 7. Status page

Retain the Status route and existing legitimate operational functionality. Present it as a concise operational document, not a simulated SaaS monitoring dashboard.

Suggested sections:

- **Deployment:** environment, platform, branch, commit and deployment/build timestamp when available from trustworthy metadata.
- **CI/CD:** actual pipeline stages and links to real workflow results, when available. Describe rollback only if implemented and verified.
- **Documentation:** actual architecture, incident or rollback runbook links, when present.
- **Monitoring:** only real measurements and service states from implemented monitoring sources.

Do not display decorative uptime bars, fake heartbeat indicators, placeholder charts, invented latency, or numerous “not monitored”, “planned”, and “no data” cards. Omit unimplemented metric sections. Do not claim `Operational`, 100% uptime, or healthy services merely because the page renders. If a displayed live measurement fails to load, indicate its unavailable or stale state accurately rather than hiding a failure or fabricating a healthy value.

Keep technical metadata off the home page. Preserve existing monitoring, deployment, CI/CD and rollback mechanisms; visual simplification is not authorization to remove infrastructure or change their behavior.

## 8. Visual design system

### 8.1 Design language

- Minimal Engineering Editorial: document-like structure, clear hierarchy, deliberate alignment, restrained typography and whitespace.
- Swiss-inspired grid discipline, without rigid symmetry where it harms readability.
- Content determines composition. Do not assemble the page from generic SaaS landing-page sections.
- Plain surfaces, thin rules, readable text and understated links are the default.
- No terminal-themed presentation. Monospace is a functional type choice for technical metadata, not a visual gimmick.

Reference principles (not templates to copy): Mitchell Hashimoto (`https://mitchellh.com/`), Brittany Chiang (`https://brittanychiang.com/`), and Lee Robinson (`https://leerob.com/`). Use them as inspiration for restraint, information hierarchy, and content-first presentation. Do not reproduce their layouts or assets verbatim.

### 8.2 Color tokens — light theme

| Semantic token | Value |
| --- | --- |
| `--color-background` | `#F7F7F2` |
| `--color-text` | `#202020` |
| `--color-text-muted` | `#626262` |
| `--color-border` | `#D8D8D2` |
| `--color-accent` | `#243B53` |

Use a single restrained accent for links, focus/selection, and primary actions. Use semantic success, warning and error colors only for actual states, with a non-color indicator. Borders used as decorative separators need not carry meaning; meaningful control boundaries and focus indicators must meet accessibility requirements.

If the site already supports dark mode, preserve that functionality and adapt the same semantic roles to a coherent accessible dark palette. Do not add dark mode solely for this redesign. Do not introduce additional decorative colors without approval. Use centralized design tokens and the existing styling architecture; do not scatter arbitrary color literals through components.

### 8.3 Typography

- Primary Latin typeface: IBM Plex Sans, with a suitable system sans-serif fallback.
- Technical metadata/code: IBM Plex Mono, with a system monospace fallback.
- Korean: Pretendard with a suitable Korean system fallback; retain readable Korean glyphs and natural line breaking.
- French: use the same Latin hierarchy and support accents and longer copy.
- Use font assets and loading strategies compatible with the existing framework and licensing. Avoid adding unnecessary remote font dependencies.

| Role | Desktop target | Notes |
| --- | --- | --- |
| Hero name | 56–64px | Largest type on home page |
| Professional headline | 28–36px | Distinct from supporting copy |
| Section title | 24–28px | Consistent heading hierarchy |
| Project title | 20–24px | Readable, not oversized |
| Body | 16px | Approximately 1.6 line height |
| Metadata | 13–14px | Not for essential long-form content |

Use responsive type scaling (e.g. `clamp()`) to avoid overflow. Prefer regular and semibold weights; avoid excessive tracking, uppercase labels, or multiple font families without purpose. Never use typography solely for decorative effects.

### 8.4 Layout and spacing

| Token or constraint | Target |
| --- | --- |
| Maximum content width | 1120px |
| Long-form reading width | 650–720px |
| Page horizontal padding | 24–48px desktop; 16–24px mobile |
| Major section gap | 80–96px desktop; 48–64px mobile |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px |
| Border radius | 0–4px by default |
| Decorative shadows | None |

Values are design targets, not a requirement for pixel-identical rendering across devices. Use existing shared layout primitives and tokens where possible. Maintain a consistent left alignment and section grid. Use whitespace to express relationships; avoid wrapping every section in a separate container. Prefer content-sized sections over forced viewport heights.

### 8.5 Links and controls

Use ordinary text links as the default. One clearly differentiated primary action per section is sufficient. Buttons represent actions; links represent navigation. External-link arrows may be used consistently where helpful. Icons are permitted only when they convey information or support an actual control, and icon-only controls must have accessible names.

Hover and focus states should be subtle and immediately understandable. Keep functional transitions short, approximately 120–200ms, and honor reduced-motion preferences. Do not implement animations as a substitute for information hierarchy.

## 9. Anti-AI-slop constraints

The following patterns MUST NOT be introduced for decorative purposes:

- Bento grids, repetitive feature cards, excessive container nesting, or generic SaaS landing-page compositions.
- Gradients, glow, glassmorphism, blurred decorative blobs, mesh backgrounds, ornamental shadows, or floating geometric shapes.
- Terminal emulators, fake command prompts, boot sequences, faux `man` pages, virtual filesystem paths, or `git log` styling used as decoration.
- Technology pills, badge clouds, repeated completion tags, animated status dots, or decorative icon sets.
- Typing effects, cursor-following effects, parallax, gratuitous scroll reveals, infinite marquee, or looping ornamental animation.
- Stock illustrations, synthetic project screenshots, generic AI-generated art, or fabricated system diagrams.
- Arbitrary numbers, skill meters, fake testimonials, unverifiable achievements, generic promotional prose, or placeholder metrics.
- New UI libraries, component patterns, fonts, token families or dependencies added solely to produce visual novelty.

Functional exceptions (e.g. a real code block, a legitimate status indicator, a necessary menu or dialog surface, or a genuine architecture diagram) must serve an identifiable user need. Do not remove essential functionality or accessibility affordances in the name of minimalism.

## 10. Responsive design and accessibility

- Support mobile, tablet, and desktop without horizontal overflow or clipped essential content.
- Use a single-column mobile reading order; do not hide essential identity, projects, or contact information on small screens.
- Allow navigation to wrap or use a simple accessible menu when space requires it.
- Ensure meaningful reading order, semantic HTML, logical heading structure, visible keyboard focus, and accessible names.
- Target WCAG 2.2 AA: at least 4.5:1 for normal text and 3:1 for large text and relevant non-text controls/indicators, subject to applicable exceptions.
- Ensure controls have appropriate touch targets; target at least 24×24 CSS px or applicable WCAG spacing exceptions, and prefer larger targets for frequently used controls.
- Do not communicate status solely through color. Preserve reduced-motion support and text zoom/reflow.
- Verify EN/FR/KO layouts independently, including longer French text and Korean wrapping.

## 11. Engineering boundaries

This redesign is a presentation-layer and information-architecture change. Before implementation, inspect the repository to confirm its actual framework, routes, localization, styling system, build commands, and data sources. Prior discussion described React/Vite, prerendering and CI/CD, but the repository is the authority for implementation details.

Preserve, where present:

- Existing working routing and localization (EN/FR/KO), including locale switching and deep links.
- Prerendering, SEO metadata, canonical/hreflang links, sitemap and robots configuration.
- Project content and legitimate external links.
- Deployment, CI/CD, smoke tests, rollback procedures, and monitoring integrations.
- Existing backend/API contracts and unrelated functional behavior.

Do not rewrite the framework, migrate infrastructure, modify deployment secrets, add tracking, change API contracts, or introduce unrelated refactors as part of the redesign. Do not remove public routes without an explicit decision and appropriate redirects. Do not introduce dependencies when existing CSS or primitives are sufficient.

Centralize tokens in the existing appropriate stylesheet/theme module. Prefer reusable layout, heading, link and project-row primitives only where repetition warrants them. Avoid speculative abstractions, unnecessary files, and overengineering. If other repository rules impose security or data-access boundaries, those remain in effect.

## 12. Implementation workflow

1. Read this document and applicable `AGENTS.md` / `CLAUDE.md` / repository rules. Inspect current pages, data and components.
2. Identify existing functionality to preserve, obsolete decorative components, and any factual content requiring verification.
3. Define a low-fidelity layout and map existing routes/content to the required hierarchy. Reuse existing primitives where sensible.
4. Establish centralized design tokens, typography and shared layout. Implement Home first, then project details, About/Contact as applicable, and Status.
5. Verify localized copy, links, responsive behavior and accessibility. Run existing lint/typecheck/build/test commands as applicable; do not add redundant tests simply to increase test count.
6. Inspect actual browser-rendered pages, not only source code. Capture representative screenshots for review when tooling is available.
7. Report changed files, removed patterns, preserved functionality, verification results, known limitations, and any unresolved deviations. Do not claim browser verification or tests that were not performed.

Do not implement speculative features or redesign unrelated screens. Significant departures from the identity, hierarchy, palette or visual direction require owner approval. Routine choices within these rules do not require individual approval.

## 13. Acceptance criteria / definition of done

### Content and first impression

- [ ] The first viewport on typical desktop and mobile layouts clearly identifies the owner and professional focus; primary navigation/actions are discoverable without relying on animation.
- [ ] Hero contains exactly the five approved representative technologies, in the specified order, without pills or badges.
- [ ] No unverified credentials, availability, metrics, or claims are introduced.
- [ ] Selected projects communicate what was built rather than only 42 assignment names; deeper details remain accessible.
- [ ] Contact and CV/GitHub/LinkedIn destinations are clear, accurate and functional where available.

### Visual and functional quality

- [ ] Home follows the required information hierarchy; Status is secondary and linked from the footer.
- [ ] Terminal-themed and prohibited decorative patterns are removed throughout the redesigned surfaces.
- [ ] Color, typography, spacing and interaction states are consistent with centralized tokens.
- [ ] No unnecessary cards, pills, icons, shadows or placeholder content remain.
- [ ] Status displays only trustworthy operational information and accurately handles missing or stale data.
- [ ] Responsive and accessible behavior is verified at representative widths (e.g. 375px, 768px, 1440px) and for all supported locales.
- [ ] Keyboard navigation, focus visibility, link integrity and reduced-motion behavior are verified.
- [ ] Existing build, routing, SEO, localization, and operational integrations remain intact; applicable checks pass or failures are documented.

### Human review

The 5/15/30/60-second targets are qualitative design goals, not measured usability results:

| Target | Expected understanding |
| --- | --- |
| 5 seconds | Who is this person and what kind of engineer is he? |
| 15 seconds | What are his representative technical capabilities? |
| 30 seconds | What concrete systems has he implemented? |
| 60 seconds | Is there enough evidence to consider an interview, and how can I contact him? |
| Deeper review | Can a technical reader inspect decisions, architecture, code and limitations? |

A reviewer should assess actual screenshots and behavior against this contract. A build passing is not sufficient evidence of visual quality. Flag violations as blocking or non-blocking, identify their location, and suggest the smallest correction. The owner retains final approval of the visual direction.

---

**Guiding principle:** Human-directed design, AI-assisted implementation. Reduce the cost of evaluating the engineer; do not make the reader decode the design.
