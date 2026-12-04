import { createInstance } from 'i18next';
import { useTranslation } from 'react-i18next';
import { resources } from './resources';

export type Language = keyof typeof resources;

export const defaultLanguage: Language = 'en';
const languageLabels = {
  en: { label: 'English', shortLabel: 'EN' },
  'pt-BR': { label: 'Português', shortLabel: 'PT' },
} satisfies Record<Language, { label: string; shortLabel: string }>;

function isLanguage(code: string): code is Language {
  return Object.hasOwn(resources, code);
}

const supportedLanguages = Object.keys(languageLabels).filter(isLanguage);
export const languageOptions = supportedLanguages.map((code) => ({ code, ...languageLabels[code] }));

export function createPortfolioI18n() {
  const instance = createInstance();
  void instance.init({
    resources,
    lng: defaultLanguage,
    fallbackLng: defaultLanguage,
    supportedLngs: supportedLanguages,
    load: 'currentOnly',
    initAsync: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
  return instance;
}

export function usePortfolioTranslation() {
  const translation = useTranslation();
  const active = translation.i18n.language;
  const language = isLanguage(active) ? active : defaultLanguage;
  return { ...translation, language };
}
