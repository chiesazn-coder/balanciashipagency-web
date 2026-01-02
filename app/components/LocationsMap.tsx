"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type LocationsMapProps = {
  lang: "en" | "id";
};

type RegionKey = "west" | "central" | "east";

type Port = {
  id: string;
  name: string;
  href: string; // nanti link ke detail port
  region: RegionKey;
  // posisi pin di peta (dalam persen)
  x: number; // 0 - 100
  y: number; // 0 - 100
};

export default function LocationsMap({ lang }: LocationsMapProps) {
  const t = {
    title: lang === "en" ? "Locations" : "Lokasi",
    desc:
      lang === "en"
        ? "Balancia supports vessel calls across key Indonesian ports. Select a region to see coverage."
        : "Balancia mendukung port call di pelabuhan-pelabuhan utama Indonesia. Pilih region untuk melihat cakupan.",
    tab: {
      west: lang === "en" ? "West" : "Barat",
      central: lang === "en" ? "Central" : "Tengah",
      east: lang === "en" ? "East" : "Timur",
    },
  };

  // STEP 1: isi dulu beberapa port contoh.
  // Nanti kamu tinggal tambah port pelan-pelan.
  const PORTS: Port[] = [
    {
      id: "batam",
      name: "Batam",
      href: `/${lang}/locations/batam`,
      region: "west",
      x: 33, // contoh, nanti kita adjust
      y: 46,
    },
    {
      id: "tanjung-priok",
      name: "Tanjung Priok",
      href: `/${lang}/locations/tanjung-priok`,
      region: "west",
      x: 41,
      y: 55,
    },
    {
      id: "surabaya",
      name: "Surabaya",
      href: `/${lang}/locations/surabaya`,
      region: "central",
      x: 50,
      y: 63,
    },
    {
      id: "balikpapan",
      name: "Balikpapan",
      href: `/${lang}/locations/balikpapan`,
      region: "central",
      x: 63,
      y: 56,
    },
    {
      id: "sorong",
      name: "Sorong",
      href: `/${lang}/locations/sorong`,
      region: "east",
      x: 82,
      y: 52,
    },
  ];

  const [region, setRegion] = useState<RegionKey>("west");
  const ports = useMemo(() => PORTS.filter((p) => p.region === region), [region]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* MAP SIDE */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl bg-slate-50 ring-1 ring-black/5">
              {/* Map container ratio */}
              <div className="relative aspect-[16/10] w-full md:aspect-[16/9]">
                <Image
                  src="/maps/indonesia.png" // ganti ke .png kalau belum ada svg
                  alt="Indonesia map"
                  fill
                  className="object-contain p-6 md:p-10"
                  priority={false}
                />

                {/* Pins */}
                {ports.map((p) => (
                  <button
                    key={p.id}
                    className="group absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    aria-label={p.name}
                    title={p.name}
                    onClick={() => {
                      // nanti bisa: scroll ke list / open detail
                      // untuk sekarang biar kliknya terasa hidup
                      const el = document.getElementById(`port-${p.id}`);
                      el?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                  >
                    <span className="relative block h-3.5 w-3.5 rounded-full bg-sky-500 shadow-[0_0_0_6px_rgba(14,165,233,0.18)] transition group-hover:shadow-[0_0_0_10px_rgba(14,165,233,0.22)]" />
                    <span className="pointer-events-none absolute left-1/2 top-[130%] -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white opacity-0 shadow-sm transition group-hover:opacity-100">
                      {p.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CONTENT SIDE */}
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              {t.title}
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-600 md:text-lg">
              {t.desc}
            </p>

            {/* Tabs */}
            <div className="mt-8 overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
              <div className="grid grid-cols-3 text-sm font-semibold">
                <TabButton active={region === "west"} onClick={() => setRegion("west")}>
                  {t.tab.west}
                </TabButton>
                <TabButton
                  active={region === "central"}
                  onClick={() => setRegion("central")}
                >
                  {t.tab.central}
                </TabButton>
                <TabButton active={region === "east"} onClick={() => setRegion("east")}>
                  {t.tab.east}
                </TabButton>
              </div>

              {/* List */}
              <div className="divide-y divide-slate-200">
                {ports.map((p) => (
                  <Link
                    key={p.id}
                    id={`port-${p.id}`}
                    href={p.href}
                    className="group flex items-center justify-between px-6 py-5 text-slate-900 hover:bg-slate-50"
                  >
                    <div className="text-base font-medium">{p.name}</div>
                    <div className="text-sky-600 transition group-hover:translate-x-0.5">
                      →
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-500">
              {lang === "en"
                ? "More ports will be added progressively as coverage pages are prepared."
                : "Daftar pelabuhan akan ditambahkan bertahap seiring halaman coverage dibuat."}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "px-4 py-4 text-center transition",
        active
          ? "bg-sky-50 text-sky-700 shadow-[inset_0_-2px_0_0_rgba(14,165,233,1)]"
          : "text-slate-700 hover:bg-slate-50",
      ].join(" ")}
      type="button"
    >
      {children}
    </button>
  );
}
