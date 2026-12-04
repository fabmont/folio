import { useEffect, useState } from 'react';
import { usePortfolioTranslation } from '../i18n';

const timeZone = 'America/Sao_Paulo';
const clock = new Intl.DateTimeFormat('pt-BR', {
  timeZone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZoneName: 'short',
});
const year = new Intl.DateTimeFormat('pt-BR', { timeZone, year: 'numeric' });
const minute = 60_000;

export function FooterDetails() {
  const { t } = usePortfolioTranslation();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: number;

    function updateClock() {
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(
        updateClock,
        minute - (current.getTime() % minute),
      );
    }

    updateClock();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="border-t border-rule bg-paper text-ink">
      <div className="folio-wide flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 font-mono text-xs leading-5">
        <small className="text-[10px] text-accent">
          © {now && `${year.format(now)} `}
          {t('home.title')}
        </small>
        <p className="text-muted text-[10px]">
          {t('footer.location')}
          {now && (
            <>
              {' '}
              · <time dateTime={now.toISOString()}>{clock.format(now)}</time>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
