"use client";

import { useState } from "react";
import { buildWaLink } from "@/lib/utils";

interface ConsultationFormProps {
  waNumber: string;
  siteName?: string;
}

const CONCERNS = [
  "Jerawat & bekas jerawat",
  "Kulit kusam",
  "Tanda penuaan dini",
  "Kemerahan / sensitif",
  "Lainnya",
];

export default function ConsultationForm({
  waNumber,
  siteName = "Klinik Radia Aesthetic",
}: ConsultationFormProps) {
  const [name, setName] = useState("");
  const [wa, setWa] = useState("");
  const [concerns, setConcerns] = useState<string[]>([]);
  const [schedule, setSchedule] = useState("");

  const toggleConcern = (c: string) => {
    setConcerns((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const concernText =
      concerns.length > 0 ? concerns.join(", ") : "(belum dipilih)";
    const message =
      `Halo ${siteName}, saya ingin konsultasi perawatan kulit.\n\n` +
      `Nama: ${name}\n` +
      `WhatsApp: ${wa}\n` +
      `Concern kulit: ${concernText}\n` +
      `Preferensi jadwal: ${schedule || "(menyesuaikan)"}\n\n` +
      `Mohon info lebih lanjut mengenai treatment yang sesuai. Terima kasih.`;
    window.open(buildWaLink(waNumber, message), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-soft border border-line bg-white p-6">
      <div>
        <label htmlFor="cf-name" className="block text-sm font-medium text-ink">
          Nama
        </label>
        <input
          id="cf-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-md border border-line bg-canvas px-3 py-2.5 text-sm text-ink outline-none focus:border-teal focus:ring-1 focus:ring-teal"
          placeholder="Nama lengkap"
        />
      </div>

      <div>
        <label htmlFor="cf-wa" className="block text-sm font-medium text-ink">
          Nomor WhatsApp
        </label>
        <input
          id="cf-wa"
          type="tel"
          required
          value={wa}
          onChange={(e) => setWa(e.target.value)}
          className="mt-1 w-full rounded-md border border-line bg-canvas px-3 py-2.5 text-sm text-ink outline-none focus:border-teal focus:ring-1 focus:ring-teal"
          placeholder="08xxxxxxxxxx"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-ink">Concern kulit</span>
        <p className="mb-2 text-xs text-muted">Pilih satu atau lebih.</p>
        <div className="flex flex-wrap gap-2">
          {CONCERNS.map((c) => {
            const active = concerns.includes(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => toggleConcern(c)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-full border px-4 text-sm transition ${
                  active
                    ? "border-teal bg-teal text-white"
                    : "border-line bg-canvas text-muted hover:border-teal-light"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="cf-schedule" className="block text-sm font-medium text-ink">
          Preferensi jadwal
        </label>
        <input
          id="cf-schedule"
          type="text"
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
          className="mt-1 w-full rounded-md border border-line bg-canvas px-3 py-2.5 text-sm text-ink outline-none focus:border-teal focus:ring-1 focus:ring-teal"
          placeholder="Contoh: Sabtu pagi, atau 15 Juli sore"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-clay px-4 text-sm font-medium text-white transition hover:bg-clay-hover"
      >
        Kirim via WhatsApp
      </button>
      <p className="text-xs text-muted">
        Dengan mengirim, Anda akan diarahkan ke WhatsApp kami dengan pesan yang
        sudah terisi. Tim kami akan membalas untuk konfirmasi jadwal.
      </p>
    </form>
  );
}
