import { setRequestLocale, getTranslations } from 'next-intl/server';

export default async function IndexPage({ params }) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  console.log('Locale in page:', locale);

  // Server-safe translation API
  const t = await getTranslations({ locale, namespace: 'HomePage' });

  return (
    <main className="p-10 text-center">
      <h1 className="text-4xl font-bold">{t('title')}</h1>
    </main>
  );
}
