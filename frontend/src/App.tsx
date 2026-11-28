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

// Scroll to the #fragment after a route change, or to the top without one.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView();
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
