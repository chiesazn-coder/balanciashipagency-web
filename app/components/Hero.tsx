import Link from "next/link";

type HeroProps = {
  lang: "en" | "id";
};

export default function Hero({ lang }: HeroProps) {
  const t = {
    title:
      lang === "en"
        ? "Just in Time Port Agency Across Indonesia"
        : "Port Agency Tepat Waktu di Seluruh Indonesia",
    desc:
      lang === "en"
        ? "Ship agency solutions, husbandry support, and logistics coordination delivered by an experienced team, wherever your vessel calls."
        : "Solusi ship agency, dukungan husbandry, dan koordinasi logistik oleh tim berpengalaman, di setiap port call kapal Anda.",
    cta1: lang === "en" ? "Request PDA" : "Minta PDA",
    cta2: lang === "en" ? "Contact Operations" : "Hubungi Operasional",
    quick: lang === "en" ? "Quick access" : "Akses cepat",
    q1: lang === "en" ? "Services" : "Layanan",
    q2: lang === "en" ? "Port coverage" : "Cakupan pelabuhan",
    q3: lang === "en" ? "Crew change" : "Crew change",
    featured: lang === "en" ? "Featured update" : "Info terbaru",
    featureTitle:
      lang === "en"
        ? "Fast turnaround support for port calls in Batam"
        : "Dukungan turnaround cepat untuk port call di Batam",
  };

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
        <div
            className="h-full w-full bg-cover bg-center"
            style={{
            backgroundImage: "url('/media/hero.png')",
            }}
        />

        {/* Overlay supaya teks kebaca */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-950/20 to-transparent" />

        </div>


      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pb-20 pt-40 md:grid-cols-12 md:pt-48">
        {/* Left copy */}
        <div className="md:col-span-7">
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            {t.desc}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/${lang}/contact`}
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-white/90"
            >
              {t.cta1}
            </Link>
            <Link
              href={`/${lang}/contact`}
              className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"
            >
              {t.cta2}
            </Link>
          </div>

          <div className="mt-10">
            <div className="text-xs font-medium uppercase tracking-wider text-white/60">
              {t.quick}
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <Link
                className="text-white/85 hover:text-white"
                href={`/${lang}/services`}
              >
                {t.q1}
              </Link>
              <span className="text-white/35">/</span>
              <Link
                className="text-white/85 hover:text-white"
                href={`/${lang}/locations`}
              >
                {t.q2}
              </Link>
              <span className="text-white/35">/</span>
              <Link
                className="text-white/85 hover:text-white"
                href={`/${lang}/services/crew-change`}
              >
                {t.q3}
              </Link>
            </div>
          </div>
        </div>

        {/* Right featured panel */}
        <div className="md:col-span-5 md:pt-6">
          <div className="rounded-2xl bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur">
            <div className="text-xs font-medium uppercase tracking-wider text-white/60">
              {t.featured}
            </div>
            <div className="mt-3 text-xl font-semibold text-white">
              {t.featureTitle}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-white/70">Balancia Ship Agency</div>
              <Link
                href={`/${lang}/news`}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
              >
                {lang === "en" ? "Read more" : "Baca selengkapnya"}
              </Link>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">
              {lang === "en" ? "Memberships" : "Keanggotaan"}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-white/10 px-3 py-1 text-white/80 ring-1 ring-white/10">
                BIMCO
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-white/80 ring-1 ring-white/10">
                FONASBA
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-white/80 ring-1 ring-white/10">
                ISO
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
