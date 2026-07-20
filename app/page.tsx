import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import {
  treatments,
  testimonials,
  faqs,
} from "@/lib/clinic";
import WhatsAppButton from "@/components/WhatsAppButton";
import TreatmentList from "@/components/TreatmentList";
import FAQAccordion from "@/components/FAQAccordion";
import Watermark from "@/components/Watermark";

const CONSULT_MSG =
  "Halo Klinik Radia Aesthetic, saya ingin konsultasi perawatan kulit.";

export default function HomePage() {
  const config = getSiteConfig();
  const featured = treatments.filter((t) =>
    ["konsultasi-kulit", "facial-treatment", "acne-therapy", "glow-treatment"].includes(
      t.slug
    )
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-teal-soft/60 to-canvas">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="inline-flex rounded-full border border-teal-light/40 bg-white px-3 py-1 text-xs font-medium text-teal">
              Evidence-based skincare · Sejak 2021
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Perawatan kulit tenang, presisi, dan personal.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Setiap treatment di Klinik Radia Aesthetic diawali konsultasi kulit
              personal bersama dokter — bukan paket pukul rata. Kami membantu
              memperbaiki tampilan kulit Anda sesuai kondisi aktual.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppButton
                waNumber={config.wa_number}
                message={CONSULT_MSG}
                label="Konsultasi Sekarang"
                size="lg"
              />
              <Link
                href="/layanan"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line bg-white px-6 text-base font-medium text-ink transition hover:border-teal-light"
              >
                Lihat Layanan
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-soft border border-line shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-clinic.jpg"
                alt="Ruang konsultasi klinik Radia Aesthetic"
                className="h-72 w-full object-cover md:h-96"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-soft bg-white p-4 shadow-md sm:block">
              <p className="text-2xl font-serif font-semibold text-teal">500+</p>
              <p className="text-xs text-muted">klien sejak 2021</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Layanan unggulan
            </h2>
            <p className="mt-2 text-sm text-muted">
              Estimasi harga & durasi — bukan janji hasil.
            </p>
          </div>
          <Link href="/layanan" className="text-sm font-medium text-teal hover:underline">
            Semua layanan →
          </Link>
        </div>
        <div className="mt-8">
          <TreatmentList treatments={featured} />
        </div>
        {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
      </section>

      {/* Differentiator */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Kenapa Radia Aesthetic?
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                t: "Konsultasi dulu, treatment kemudian",
                d: "Dokter meninjau kondisi kulit Anda sebelum menyusun rekomendasi. Tidak ada treatment tanpa pemahaman awal.",
              },
              {
                t: "Rekomendasi berbasis kondisi aktual",
                d: "Bukan paket baku untuk semua orang. Apa yang Anda jalani disesuaikan dengan kebutuhan kulit Anda.",
              },
              {
                t: "Progress tercatat untuk follow-up",
                d: "Setiap kunjungan dicatat sehingga perubahan tampilan kulit bisa terlihat secara terukur dari waktu ke waktu.",
              },
            ].map((f) => (
              <div
                key={f.t}
                className="rounded-soft border border-line p-5"
              >
                <div className="h-px w-10 bg-teal" />
                <h3 className="mt-4 font-serif text-lg font-semibold text-ink">
                  {f.t}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Cerita klien
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-soft border border-line bg-white p-5"
            >
              <blockquote className="text-sm leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-muted">
                <span className="font-medium text-ink">{t.name}</span> — {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Before/After preview */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Preview before & after
              </h2>
              <p className="mt-2 text-sm text-muted">
                Hasil bervariasi tiap individu — foto ilustrasi.
              </p>
            </div>
            <Link href="/galeri" className="text-sm font-medium text-teal hover:underline">
              Galeri lengkap →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { c: "Jerawat", img: "/images/ba-acne-after.jpg" },
              { c: "Kusam", img: "/images/ba-dull-after.jpg" },
              { c: "Penuaan dini", img: "/images/ba-aging-after.jpg" },
            ].map((p) => (
              <div key={p.c} className="overflow-hidden rounded-soft border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.c} className="h-44 w-full object-cover" />
                <p className="bg-canvas px-3 py-2 text-xs text-muted">{p.c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Pertanyaan umum
        </h2>
        <div className="mt-8">
          <FAQAccordion items={faqs.slice(0, 4)} />
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/faq"
            className="text-sm font-medium text-teal hover:underline"
          >
            Lihat semua FAQ →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
            Mulai dengan konsultasi kulit personal
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-teal-soft">
            Tanpa hard-selling. Kami bantu Anda paham kondisi kulit dulu, lalu
            susun treatment yang sesuai.
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppButton
              waNumber={config.wa_number}
              message={CONSULT_MSG}
              label="Booking via WhatsApp"
              size="lg"
              className="!bg-clay hover:!bg-clay-hover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
