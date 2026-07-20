import { getSiteConfig } from "@/lib/data";
import ConsultationForm from "@/components/ConsultationForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

export default function KontakPage() {
  const config = getSiteConfig();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <header className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Kontak & Booking
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Isi formulir konsultasi, lalu kami teruskan ke WhatsApp untuk
          konfirmasi jadwal. Atau hubungi kami langsung.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="font-serif text-xl font-semibold text-ink">
            Formulir konsultasi
          </h2>
          <p className="mt-1 text-sm text-muted">
            Setelah dikirim, pesan WhatsApp akan terisi otomatis.
          </p>
          <div className="mt-5">
            <ConsultationForm waNumber={config.wa_number} />
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-soft border border-line bg-white p-6">
            <h3 className="font-serif text-lg font-semibold text-ink">
              Alamat & Jam
            </h3>
            <div className="mt-4 space-y-3 text-sm text-muted">
              <p className="leading-relaxed">{config.address}</p>
              <p>{config.business_hours}</p>
            </div>
            <div className="mt-5">
              <WhatsAppButton
                waNumber={config.wa_number}
                message="Halo, saya ingin konfirmasi alamat & jam buka klinik."
                label="Chat Lokasi"
                size="sm"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-soft border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/clinic-map.jpg"
              alt="Peta lokasi klinik Radia Aesthetic di Gejayan, Sleman"
              className="h-48 w-full object-cover"
            />
            <p className="bg-canvas px-4 py-2 text-xs text-muted">
              Ilustrasi peta lokasi — Jl. Gejayan (Affandi), Sleman.
            </p>
          </div>
        </aside>
      </div>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
