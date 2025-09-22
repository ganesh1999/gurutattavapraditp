import {getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";

export const dynamic = "force-dynamic";

export default async function HomePage({params}) {
  const {locale} = params;
  const t = await getTranslations({locale, namespace: "HomePage"});

  return (
    <main className="min-h-screen">
      {/* Top notice / banner */}
      <div className="bg-primary-100 text-secondary text-center text-sm py-2 px-4">
        {t("topBanner")}
      </div>

      {/* Header / Hero */}
      <header className="bg-primary-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide uppercase bg-white text-secondary rounded-token-md shadow-token-soft">
            {t("badge")}
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-heading text-highlight font-bold leading-tight">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {t("tagline")}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/initiatives"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-secondary text-white font-semibold rounded-token-md shadow-token-soft hover:opacity-95"
              aria-label={t("cta")}
            >
              {t("cta")}
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-secondary text-secondary font-semibold rounded-token-md hover:bg-white/70"
            >
              {t("secondaryCta")}
            </Link>
          </div>

          {/* Trust row */}
          <ul className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-neutral-900/80">
            <li>✅ {t("trust.communityLed")}</li>
            <li>✅ {t("trust.transparent")}</li>
            <li>✅ {t("trust.inclusive")}</li>
          </ul>
        </div>
      </header>

      {/* Stats */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["stat1","stat2","stat3","stat4"].map(key => (
              <div key={key} className="rounded-token-lg bg-primary-50 p-6 text-center shadow-token-soft">
                <div className="text-3xl md:text-4xl font-bold text-secondary">{t(`${key}.value`)}</div>
                <div className="mt-1 text-sm">{t(`${key}.label`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Mission */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl font-heading text-secondary mb-4">{t("aboutHeading")}</h2>
            <p className="text-lg leading-relaxed">{t("aboutText")}</p>
            <div className="mt-6">
              <Link href="/about" className="text-highlight font-semibold underline underline-offset-4">
                {t("learnMore")}
              </Link>
            </div>
          </div>
          <aside className="bg-white rounded-token-lg shadow-token-soft p-6">
            <h3 className="text-xl font-heading text-highlight mb-3">{t("sidebar.title")}</h3>
            <ul className="space-y-3 text-sm leading-relaxed">
              <li>• {t("sidebar.point1")}</li>
              <li>• {t("sidebar.point2")}</li>
              <li>• {t("sidebar.point3")}</li>
              <li>• {t("sidebar.point4")}</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Initiatives */}
      <section className="bg-primary-100 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-3xl font-heading text-secondary">{t("initiativesHeading")}</h2>
            <Link href="/initiatives" className="text-highlight font-semibold">
              {t("viewAll")}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map((i) => (
              <article key={i} className="bg-white rounded-token-lg shadow-token-soft overflow-hidden">
                <div className="aspect-[16/9] bg-neutral-50" />
                <div className="p-6">
                  <h3 className="text-xl font-heading text-highlight mb-2">{t(`initiative${i}Title`)}</h3>
                  <p className="text-sm leading-relaxed">{t(`initiative${i}Text`)}</p>
                  <Link href="/initiatives" className="inline-block mt-4 text-secondary font-semibold">
                    {t("readMore")} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Livestream banner */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 rounded-token-lg bg-primary-50 shadow-token-soft p-6 md:p-8 text-center">
          <h3 className="text-2xl font-heading text-secondary">{t("live.title")}</h3>
          <p className="mt-2">{t("live.text")}</p>
          <Link href="/gallery" className="inline-block mt-4 px-5 py-2 bg-accent text-white rounded-token-md shadow-token-soft hover:bg-accent-900">
            {t("live.cta")}
          </Link>
        </div>
      </section>

      {/* Testimonial / Quote */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <blockquote className="text-xl md:text-2xl leading-relaxed">
            “{t("quote.text")}”
          </blockquote>
          <div className="mt-4 text-sm text-neutral-900/80">— {t("quote.attribution")}</div>
        </div>
      </section>

      {/* Schedule + CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-heading text-secondary mb-2">{t("scheduleHeading")}</h2>
            <p className="text-base">{t("scheduleText")}</p>
          </div>
          <div className="flex gap-3">
            <Link href="/schedule" className="px-5 py-2 bg-secondary text-white rounded-token-md shadow-token-soft">
              {t("viewSchedule")}
            </Link>
            <Link href="/contact" className="px-5 py-2 border border-secondary text-secondary rounded-token-md">
              {t("volunteer")}
            </Link>
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="bg-primary-50 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h3 className="text-2xl font-heading text-secondary">{t("donate.title")}</h3>
          <p className="mt-2 max-w-2xl mx-auto">{t("donate.text")}</p>
          <Link href="/donate" className="inline-block mt-5 px-6 py-3 bg-accent text-white rounded-token-md shadow-token-soft hover:bg-accent-900">
            {t("donate.cta")}
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-heading text-secondary mb-6">{t("faq.title")}</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1,2,3,4].map((i) => (
              <div key={i} className="bg-neutral-50 p-6 rounded-token-lg shadow-token-soft">
                <dt className="font-semibold text-highlight">{t(`faq.q${i}`)}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{t(`faq.a${i}`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-white text-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-heading text-lg">{t("footer.brand")}</div>
            <p className="mt-2 opacity-90">{t("footer.blurb")}</p>
          </div>
          <nav className="space-y-2">
            <div className="font-semibold mb-2">{t("footer.nav")}</div>
            <ul className="space-y-1">
              <li><Link href="/about" className="hover:underline">{t("footer.links.about")}</Link></li>
              <li><Link href="/initiatives" className="hover:underline">{t("footer.links.initiatives")}</Link></li>
              <li><Link href="/gallery" className="hover:underline">{t("footer.links.gallery")}</Link></li>
              <li><Link href="/schedule" className="hover:underline">{t("footer.links.schedule")}</Link></li>
              <li><Link href="/contact" className="hover:underline">{t("footer.links.contact")}</Link></li>
            </ul>
          </nav>
          <div>
            <div className="font-semibold mb-2">{t("footer.contact")}</div>
            <p className="opacity-90">{t("footer.email")}</p>
            <p className="opacity-90">{t("footer.address")}</p>
          </div>
        </div>
        <div className="text-center py-4 border-t border-white/20">
          {t("footer.copyright")}
        </div>
      </footer>
    </main>
  );
}
