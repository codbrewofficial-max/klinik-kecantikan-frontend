import type { BeforeAfterEntry } from "@/lib/types";

interface BeforeAfterGalleryProps {
  entries: BeforeAfterEntry[];
}

export default function BeforeAfterGallery({ entries }: BeforeAfterGalleryProps) {
  return (
    <div className="space-y-10">
      <p className="rounded-soft border border-clay-soft bg-clay-soft/60 p-4 text-sm leading-relaxed text-ink">
        <strong>Disclaimer:</strong> Hasil dapat bervariasi tergantung kondisi
        kulit individu. Foto pada halaman ini merupakan ilustrasi hasil treatment
        dan bukan menjamin hasil yang sama untuk setiap orang.
      </p>

      {entries.map((entry) => (
        <div key={entry.slug} className="rounded-soft border border-line bg-white p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-lg font-semibold text-ink">
              {entry.concern}
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <figure className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={entry.before}
                alt={`${entry.concern} - sebelum`}
                className="img-soft h-56 w-full"
              />
              <figcaption className="absolute left-2 top-2 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-medium text-white">
                Sebelum
              </figcaption>
            </figure>
            <figure className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={entry.after}
                alt={`${entry.concern} - sesudah`}
                className="img-soft h-56 w-full"
              />
              <figcaption className="absolute left-2 top-2 rounded-full bg-teal px-2.5 py-1 text-xs font-medium text-white">
                Sesudah
              </figcaption>
            </figure>
          </div>

          <p className="mt-3 text-sm italic leading-relaxed text-muted">
            {entry.note}
          </p>
          <p className="mt-2 text-xs text-muted/80">
            * Ilustrasi hasil treatment. Hasil nyata bervariasi tiap individu.
          </p>
        </div>
      ))}
    </div>
  );
}
