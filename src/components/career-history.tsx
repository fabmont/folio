import type { getPortfolioContent } from '../content/portfolio';

type Experience = ReturnType<typeof getPortfolioContent>['experience'];

export function CareerHistory({ experience }: { experience: Experience }) {
  return (
    <ol className="mt-7 border-t border-rule">
      {experience.map(({ id, name, role, start, end, startLabel, endLabel }) => (
        <li key={id} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
          <div>
            <h3 className="font-semibold">{name}</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-body">{role}</p>
          </div>
          <p className="text-sm tabular-nums text-muted">
            <time dateTime={start}>{startLabel}</time> – <time dateTime={end}>{endLabel}</time>
          </p>
        </li>
      ))}
    </ol>
  );
}
