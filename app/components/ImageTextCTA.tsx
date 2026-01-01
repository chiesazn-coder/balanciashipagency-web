import Link from "next/link";
import Image from "next/image";

type ImageTextCTAProps = {
  lang: "en" | "id";
};

export default function ImageTextCTA({ lang }: ImageTextCTAProps) {
  const t = {
    p1:
      lang === "en"
        ? "With experienced on-ground coordination, Balancia supports vessel calls across Indonesia through fast documentation, clear communication, and reliable execution."
        : "Dengan koordinasi lapangan yang berpengalaman, Balancia mendukung port call di seluruh Indonesia melalui dokumentasi cepat, komunikasi jelas, dan eksekusi yang andal.",
    p2:
      lang === "en"
        ? "A trusted network of local partners and port stakeholders helps operations stay efficient, compliant, and on schedule, even under tight timelines."
        : "Jaringan partner lokal dan pemangku kepentingan pelabuhan membantu operasi tetap efisien, patuh, dan sesuai jadwal, bahkan saat timeline ketat.",
    cta1: lang === "en" ? "Services" : "Layanan",
    cta2: lang === "en" ? "Sustainability" : "Sustainability",
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-14">
          {/* Left image */}
          <div className="md:col-span-7">
            <div className="relative overflow-hidden rounded-none shadow-[0_10px_35px_rgba(15,23,42,0.10)]">
              <div className="relative h-[220px] sm:h-[300px] md:h-[420px]">
                <Image
                  src="/media/section-2.png"
                  alt="Balancia operations"
                  fill
                  className="object-cover object-[center_65%]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 60vw"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 ring-1 ring-black/5" />
            </div>
          </div>

          {/* Right copy */}
          <div className="md:col-span-5">
            <div className="space-y-6 text-[16px] leading-relaxed text-slate-700">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            {/* CTA buttons (square style like reference) */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href={`/${lang}/services`}
                className="inline-flex min-w-[160px] items-center justify-center border border-slate-200 bg-sky-200/70 px-8 py-3 text-sm font-semibold text-slate-900 hover:bg-sky-200"
              >
                {t.cta1}
              </Link>

              <Link
                href={`/${lang}/sustainability`}
                className="inline-flex min-w-[200px] items-center justify-center border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                {t.cta2}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
