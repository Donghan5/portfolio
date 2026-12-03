import { useEffect, useRef } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router';
import { locales } from './content';
import { defaultLocale, localePath, readStoredLocale, splitPath } from './i18n';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import StatusPage from './pages/StatusPage';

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
      navigate(localePath(stored, rest) + location.hash, { replace: true });
    }
  }, [location, navigate]);
}

// '#%' or another malformed escape must not throw inside an effect and blank the page.
function fragmentId(hash: string): string {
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
      document.getElementById(fragmentId(hash))?.scrollIntoView();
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
      {locales.flatMap((locale) => [
        <Route
          key={`${locale}-home`}
          path={localePath(locale, '/')}
          element={
            <Layout locale={locale} page="/">
              <HomePage />
            </Layout>
          }
        />,
        <Route
          key={`${locale}-status`}
          path={localePath(locale, '/status')}
          element={
            <Layout locale={locale} page="/status">
              <StatusPage />
            </Layout>
          }
        />,
      ])}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
