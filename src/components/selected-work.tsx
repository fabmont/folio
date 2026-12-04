import { useState } from 'react';
import type { getPortfolioContent } from '../content/portfolio';
import { usePortfolioTranslation } from '../i18n';
import { HoverList } from './hover-list';

type Project = ReturnType<typeof getPortfolioContent>['projects'][number];

export function SelectedWork({ projects }: { projects: Project[] }) {
  const { t } = usePortfolioTranslation();
  const [openProject, setOpenProject] = useState<Project['id'] | null>(null);

  return (
    <section id="work" data-reading-anchor aria-labelledby="work-heading" className="folio-wide border-t border-rule pt-8 sm:pt-11">
      <div className="mx-auto max-w-160">
        <h2 id="work-heading" className="folio-section-title">{t('home.selected')}</h2>
        <p className="mt-3 text-body">{t('home.workIntro')}</p>
      </div>
      <HoverList className="mt-7 sm:mt-9" listClassName="project-list">
        {projects.map((project) => {
          const isOpen = openProject === project.id;
          const buttonId = `project-${project.id}`;
          const panelId = `${buttonId}-details`;

          return (
            <li key={project.id} data-hover-row>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-controls={panelId}
                  aria-expanded={isOpen}
                  className="project-button grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-4 text-left aria-expanded:bg-accent-wash sm:px-4 sm:py-5"
                  onClick={() => setOpenProject((current) => current === project.id ? null : project.id)}
                >
                  <span>
                    <span className="hover-row-label block text-base font-semibold tracking-[-0.015em] text-ink sm:text-lg">{project.title}</span>
                    <span className="mt-1 block text-sm leading-snug font-normal text-body">{project.summary}</span>
                    <span className="hover-row-label mt-2 block text-xs font-medium tabular-nums text-muted">
                      {project.period}
                    </span>
                  </span>
                  <span className="project-toggle" aria-hidden="true" />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className="project-detail"
              >
                <div data-open-project-note={isOpen ? '' : undefined} className="project-detail-inner">
                  <div className="rounded-xl bg-accent-wash p-5 sm:p-7">
                    <p className="text-sm font-semibold text-accent-strong">{t('home.contribution')}</p>
                    <p className="mt-3 text-lg leading-relaxed text-ink">{project.note}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </HoverList>
    </section>
  );
}
