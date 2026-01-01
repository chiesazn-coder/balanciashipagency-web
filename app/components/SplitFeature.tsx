import Image from "next/image";

type SplitFeatureProps = {
  lang: "en" | "id";
};

export default function SplitFeature({ lang }: SplitFeatureProps) {
  const t = {
    headline:
      lang === "en"
        ? ["FASTER", "SAFER", "SMOOTHER"]
        : ["LEBIH", "CEPAT", "LANCAR"],
    body:
      lang === "en"
        ? "Efficient and compliant port agency support for your vessel calls. With experienced coordination, clear documentation, and reduced operational friction, your turnaround is kept on schedule. We help your business move with confidence."
        : "Dukungan ship agency yang efisien dan patuh untuk port call kapal Anda. Dengan koordinasi berpengalaman, dokumentasi yang rapi, dan proses yang lebih minim hambatan, turnaround tetap sesuai jadwal. Bisnis Anda dibantu bergerak lebih percaya diri.",
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Left */}
          <div className="md:col-span-5">
            <h2 className="text-[44px] font-extrabold uppercase leading-[0.9] tracking-tight text-slate-900 sm:text-6xl">
              {t.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <div className="mt-8 flex items-start gap-4 sm:mt-10">
              {/* marker icon */}
              <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900/5 ring-1 ring-slate-900/10">
                <span className="h-3.5 w-3.5 rounded-sm bg-sky-600" />
              </span>

              <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {t.body}
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="md:col-span-7">
            <div className="relative overflow-hidden rounded-2xl shadow-[0_10px_35px_rgba(15,23,42,0.12)]">
              {/* Responsive height */}
              <div className="relative h-[260px] sm:h-[340px] md:h-[520px]">
                <Image
                  src="/media/section-1.png"
                  alt="Port operations"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 60vw"
                  priority={false}
                />
              </div>

              {/* Optional subtle overlay for modern look */}
              <div className="pointer-events-none absolute inset-0 ring-1 ring-black/5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
