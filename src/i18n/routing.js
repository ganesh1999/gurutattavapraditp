// src/i18n/routing.js  (ESM)
import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['mr', 'hi', 'en'],   // ✅ include mr & hi
  defaultLocale: 'mr',           // ✅ default to mr (optional)
  localePrefix: 'always'
});
