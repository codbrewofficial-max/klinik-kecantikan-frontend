import { formatPriceFrom } from "@/lib/utils";
import type { Treatment } from "@/lib/types";

interface TreatmentListProps {
  treatments: Treatment[];
}

export default function TreatmentList({ treatments }: TreatmentListProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {treatments.map((t) => (
        <article
          key={t.slug}
          className="flex flex-col rounded-soft border border-line bg-white p-5 transition hover:border-teal-light hover:shadow-sm"
        >
          <span className="text-xs font-medium uppercase tracking-wide text-teal">
            {t.category}
          </span>
          <h3 className="mt-1 font-serif text-lg font-semibold text-ink">
            {t.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
            {t.summary}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
            <span className="font-medium text-ink">
              {formatPriceFrom(t.price_from)}
            </span>
            <span className="text-muted">~ {t.duration}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
