import { getSiteConfig } from "@/lib/data";
import DoctorProfile from "@/components/DoctorProfile";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

export default function TentangPage() {
  const config = getSiteConfig();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <header className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Tentang Klinik Radia Aesthetic
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Didirikan 2021 di Gejayan, Sleman — klinik perawatan wajah & kulit
          non-bedah dengan pendekatan evidence-based skincare.
        </p>
      </header>

      <div className="mt-10">
        <DoctorProfile
          name="dr. Radia Anindya"
          title="Dokter Estetika · Pendiri Klinik Radia Aesthetic"
          photo="/images/doctor-profile.jpg"
          bio={[
            "dr. Radia Anindya memulai karier di dunia medis dengan latar belakang kedokteran umum, lalu menekuni bidang perawatan kulit estetika non-bedah. Pengalaman pribadinya berjuang dengan jerawat hormonal semasa kuliah membuatnya percaya bahwa perawatan kulit sebaiknya tenang, terukur, dan personal — bukan sekadar rangkaian treatment yang dijual.",
            "Klinik ini dibangun di atas filosofi yang sama: setiap klien diawali dengan konsultasi, direkam progress-nya, dan diberi rekomendasi yang masuk akal secara medis. Pendekatan yang dijelaskan dalam bahasa awam, tanpa jargon yang menakutkan.",
          ]}
          credentials={[
            "Dokter Umum (fiktif)",
            "Pelatihan Dermatologi Estetika (fiktif)",
            "Anggota komunitas skincare klinis (fiktif)",
          ]}
        />
      </div>

      <section className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="rounded-soft border border-line bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-ink">
            Filosofi klinik
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Kami percaya perawatan kulit yang baik dimulai dari pemahaman, bukan
            janji. Setiap treatment yang kami berikan didasarkan pada kondisi
            kulit aktual, bukan asumsi. Hasil terbaik biasanya datang dari
            konsistensi, bukan satu tindakan ajaib.
          </p>
        </div>
        <div className="overflow-hidden rounded-soft border border-line bg-teal-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/clinic-interior.jpg"
            alt="Interior klinik Radia Aesthetic"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="mt-12 rounded-soft border border-line bg-white p-8 text-center">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Ingin kenalan lebih dulu?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Konsultasi awal bersama dokter tersedia dengan estimasi biaya terjangkau.
        </p>
        <div className="mt-5 flex justify-center">
          <WhatsAppButton
            waNumber={config.wa_number}
            message="Halo, saya tertarik konsultasi di Klinik Radia Aesthetic."
            label="Konsultasi Sekarang"
            size="lg"
          />
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
