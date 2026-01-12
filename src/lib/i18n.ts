import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '@/locales/en.json';
import pt from '@/locales/pt.json';
import es from '@/locales/es.json';
import he from '@/locales/he.json';

export const languages = [
  { code: 'en', name: 'English', flag: '/assets/images/us.svg', dir: 'ltr' },
  { code: 'pt', name: 'Português', flag: '/assets/images/br.svg', dir: 'ltr' },
  { code: 'es', name: 'Español', flag: '/assets/images/es.svg', dir: 'ltr' },
  { code: 'he', name: 'עברית', flag: '/assets/images/il.svg', dir: 'rtl' }
] as const;

export type LanguageCode = (typeof languages)[number]['code'];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
      es: { translation: es },
      he: { translation: he }
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

export default i18n;
