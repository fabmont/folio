import type { getPortfolioContent } from '../content/portfolio';

type Experience = ReturnType<typeof getPortfolioContent>['experience'];
type Period = Pick<Experience[number], 'start' | 'end' | 'startLabel' | 'endLabel'>;

export function CareerDates({ period }: { period: Period }) {
  return (
    <p className="text-sm tabular-nums text-muted">
      <time dateTime={period.start}>{period.startLabel}</time> – <time dateTime={period.end}>{period.endLabel}</time>
    </p>
  );
}

export function CareerHistory({ experience }: { experience: Experience }) {
  return (
    <ol className="mt-7 border-t border-rule">
      {experience.map((entry) => (
        <li key={entry.id} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
          <div>
            <h3 className="font-semibold">{entry.name}</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-body">{entry.role}</p>
          </div>
          <CareerDates period={entry} />
        </li>
      ))}
    </ol>
  );
}
