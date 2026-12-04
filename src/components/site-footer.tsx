import { FiArrowUpRight } from 'react-icons/fi';
import {
  contactEmail,
  githubHandle,
  githubUrl,
  instagramHandle,
  instagramUrl,
  linkedInHandle,
  linkedInUrl,
  youtubeHandle,
  youtubeUrl,
} from '../content/site';
import { usePortfolioTranslation } from '../i18n';
import { FooterDetails } from './footer-details';
import { HoverList } from './hover-list';

const socialLinks = [
  { name: 'LinkedIn', handle: linkedInHandle, url: linkedInUrl },
  { name: 'Instagram', handle: instagramHandle, url: instagramUrl },
  { name: 'GitHub', handle: githubHandle, url: githubUrl },
  { name: 'YouTube', handle: youtubeHandle, url: youtubeUrl },
];

export function SiteFooter() {
  const { t } = usePortfolioTranslation();

  return (
    <footer
      id="contact"
      data-reading-anchor
      className="no-print mt-18 border-t border-rule bg-paper text-ink sm:mt-24"
    >
      <div className="folio-wide py-12 sm:py-16">
        <h2 className="font-mono text-xs text-accent-strong">
          {t('nav.contact')}
        </h2>

        <div className="mt-7 grid items-start gap-8 sm:mt-10 sm:grid-cols-2 sm:gap-12">
          <div>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex min-h-11 items-center gap-3 font-serif text-5xl leading-none tracking-[-0.03em] hover:text-accent-strong sm:text-6xl"
            >
              <span className="underline decoration-rule decoration-1 underline-offset-8">
                {t('contact.email')}
              </span>
              <FiArrowUpRight
                aria-hidden="true"
                focusable="false"
                className="shrink-0 text-xl text-accent sm:text-2xl"
              />
            </a>
            <p className="mt-4 font-mono text-xs text-muted">{contactEmail}</p>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs text-muted">
              {t('contact.elsewhere')}
            </h3>
            <HoverList>
              {socialLinks.map(({ name, handle, url }) => (
                <li key={name} data-hover-row>
                  <a
                    href={url}
                    aria-label={`${name} (${handle})`}
                    className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 text-sm"
                  >
                    <span className="hover-row-label font-medium">{name}</span>
                    <span className="hover-row-label font-mono text-xs text-muted">
                      {handle}
                    </span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      focusable="false"
                      className="shrink-0 text-xs text-accent"
                    />
                  </a>
                </li>
              ))}
            </HoverList>
          </div>
        </div>
      </div>
      <FooterDetails />
    </footer>
  );
}
