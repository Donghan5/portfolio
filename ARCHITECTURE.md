# Portfolio architecture

The portfolio is a React and TypeScript site built with Vite and hosted as static assets on Vercel.

```mermaid
flowchart LR
    Content["Portfolio data in frontend/src/content"] --> App["React sections"]
    App --> Build["Vite build"]
    Build --> Host["Vercel static hosting"]
    Host --> Browser["Visitor browser"]
```

The content modules define the profile, projects, experience, and skills. The React sections render those records and filter projects by track in the browser. The static build requires no application environment variables.
