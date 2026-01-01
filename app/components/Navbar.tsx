import Link from "next/link";
import Image from "next/image";

type NavbarProps = {
  lang: "en" | "id";
};

export default function Navbar({ lang }: NavbarProps) {
  const otherLang = lang === "en" ? "id" : "en";
  const switchHref = `/${otherLang}`;

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        {/* Logo */}
        <Link href={`/${lang}`} className="flex items-center gap-3">
          <Image
            src="/brand/balancia-logo.png"
            alt="Balancia"
            width={220}
            height={64}
            priority
            className="h-12 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
          />
        </Link>

        {/* Nav */}
        <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-wide text-white/90 md:flex">
          <Link className="hover:text-white" href={`/${lang}/about`}>
            {lang === "en" ? "About" : "Tentang"}
          </Link>
          <Link className="hover:text-white" href={`/${lang}/services`}>
            {lang === "en" ? "Services" : "Layanan"}
          </Link>
          <Link className="hover:text-white" href={`/${lang}/locations`}>
            {lang === "en" ? "Locations" : "Lokasi"}
          </Link>
          <Link className="hover:text-white" href={`/${lang}/news`}>News</Link>
          <Link className="hover:text-white" href={`/${lang}/contact`}>
            {lang === "en" ? "Contact" : "Kontak"}
          </Link>

          <span className="text-white/35">|</span>

          <Link
            href={switchHref}
            className="rounded-full bg-white/10 px-4 py-2 text-[12px] font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
          >
            {lang.toUpperCase()} / {otherLang.toUpperCase()}
          </Link>
        </nav>

        {/* Mobile */}
        <div className="md:hidden">
          <Link
            href={switchHref}
            className="rounded-full bg-white/10 px-4 py-2 text-[12px] font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
          >
            {lang.toUpperCase()} / {otherLang.toUpperCase()}
          </Link>
        </div>
      </div>
    </header>
  );
}
