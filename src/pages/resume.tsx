import Head from 'next/head';
import { contactEmail, linkedInUrl } from '../components/site-layout';
import { getPortfolioContent } from '../content/portfolio';
import { usePortfolioTranslation } from '../i18n';

const pdfFiles = {
  en: 'fabricio-monteiro-en.pdf',
  'pt-BR': 'fabricio-monteiro-pt-br.pdf',
};

export default function Resume() {
  const { t, language } = usePortfolioTranslation();
  const { experience, profile, resume, skills } = getPortfolioContent(language);
  const fileName = pdfFiles[language];

  return (
    <>
      <Head>
        <title>{`${t('resume.title')} | Fabrício Monteiro`}</title>
        <meta name="description" content={profile} />
      </Head>
      <div className="folio-wide resume-shell pt-10 sm:pt-14">
        <div className="no-print mx-auto mb-4 flex max-w-204 items-center justify-between gap-4 sm:mb-6">
          <h1 className="folio-page-title">{t('resume.title')}</h1>
          <a
            href={`/resume/${fileName}`}
            download={fileName}
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 py-2 text-center text-sm font-semibold text-paper transition-colors hover:bg-olive sm:px-5"
          >
            {t('resume.download')}
          </a>
        </div>
        <article aria-label={t('resume.title')} className="resume-paper mx-auto max-w-204 border border-rule bg-white px-5 py-8 sm:px-12 sm:py-12">
          <header data-reading-anchor className="border-b border-rule pb-5">
            <h2 className="font-serif text-[clamp(2.5rem,7vw,4rem)] leading-none tracking-[-0.025em]">Fabrício Monteiro</h2>
            <p className="mt-3 font-semibold text-olive">{t('resume.role')}</p>
            <address className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm break-all text-body not-italic">
              <span>{resume.location}</span>
              <a className="contact-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <a className="contact-link" href={linkedInUrl}>LinkedIn</a>
            </address>
          </header>

          <section data-reading-anchor className="mt-7">
            <h2 className="resume-heading">{t('resume.summary')}</h2>
            <p className="mt-2 text-body">{profile}</p>
          </section>

          <section data-reading-anchor className="mt-8">
            <h2 className="resume-heading">{t('resume.experience')}</h2>
            <div className="mt-4 space-y-5">
              {experience.map(({ id, name, role, start, end, startLabel, endLabel }) => (
                <section key={id} className="resume-job border-t border-rule pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-semibold">{name}</h3>
                    <p className="text-sm tabular-nums text-muted">
                      <time dateTime={start}>{startLabel}</time> – <time dateTime={end}>{endLabel}</time>
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-body">{role}</p>
                  <ul className="mt-2 list-disc space-y-1 ps-5 text-body marker:text-olive">
                    {resume.details[id].map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <section data-reading-anchor className="mt-8 border-t border-rule pt-5">
            <h2 className="resume-heading">{t('resume.skills')}</h2>
            <ul className="mt-2 space-y-2 text-body">
              {skills.map(({ id, title, detail }) => (
                <li key={id}><strong className="font-semibold text-ink">{title}</strong> · {detail}</li>
              ))}
            </ul>
          </section>

          <section data-reading-anchor className="mt-8 border-t border-rule pt-5">
            <h2 className="resume-heading">{t('resume.education')}</h2>
            <ul className="mt-2 space-y-2 text-body">
              {resume.education.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
          </section>

          <section data-reading-anchor className="mt-8 border-t border-rule pt-5">
            <h2 className="resume-heading">{t('resume.languages')}</h2>
            <p className="mt-2 text-body">{resume.languages}</p>
          </section>
        </article>
      </div>
    </>
  );
}
