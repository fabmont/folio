import Head from 'next/head';
import Image from 'next/image';
import { CareerHistory } from '../components/career-history';
import { HoverList } from '../components/hover-list';
import { getPortfolioContent } from '../content/portfolio';
import { usePortfolioTranslation } from '../i18n';
import portrait from '../../public/fabricio-monteiro.webp';

export default function Home() {
  const { t, language } = usePortfolioTranslation();
  const { experience, projects, skills } = getPortfolioContent(language);

  return (
    <>
      <Head>
        <title>{t('home.title')}</title>
        <meta name="description" content={t('home.intro')} />
      </Head>
      <section
        id="intro"
        data-reading-anchor
        className="folio-reading py-13 sm:py-17"
      >
        <div className="grid max-w-138 grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:gap-10">
          <div>
            <p className="font-serif tracking-wide text-muted mb-4">
              {t('home.welcome')}
            </p>
            <h1 className="font-serif text-[clamp(2.75rem,8vw,5.75rem)] leading-[0.9] tracking-[-0.035em]">
              Fab
            </h1>
            <p className="mt-4 font-mono text-sm font-semibold text-accent-strong tracking-tight sm:text-[14px]">
              {t('home.role')}
            </p>
          </div>
          <div className="relative mt-1 size-20 overflow-hidden rounded-2xl sm:mt-2 sm:size-40">
            <Image
              src={portrait}
              alt={t('home.portrait')}
              sizes="(min-width: 640px) 144px, 80px"
              fill
              className="scale-130 object-cover"
              preload
              draggable={false}
            />
          </div>
        </div>
        <div className="mt-7 max-w-[53ch] space-y-3 text-base leading-relaxed text-body sm:text-lg">
          <p>{t('home.intro')}</p>
          <p>{t('home.personal')}</p>
        </div>
      </section>

      <section
        id="career"
        data-reading-anchor
        className="folio-reading border-t border-rule pt-8"
      >
        <h2 className="folio-section-title">{t('home.career')}</h2>
        <CareerHistory experience={experience} />
      </section>

      <section
        id="skills"
        data-reading-anchor
        className="folio-reading mt-16 sm:mt-22"
      >
        <h2 className="folio-section-title">{t('home.skills')}</h2>
        <HoverList as="dl" className="mt-7">
          {skills.map(({ id, title, detail }) => (
            <div
              key={id}
              data-hover-row
              className="grid gap-1 py-4 sm:grid-cols-[minmax(9rem,0.7fr)_1fr] sm:gap-5"
            >
              <dt className="hover-row-label font-semibold">{title}</dt>
              <dd className="text-body">{detail}</dd>
            </div>
          ))}
        </HoverList>
      </section>
    </>
  );
}
