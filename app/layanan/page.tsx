import { getSiteConfig } from "@/lib/data";
import { treatments, treatmentCategories } from "@/lib/clinic";
import TreatmentList from "@/components/TreatmentList";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

export default function LayananPage() {
  const config = getSiteConfig();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <header className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Layanan & Treatment
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Daftar treatment per kategori. Harga dan durasi bersifat estimasi —
          final disesuaikan setelah konsultasi kulit. Kami tidak menjanjikan
          hasil instan atau perubahan permanen.
        </p>
      </header>

      <div className="mt-10 space-y-12">
        {treatmentCategories.map((cat) => {
          const items = treatments.filter((t) => t.category === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat}>
              <div className="flex items-baseline justify-between border-b border-line pb-3">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  {cat}
                </h2>
                <span className="text-xs text-muted">{items.length} treatment</span>
              </div>
              <div className="mt-5">
                <TreatmentList treatments={items} />
              </div>
            </section>
          );
        })}
      </div>

      <section className="mt-14 rounded-soft border border-line bg-white p-8 text-center">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Tidak yakin treatment mana yang cocok?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Mulai dari konsultasi kulit personal bersama dokter. Gratis tekanan
          untuk beli paket.
        </p>
        <div className="mt-5 flex justify-center">
          <WhatsAppButton
            waNumber={config.wa_number}
            message="Halo, saya ingin konsultasi kulit dulu sebelum tentukan treatment."
            label="Konsultasi Sekarang"
            size="lg"
          />
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
