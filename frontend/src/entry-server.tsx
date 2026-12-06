import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import Container from './components/Container';
import { locales } from './content';
import NotFoundPage from './pages/NotFoundPage';

// Build-time only (scripts/build.mjs). Not part of the client bundle.

export { locales };
export { routes } from './routes';
export { defaultLocale } from './i18n';
export { projects, spotlight, toolchain } from './content';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

// One page with every locale; a small inline script in 404.html keeps the one
// matching the URL prefix. Without JS all three stay visible.
export function renderNotFound(): string {
  return renderToString(
    <Container>
      <main id="main">
        {locales.map((l) => (
          <NotFoundPage key={l} locale={l} />
        ))}
      </main>
    </Container>,
  );
}
