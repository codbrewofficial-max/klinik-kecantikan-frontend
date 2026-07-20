type WatermarkVariant = "inline" | "footer" | "image";

interface WatermarkProps {
  variant?: WatermarkVariant;
  isPaid: boolean;
}

const BRAND = "Lentera Pasar";
const COMMUNITY = "LabKerKomIT Community";

export default function Watermark({ variant = "inline", isPaid }: WatermarkProps) {
  if (isPaid) {
    if (variant === "footer") {
      return (
        <span className="text-xs text-muted">
          Powered by {BRAND} · {COMMUNITY}
        </span>
      );
    }
    return null;
  }

  if (variant === "image") {
    return (
      <span className="pointer-events-none absolute bottom-1 right-1 rounded bg-ink/55 px-1.5 py-0.5 text-[10px] leading-tight text-white">
        {BRAND}
        <br />
        {COMMUNITY}
      </span>
    );
  }

  if (variant === "footer") {
    return (
      <span className="text-xs text-muted/70">
        Dibuat dengan {BRAND} · {COMMUNITY}
      </span>
    );
  }

  return (
    <div className="my-6 rounded-soft border border-dashed border-line bg-teal-soft/50 p-3 text-center text-xs text-muted">
      Situs ini dibuat menggunakan <strong>{BRAND}</strong> — {COMMUNITY}
    </div>
  );
}
