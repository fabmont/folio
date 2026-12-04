import type { getPortfolioContent } from '../content/portfolio';
import { HoverList } from './hover-list';

type Experience = ReturnType<typeof getPortfolioContent>['experience'];
type Period = Pick<Experience[number], 'start' | 'end' | 'startLabel' | 'endLabel'>;

export function CareerDates({ period, className = 'text-sm' }: { period: Period; className?: string }) {
  return (
    <p className={`tabular-nums text-muted ${className}`}>
      <time dateTime={period.start}>{period.startLabel}</time> – <time dateTime={period.end}>{period.endLabel}</time>
    </p>
  );
}

export function CareerHistory({ experience }: { experience: Experience }) {
  return (
    <HoverList as="ol" className="mt-7">
      {experience.map((entry) => (
        <li key={entry.id} data-hover-row className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
          <div>
            <h3 className="hover-row-label font-semibold">{entry.name}</h3>
            <p className="hover-row-label mt-0.5 text-sm leading-relaxed text-body">{entry.role}</p>
          </div>
          <CareerDates period={entry} className="hover-row-label font-mono text-xs" />
        </li>
      ))}
    </HoverList>
  );
}
