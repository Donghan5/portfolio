# Portfolio

Donghan Kim's portfolio: a static site for backend, infrastructure, and DevOps internship applications. [donghank.website](https://www.donghank.website/)

## Run locally

Use Node.js 22.

1. `cd frontend`
2. `npm ci`
3. `npm run dev` and open the printed URL.
4. Before committing, run `npm run format:check && npm run lint && npm run build`.

Content lives in `frontend/src/content/`; see [docs/CONTENT.md](docs/CONTENT.md). Structure and design decisions are in [ARCHITECTURE.md](ARCHITECTURE.md).
