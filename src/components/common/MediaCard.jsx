import { PauseIcon, PlayIcon } from './Icons';

export function MediaCard({ title, subtitle, coverUrl, isActive = false, isPlaying = false, onClick, onPlay }) {
  return (
    <div
      onClick={onClick}
      className="group relative rounded-xl bg-surface-card p-3.5 transition hover:bg-surface-hover cursor-pointer border border-white/5"
    >
      <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-lg bg-surface-elevated shadow-md">
        {coverUrl ? (
          <img src={coverUrl} alt={title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-slate-400 text-2xl font-bold">
            ♪
          </div>
        )}
        {onPlay && (
          <button
            type="button"
            aria-label={`Play ${title}`}
            onClick={(e) => {
              e.stopPropagation();
              onPlay();
            }}
            className={`absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-slate-950 shadow-lg transition-all duration-200 hover:scale-105 hover:bg-accent-hover ${
              isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
            }`}
          >
            {isActive && isPlaying ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5 ml-0.5" />}
          </button>
        )}
      </div>
      <p className={`truncate text-sm font-semibold ${isActive ? 'text-accent' : 'text-slate-100'}`}>{title}</p>
      <p className="mt-0.5 truncate text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}
