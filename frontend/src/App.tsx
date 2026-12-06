import { useEffect, useRef, type ReactNode } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router';
import {
  defaultLocale,
  toLocalePath,
  readStoredLocale,
  splitPath,
} from './i18n';
import { routes, type Page } from './routes';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import StatusPage from './pages/StatusPage';

// Record<Page, …>: adding a page to routes.ts fails the type check until it has a component.
const pageComponents: Record<Page, () => ReactNode> = {
  '/': HomePage,
  '/status': StatusPage,
};

// On first load of an English URL, honour a locale the visitor picked before.
function useStoredLocaleRedirect() {
  const location = useLocation();
  const navigate = useNavigate();
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    const { locale, rest } = splitPath(location.pathname);
    const stored = readStoredLocale();
    if (locale === defaultLocale && stored && stored !== defaultLocale) {
      navigate(toLocalePath(stored, rest) + location.hash, { replace: true });
    }
  }, [location, navigate]);
}

// '#%' or another malformed escape must not throw inside an effect and blank the page.
function decodeFragment(hash: string): string {
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
}

// Scroll to the #fragment after a route change, or to the top without one.
// Not on first load: the browser has already scrolled to the fragment or restored
// the position on reload, and the prerendered page is in place.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  const last = useRef(pathname + hash);

  useEffect(() => {
    const current = pathname + hash;
    if (current === last.current) return;
    last.current = current;
    if (hash) {
      document.getElementById(decodeFragment(hash))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
}

export default function App() {
  useStoredLocaleRedirect();
  useScrollOnNavigate();

  return (
    <Routes>
      {routes.map(({ locale, page, path }) => {
        const PageComponent = pageComponents[page];
        return (
          <Route
            key={path}
            path={path}
            element={
              <Layout locale={locale} page={page}>
                <PageComponent />
              </Layout>
            }
          />
        );
      })}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
