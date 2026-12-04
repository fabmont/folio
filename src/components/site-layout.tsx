import Link from 'next/link';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useTheme } from 'next-themes';
import { FiMoon, FiSun } from 'react-icons/fi';
import {
  languageOptions,
  usePortfolioTranslation,
  type Language,
} from '../i18n';
import { SiteFooter } from './site-footer';

function ThemeSwitch() {
  const { t } = usePortfolioTranslation();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <div
      role="group"
      aria-label={t('nav.theme')}
      className="flex shrink-0 gap-0.5 rounded-full border border-rule p-0.5"
    >
      {(
        [
          { value: 'light', label: t('nav.light'), Icon: FiSun },
          { value: 'dark', label: t('nav.dark'), Icon: FiMoon },
        ] as const
      ).map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={mounted && resolvedTheme === value}
          onClick={() => setTheme(value)}
          className="grid min-h-6 min-w-6 cursor-pointer place-items-center rounded-full px-2 text-[10px] text-muted hover:text-ink aria-pressed:bg-accent-wash aria-pressed:text-accent-strong"
        >
          <Icon aria-hidden="true" focusable="false" />
        </button>
      ))}
    </div>
  );
}

export function LanguageSwitch() {
  const { t, i18n, language } = usePortfolioTranslation();
  const anchor = useRef<{ element: HTMLElement; top: number } | null>(null);

  useLayoutEffect(() => {
    if (!anchor.current) return;
    const { element, top } = anchor.current;
    anchor.current = null;
    const difference = element.getBoundingClientRect().top - top;
    if (Math.abs(difference) > 1) {
      window.scrollBy({ top: difference, behavior: 'instant' });
    }
  }, [language]);

  function switchLanguage(next: Language) {
    if (next === language) return;

    const headerBottom =
      document.querySelector('.site-header')?.getBoundingClientRect().bottom ??
      0;
    const readingLine = headerBottom + Math.min(100, window.innerHeight / 8);
    const openNote = document.querySelector<HTMLElement>(
      '[data-open-project-note]',
    );
    const noteBounds = openNote?.getBoundingClientRect();
    const noteIsVisible =
      noteBounds &&
      noteBounds.bottom > headerBottom &&
      noteBounds.top < window.innerHeight;
    const element = noteIsVisible
      ? openNote
      : Array.from(
          document.querySelectorAll<HTMLElement>('[data-reading-anchor]'),
        ).find(
          (section) => section.getBoundingClientRect().bottom > readingLine,
        );
    anchor.current = element
      ? { element, top: element.getBoundingClientRect().top }
      : null;
    void i18n.changeLanguage(next);
  }

  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      className="flex shrink-0 gap-0.5 rounded-full border border-rule p-0.5"
    >
      {languageOptions.map(({ code, label, shortLabel }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={label}
          aria-pressed={language === code}
          onClick={() => switchLanguage(code)}
          className="min-h-6 min-w-6 cursor-pointer rounded-full px-2 text-[8px] font-semibold text-muted hover:text-ink aria-pressed:bg-accent-wash aria-pressed:text-accent-strong"
        >
          {shortLabel}
        </button>
      ))}
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const { t, language } = usePortfolioTranslation();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('nav.skip')}
      </a>
      <header className="site-header no-print sticky top-0 z-10 border-b border-rule bg-paper">
        <div className="folio-wide grid grid-cols-[1fr_auto] items-center gap-x-4 pt-2.5 sm:flex sm:justify-between sm:py-2">
          <Link
            href="/"
            aria-label={t('nav.home')}
            className="w-fit font-serif text-3xl leading-none tracking-[-0.03em]"
          >
            fm<span className="text-accent">.</span>
          </Link>
          <div className="col-start-2 row-start-1 flex items-center gap-2 sm:order-last">
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
          <nav className="col-span-2 flex flex-wrap items-center justify-between gap-x-1 text-sm text-body min-[360px]:gap-x-2 sm:justify-center sm:gap-x-6">
            <Link
              className="nav-link font-mono text-[11px] lowercase"
              href="/#work"
            >
              {t('nav.work')}
            </Link>
            <Link
              className="nav-link font-mono text-[11px] lowercase"
              href="/#career"
            >
              {t('nav.career')}
            </Link>
            <Link
              className="nav-link font-mono text-[11px] lowercase"
              href="/blog"
            >
              {t('nav.blog')}
            </Link>
            <Link
              className="nav-link font-mono text-[11px] lowercase"
              href="/resume"
            >
              {t('nav.resume')}
            </Link>
            <a
              className="nav-link font-mono text-[11px] lowercase"
              href="#contact"
            >
              {t('nav.contact')}
            </a>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
