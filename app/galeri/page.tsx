import { getSiteConfig } from "@/lib/data";
import { beforeAfter } from "@/lib/clinic";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import Watermark from "@/components/Watermark";

export default function GaleriPage() {
  const config = getSiteConfig();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <header className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Galeri Before & After
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Kumpulan ilustrasi hasil treatment berdasarkan concern kulit. Gunakan
          sebagai gambaran, bukan jaminan hasil.
        </p>
      </header>

      <div className="mt-10">
        <BeforeAfterGallery entries={beforeAfter} />
      </div>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
