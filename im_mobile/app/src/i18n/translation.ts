import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en/translations.json';
import hu from './hu/translations.json';
import ro from './ro/translations.json';


const resources = {
  'hu': { translation: hu },
  'ro': { translation: ro },
  'en': { translation: en }
};

i18n
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    resources,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
