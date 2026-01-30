type Track = {
    title: string;
    artist: string;
    length: string;
    img: string;
  };
  
  function TrackCard({ track, index }: { track: Track; index: number }) {
    return (
      <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 shadow-sm">
        <div className="relative aspect-square overflow-hidden bg-slate-200">
          <img
            src={track.img}
            alt={track.title}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-[11px] font-semibold text-white">
            {index + 1}
          </span>
        </div>
  
        <div className="flex flex-1 flex-col px-3 py-3">
          <h3 className="line-clamp-2 text-xs font-semibold text-slate-900">
            {track.title}
          </h3>
          <p className="mt-1 text-[11px] text-slate-500">{track.artist}</p>
          <p className="mt-auto pt-2 text-[11px] font-medium text-slate-700">
            {track.length}
          </p>
        </div>
      </article>
    );
  }
  
  type Props = {
    title: string;
    subtitle: string;
    emoji: string;
    moodLabel: string;
    tracks: Track[];
  };
  
  export default function PlaylistSection({
    title,
    subtitle,
    emoji,
    moodLabel,
    tracks,
  }: Props) {
    return (
      <section className="mt-2 space-y-5 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
              {title}
            </h2>
            <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
          </div>
  
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
            <span className="text-base">{emoji}</span>
            <span>{moodLabel}</span>
          </div>
        </div>
  
        <div className="grid gap-4 md:grid-cols-5">
          {tracks.map((track, idx) => (
            <TrackCard key={track.title} track={track} index={idx} />
          ))}
        </div>
  
        <div className="flex flex-wrap gap-2 text-xs">
          <a
            href="#"
            className="inline-flex items-center rounded-full bg-emerald-500 px-4 py-2 font-medium text-white shadow-sm hover:bg-emerald-600"
          >
            Spotify에서 듣기
          </a>
          <a
            href="#"
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 font-medium text-slate-800 shadow-sm hover:bg-slate-50"
          >
            YouTube에서 듣기
          </a>
        </div>
      </section>
    );
  }
  