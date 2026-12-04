import { usePortfolioTranslation } from '../i18n';

export function PostDate({ date }: { date: string }) {
  const { language } = usePortfolioTranslation();
  const label = new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(date));
  return <time dateTime={date} lang={language}>{label}</time>;
}
