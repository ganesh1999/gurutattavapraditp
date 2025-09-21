import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing.js';

export default getRequestConfig(async ({ requestLocale }) => {
  // IMPORTANT: requestLocale can be a promise; await it
  const requested = await requestLocale;

  // If middleware matched /hi, requested === 'hi'
  const active = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  // Optional debug:
  // console.log('request.ts → requested:', requested, '→ active:', active);

  return {
    locale: active,
    messages: (await import(`../../messages/${active}.json`)).default
  };
});
