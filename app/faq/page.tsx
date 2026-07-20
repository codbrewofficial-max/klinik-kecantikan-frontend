import { getSiteConfig } from "@/lib/data";
import { faqs } from "@/lib/clinic";
import FAQAccordion from "@/components/FAQAccordion";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

export default function FaqPage() {
  const config = getSiteConfig();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <header>
        <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
          FAQ
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Pertanyaan umum seputar treatment, keamanan, dan proses konsultasi.
        </p>
      </header>

      <div className="mt-8">
        <FAQAccordion items={faqs} />
      </div>

      <section className="mt-12 rounded-soft border border-line bg-white p-8 text-center">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Masih ada pertanyaan?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Tim kami siap menjawab langsung via WhatsApp.
        </p>
        <div className="mt-5 flex justify-center">
          <WhatsAppButton
            waNumber={config.wa_number}
            message="Halo, saya punya pertanyaan tentang treatment di Klinik Radia Aesthetic."
            label="Tanya via WhatsApp"
            size="lg"
          />
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
