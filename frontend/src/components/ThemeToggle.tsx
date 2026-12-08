import { useLocale } from '../i18n/context';

const STORAGE_KEY = 'theme'; // also read by the inline script in index.html

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded.
  }
}

// The page is prerendered without knowing the theme, so CSS (the dark: variant)
// picks which icon and label show; the markup is the same for both themes.
export default function ThemeToggle() {
  const { t } = useLocale();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-[4px] border-0 bg-transparent p-0 text-base leading-none hover:bg-border"
    >
      <span aria-hidden="true" className="dark:hidden">
        🌙
      </span>
      <span aria-hidden="true" className="hidden dark:inline">
        ☀️
      </span>
      <span className="sr-only dark:hidden">{t.nav.theme.toDark}</span>
      <span className="sr-only hidden dark:inline">{t.nav.theme.toLight}</span>
    </button>
  );
}
