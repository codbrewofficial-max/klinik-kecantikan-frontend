interface DoctorProfileProps {
  name: string;
  title: string;
  photo: string;
  bio: string[];
  credentials: string[];
}

export default function DoctorProfile({
  name,
  title,
  photo,
  bio,
  credentials,
}: DoctorProfileProps) {
  return (
    <div className="grid gap-8 rounded-soft border border-line bg-white p-6 md:grid-cols-[280px_1fr] md:items-start">
      <figure className="overflow-hidden rounded-soft bg-teal-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={`${name}, ${title}`}
          className="h-80 w-full object-cover"
        />
      </figure>
      <div>
        <h3 className="font-serif text-2xl font-semibold text-ink">{name}</h3>
        <p className="mt-1 text-sm font-medium text-teal">{title}</p>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
          {bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {credentials.map((c, i) => (
            <li
              key={i}
              className="rounded-full border border-line bg-canvas px-3 py-1 text-xs text-muted"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
