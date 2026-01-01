import Image from "next/image";

type TrustedByMarqueeProps = {
  lang: "en" | "id";
};

const LOGOS = [
  { src: "/clients/msc.png", alt: "MSC" },
  { src: "/clients/aicl.png", alt: "AICL" },
  { src: "/clients/eimskip.png", alt: "Eimskip" },
  { src: "/clients/cargow.png", alt: "Cargow" },
  { src: "/clients/thorship.png", alt: "ThorShip" },
  { src: "/clients/wasco.png", alt: "Wasco" },
  { src: "/clients/unifeede.png", alt: "Unifeede" },
];

export default function TrustedByMarquee({ lang }: TrustedByMarqueeProps) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-16">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            {lang === "en" ? "Trusted by" : "Dipercaya oleh"}
          </div>
        </div>

        {/* Marquee */}
        <div className="relative mt-10 overflow-hidden">
          {/* soft fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />

          <div className="balancia-marquee flex w-max items-center gap-14 py-6">
            {/* 1st track */}
            {LOGOS.map((l) => (
              <Logo key={`a-${l.src}`} src={l.src} alt={l.alt} />
            ))}
            {/* 2nd track (duplicate for seamless loop) */}
            {LOGOS.map((l) => (
              <Logo key={`b-${l.src}`} src={l.src} alt={l.alt} />
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}

function Logo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex h-10 w-[150px] items-center justify-center opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 md:h-12 md:w-[170px]">
      <Image
        src={src}
        alt={alt}
        width={180}
        height={60}
        className="h-full w-auto object-contain"
      />
    </div>
  );
}
