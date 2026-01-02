import Link from "next/link";
import Image from "next/image";

type ImpactTilesProps = {
  lang: "en" | "id";
};

export default function ImpactTiles({ lang }: ImpactTilesProps) {
  const t = {
    heading: lang === "en" ? "Our Impact" : "Dampak Kami",
    cta: lang === "en" ? "Find out more" : "Lihat selengkapnya",
    cards:
      lang === "en"
        ? [
            {
              title: "Services",
              desc: "Operational support that keeps port calls efficient, compliant, and on schedule across Indonesia.",
              href: `/${lang}/services`,
              img: "/impact/services.png",
            },
            {
              title: "About",
              desc: "A dedicated team built around fast coordination, clear documentation, and reliable execution.",
              href: `/${lang}/about`,
              img: "/impact/endy.jpeg",
            },
            {
              title: "Marine Information",
              desc: "Port insights and local guidance to help planning stay accurate before your vessel arrives.",
              href: `/${lang}/marine-information`,
              img: "/impact/marine.png",
            },
          ]
        : [
            {
              title: "Services",
              desc: "Dukungan operasional agar port call tetap efisien, patuh, dan sesuai jadwal di Indonesia.",
              href: `/${lang}/services`,
              img: "/impact/services.jpg",
            },
            {
              title: "About",
              desc: "Tim yang fokus pada koordinasi cepat, dokumen jelas, dan eksekusi yang andal.",
              href: `/${lang}/about`,
              img: "/impact/about.jpg",
            },
            {
              title: "Marine Information",
              desc: "Info pelabuhan dan arahan lokal agar perencanaan lebih akurat sebelum kapal tiba.",
              href: `/${lang}/marine-information`,
              img: "/impact/marine.jpg",
            },
          ],
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-16">
        <h2 className="text-center text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
          {t.heading}
        </h2>

        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
          {t.cards.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative overflow-hidden rounded-2xl bg-slate-900 shadow-sm ring-1 ring-black/5"
            >
              {/* Image */}
              <div className="relative h-[360px] w-full md:h-[520px]">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  priority={false}
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </div>

              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-black/10" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <div className="text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white md:text-5xl">
                  {c.title}
                </div>

                <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-white/80 md:text-base">
                  {c.desc}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  <span className="text-sky-300">›</span>
                  <span className="underline-offset-4 group-hover:underline">
                    {t.cta}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
