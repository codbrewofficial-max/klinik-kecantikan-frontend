import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import { whyBenefits } from "@/lib/clinic";
import Watermark from "@/components/Watermark";

export default function KenapaPage() {
  const config = getSiteConfig();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <header className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Kenapa Pakai Website Ini?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Website ini dibuat dengan platform Lentera Pasar — fondasi situs
          profesional yang membantu usaha seperti klinik Anda tampil kredibel
          dan menangkap calon klien secara otomatis.
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyBenefits.map((b, i) => (
          <div
            key={i}
            className="rounded-soft border border-line bg-white p-6"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-soft font-serif text-sm font-semibold text-teal">
              {i + 1}
            </span>
            <h3 className="mt-4 font-serif text-lg font-semibold text-ink">
              {b.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>
          </div>
        ))}
      </div>

      <section className="mt-12 rounded-soft border border-line bg-teal-soft/50 p-8 text-center">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Cocok untuk usaha lain?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Pendekatan yang sama bisa diterapkan untuk berbagai jenis usaha jasa.
          Pelajari lebih lanjut lewat Lentera Pasar.
        </p>
        <div className="mt-5">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-teal px-6 text-sm font-medium text-white transition hover:bg-teal-deep"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
