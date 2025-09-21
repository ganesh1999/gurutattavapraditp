// next.config.mjs
import createNextIntlPlugin from 'next-intl/plugin'; // ✅ DO NOT ADD .js
import { routing } from './src/i18n/routing.js';     // ✅ .js is still required here

const withNextIntl = createNextIntlPlugin(routing);

export default withNextIntl({});
