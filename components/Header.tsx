"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface HeaderProps {
  siteName: string;
  isPaid: boolean;
}

const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/tentang", label: "Tentang" },
  { href: "/galeri", label: "Galeri" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
];

const NAV_PAID = [
  ...NAV,
  { href: "/kenapa-website", label: "Kenapa Website Ini?" },
];

export default function Header({ siteName, isPaid }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const links = isPaid ? NAV_PAID : NAV;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-serif font-semibold text-ink"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal text-white text-sm">
            R
          </span>
          {siteName}
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition hover:text-teal ${
                isActive(l.href) ? "text-teal font-medium" : "text-muted"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="absolute right-0 top-0 flex h-full w-[78%] max-w-sm flex-col bg-canvas shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="flex items-center gap-2 font-serif font-semibold text-ink">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal text-white text-sm">
                  R
                </span>
                {siteName}
              </span>
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted hover:text-ink"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col px-3 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-base transition hover:bg-teal-soft ${
                    isActive(l.href) ? "text-teal font-medium" : "text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto border-t border-line p-5">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Klinik%20Radia%20Aesthetic%2C%20saya%20ingin%20konsultasi%20tentang%20perawatan%20wajah."
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-clay px-4 text-base font-medium text-white hover:bg-clay-hover"
              >
                Konsultasi Sekarang
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
