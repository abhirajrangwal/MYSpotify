import { useLibrary } from '../../context/LibraryContext';
import { usePlayer } from '../../context/PlayerContext';
import { formatTime } from '../../utils/formatTime';
import { HeartIcon, PauseIcon, PlayIcon, PlusIcon, TrashIcon } from './Icons';

export function TrackRow({
  track,
  index,
  contextQueue,
  onAddToPlaylist,
  onRemoveFromPlaylist,
}) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();

  const isActive = currentTrack?.id === track.id;
  const liked = isFavorite(track.id);

  const handlePlay = () => {
    if (isActive) {
      togglePlay();
    } else {
      playTrack(track, contextQueue);
    }
  };

  return (
    <div
      onClick={handlePlay}
      className={`group grid grid-cols-[auto_1fr_auto] md:grid-cols-[28px_minmax(0,2fr)_minmax(0,1.2fr)_auto] items-center gap-3 rounded-lg px-3 py-2 text-sm transition cursor-pointer ${
        isActive ? 'bg-accent-muted/60 text-accent' : 'hover:bg-surface-hover text-slate-200'
      }`}
    >
      {/* Index / Play toggle */}
      <div className="flex w-7 items-center justify-center text-xs text-slate-400">
        <span className={`${isActive ? 'hidden' : 'group-hover:hidden'}`}>
          {typeof index === 'number' ? index + 1 : '♪'}
        </span>
        <button
          type="button"
          aria-label={isActive && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
          onClick={(e) => {
            e.stopPropagation();
            handlePlay();
          }}
          className={`${isActive ? 'flex' : 'hidden group-hover:flex'} items-center justify-center text-slate-100`}
        >
          {isActive && isPlaying ? <PauseIcon className="w-4 h-4 text-accent" /> : <PlayIcon className="w-4 h-4" />}
        </button>
      </div>

      {/* Cover + Title + Artist */}
      <div className="flex min-w-0 items-center gap-3">
        <img src={track.coverUrl} alt={track.title} className="h-10 w-10 shrink-0 rounded object-cover bg-surface-elevated" />
        <div className="min-w-0">
          <p className={`truncate font-medium ${isActive ? 'text-accent' : 'text-slate-100'}`}>{track.title}</p>
          <p className="truncate text-xs text-slate-400">{track.artist}</p>
        </div>
      </div>

      {/* Album (hidden on small screens) */}
      <p className="hidden truncate text-xs text-slate-400 md:block">{track.album}</p>

      {/* Actions + Duration */}
      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          aria-label={liked ? `Remove ${track.title} from favourites` : `Add ${track.title} to favourites`}
          onClick={() => toggleFavorite(track.id)}
          className={`rounded p-1.5 transition ${
            liked ? 'text-accent' : 'text-slate-400 opacity-80 hover:text-slate-100 md:opacity-0 md:group-hover:opacity-100'
          }`}
        >
          <HeartIcon filled={liked} className="w-4 h-4" />
        </button>

        {onAddToPlaylist && (
          <button
            type="button"
            aria-label={`Add ${track.title} to playlist`}
            onClick={() => onAddToPlaylist(track)}
            className="rounded p-1.5 text-slate-400 opacity-80 transition hover:bg-white/10 hover:text-slate-100 md:opacity-0 md:group-hover:opacity-100"
          >
            <PlusIcon className="w-4 h-4" />
          </button>
        )}

        {onRemoveFromPlaylist && (
          <button
            type="button"
            aria-label={`Remove ${track.title} from playlist`}
            onClick={() => onRemoveFromPlaylist(track.id)}
            className="rounded p-1.5 text-slate-400 opacity-80 transition hover:bg-rose-500/20 hover:text-rose-300 md:opacity-0 md:group-hover:opacity-100"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        )}

        <span className="w-10 text-right text-xs tabular-nums text-slate-400">{formatTime(track.duration)}</span>
      </div>
    </div>
  );
}
