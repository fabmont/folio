import { createInstance } from 'i18next';
import { useTranslation } from 'react-i18next';
import { resources } from './resources';

export type Language = keyof typeof resources;

export const defaultLanguage: Language = 'en';

export function createPortfolioI18n() {
  const instance = createInstance();
  void instance.init({
    resources,
    lng: defaultLanguage,
    fallbackLng: defaultLanguage,
    supportedLngs: Object.keys(resources),
    load: 'currentOnly',
    initAsync: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
  return instance;
}

export function usePortfolioTranslation() {
  const translation = useTranslation();
  const language: Language = translation.i18n.language === 'pt-BR' ? 'pt-BR' : 'en';
  return { ...translation, language };
}
