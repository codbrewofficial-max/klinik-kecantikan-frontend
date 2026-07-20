import Link from "next/link";
import Watermark from "./Watermark";
import WhatsAppButton from "./WhatsAppButton";

interface FooterProps {
  siteName: string;
  address: string;
  businessHours: string;
  waNumber: string;
  isPaid: boolean;
}

const NAV_LINKS_BASE = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/tentang", label: "Tentang" },
  { href: "/galeri", label: "Galeri" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
];

const NAV_LINKS_PAID = [
  ...NAV_LINKS_BASE,
  { href: "/kenapa-website", label: "Kenapa Website Ini?" },
];

const SERVICE_LINKS = [
  { href: "/layanan", label: "Konsultasi Kulit" },
  { href: "/layanan", label: "Facial Treatment" },
  { href: "/layanan", label: "Acne Therapy" },
  { href: "/layanan", label: "Chemical Peel" },
  { href: "/layanan", label: "Glow Treatment" },
];

export default function Footer({
  siteName,
  address,
  businessHours,
  waNumber,
  isPaid,
}: FooterProps) {
  return (
    <footer className="mt-20 border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal text-white text-sm">
              R
            </span>
            {siteName}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Klinik perawatan wajah & kulit non-bedah berbasis konsultasi personal.
            Evidence-based skincare sejak 2021.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:text-teal"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5 0-4.74.07-.9.04-1.38.2-1.7.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.32-.28.8-.32 1.7C3.42 8.5 3.4 8.85 3.4 12s0 3.5.07 4.74c.04.9.2 1.38.32 1.7.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.13.8.28 1.7.32 1.24.07 1.59.07 4.74.07s3.5 0 4.74-.07c.9-.04 1.38-.2 1.7-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.32.28-.8.32-1.7.07-1.24.07-1.59.07-4.74s0-3.5-.07-4.74c-.04-.9-.2-1.38-.32-1.7a2.85 2.85 0 0 0-.69-1.06 2.85 2.85 0 0 0-1.06-.69c-.32-.13-.8-.28-1.7-.32C15.5 4 15.15 4 12 4zm0 3.06A4.94 4.94 0 1 1 12 17a4.94 4.94 0 0 1 0-9.88zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28zM17.4 5.5a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z" />
              </svg>
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:text-teal"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.95.51 3.78 1.4 5.37L2 22l4.9-1.34a9.9 9.9 0 0 0 5.14 1.45h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm4.52 12.05c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Navigasi</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {(isPaid ? NAV_LINKS_PAID : NAV_LINKS_BASE).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition hover:text-teal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Layanan</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICE_LINKS.map((l, i) => (
              <li key={i}>
                <Link href={l.href} className="text-muted transition hover:text-teal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Kontak</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li className="leading-relaxed">{address}</li>
            <li>{businessHours}</li>
          </ul>
          <div className="mt-4">
            <WhatsAppButton
              waNumber={waNumber}
              message="Halo Klinik Radia Aesthetic, saya ingin konsultasi."
              label="Booking via WhatsApp"
              size="sm"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {siteName}. Seluruh hak cipta dilindungi.</p>
          <Watermark variant="footer" isPaid={isPaid} />
        </div>
      </div>
    </footer>
  );
}
