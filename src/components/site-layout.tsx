import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { contactEmail, linkedInUrl } from '../content/site';
import { languageOptions, usePortfolioTranslation, type Language } from '../i18n';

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

    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
    const readingLine = headerBottom + Math.min(100, window.innerHeight / 8);
    const openNote = document.querySelector<HTMLElement>('[data-open-project-note]');
    const noteBounds = openNote?.getBoundingClientRect();
    const noteIsVisible = noteBounds && noteBounds.bottom > headerBottom && noteBounds.top < window.innerHeight;
    const element = noteIsVisible
      ? openNote
      : Array.from(document.querySelectorAll<HTMLElement>('[data-reading-anchor]'))
        .find((section) => section.getBoundingClientRect().bottom > readingLine);
    anchor.current = element ? { element, top: element.getBoundingClientRect().top } : null;
    void i18n.changeLanguage(next);
  }

  return (
    <div role="group" aria-label={t('nav.language')} className="flex shrink-0 gap-0.5 rounded-full border border-rule p-0.5">
      {languageOptions.map(({ code, label, shortLabel }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={label}
          aria-pressed={language === code}
          onClick={() => switchLanguage(code)}
          className="min-h-10 min-w-10 cursor-pointer rounded-full px-2 text-xs font-semibold text-muted hover:text-ink aria-pressed:bg-olive-wash aria-pressed:text-olive"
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
      <a href="#main-content" className="skip-link">{t('nav.skip')}</a>
      <header className="site-header no-print sticky top-0 z-10 border-b border-rule bg-paper">
        <div className="folio-wide grid grid-cols-[1fr_auto] items-center gap-x-4 pt-2.5 sm:flex sm:min-h-[4.25rem] sm:justify-between sm:py-2">
          <Link href="/" aria-label={t('nav.home')} className="w-fit font-serif text-3xl leading-none tracking-[-0.03em]">
            fm<span className="text-olive">.</span>
          </Link>
          <div className="col-start-2 row-start-1 sm:order-last">
            <LanguageSwitch />
          </div>
          <nav className="col-span-2 flex flex-wrap items-center justify-between gap-x-1 text-sm text-body min-[360px]:gap-x-2 sm:justify-center sm:gap-x-6">
            <Link className="nav-link" href="/#work">{t('nav.work')}</Link>
            <Link className="nav-link" href="/#career">{t('nav.career')}</Link>
            <Link className="nav-link" href="/blog">{t('nav.blog')}</Link>
            <Link className="nav-link" href="/resume">{t('nav.resume')}</Link>
            <a className="nav-link" href="#contact">{t('nav.contact')}</a>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer id="contact" data-reading-anchor className="site-contact no-print mt-18 bg-ink text-paper sm:mt-24">
        <div className="folio-reading py-12 sm:py-16">
          <h2 className="font-serif text-[clamp(2.75rem,8vw,5.25rem)] leading-none tracking-[-0.03em]">{t('contact.title')}</h2>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-base text-accent">
            <a className="contact-link" href={`mailto:${contactEmail}`}>{t('contact.email')}</a>
            <a className="contact-link" href={linkedInUrl}>{t('contact.linkedin')}</a>
          </div>
          <div className="mt-10 border-t border-paper/20 pt-5 text-sm text-paper/75">Fabrício Monteiro</div>
        </div>
      </footer>
    </>
  );
}
