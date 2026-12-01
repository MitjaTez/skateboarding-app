interface SpotCardProps {
  src: string;
  name: string;
  type: string;
  id?: string;
}

export default function SpotCard({ src, name, type }: SpotCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25">
      <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
        <img
          src={src}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(0,0,0,0.65), transparent)",
          }}
          aria-hidden
        />
        {type && (
          <span className="absolute left-3 top-3 rounded-md border border-[#e8ff47]/25 bg-black/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#e8ff47] backdrop-blur">
            {type}
          </span>
        )}
      </div>
      <h3 className="truncate px-4 py-3 text-base font-semibold text-white">
        {name}
      </h3>
    </article>
  );
}
