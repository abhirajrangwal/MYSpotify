import { useLibrary } from '../../context/LibraryContext';
import { usePlayer } from '../../context/PlayerContext';
import { formatTime } from '../../utils/formatTime';
import {
  HeartIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PrevIcon,
  RepeatIcon,
  ShuffleIcon,
  VolumeIcon,
} from '../common/Icons';

export function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    shuffle,
    repeat,
    error,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const volumePct = (isMuted ? 0 : volume) * 100;
  const liked = currentTrack ? isFavorite(currentTrack.id) : false;

  return (
    <footer className="border-t border-white/10 bg-surface-elevated/95 px-3 py-2.5 backdrop-blur-md md:px-5">
      {/* Mobile thin progress indicator */}
      <div className="mb-2 h-1 w-full overflow-hidden rounded-full bg-white/10 md:hidden">
        <div className="h-full bg-accent transition-all" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Left: Current track info */}
        <div className="flex min-w-0 items-center gap-3">
          {currentTrack ? (
            <>
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="h-11 w-11 shrink-0 rounded-md object-cover bg-surface-card shadow"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{currentTrack.title}</p>
                <p className="truncate text-xs text-slate-400">
                  {error ? <span className="text-rose-400">{error}</span> : currentTrack.artist}
                </p>
              </div>
              <button
                type="button"
                aria-label={liked ? 'Remove from favourites' : 'Add to favourites'}
                onClick={() => toggleFavorite(currentTrack.id)}
                className={`ml-1 rounded p-1.5 transition ${
                  liked ? 'text-accent' : 'text-slate-400 hover:text-white'
                }`}
              >
                <HeartIcon filled={liked} className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <div className="h-11 w-11 rounded-md bg-surface-card" />
              <span>Select a track to play</span>
            </div>
          )}
        </div>

        {/* Center: Playback controls + Seek */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2 md:gap-4">
            <button
              type="button"
              aria-label="Toggle shuffle"
              onClick={toggleShuffle}
              className={`hidden md:inline-flex rounded p-1.5 transition ${
                shuffle ? 'text-accent' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShuffleIcon />
            </button>

            <button
              type="button"
              aria-label="Previous track"
              disabled={!currentTrack}
              onClick={prevTrack}
              className="rounded p-1.5 text-slate-300 transition hover:text-white disabled:opacity-40"
            >
              <PrevIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label={isPlaying ? 'Pause' : 'Play'}
              disabled={!currentTrack}
              onClick={togglePlay}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-950 transition hover:scale-105 disabled:opacity-40"
            >
              {isPlaying ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4 ml-0.5" />}
            </button>

            <button
              type="button"
              aria-label="Next track"
              disabled={!currentTrack}
              onClick={nextTrack}
              className="rounded p-1.5 text-slate-300 transition hover:text-white disabled:opacity-40"
            >
              <NextIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label={`Repeat mode: ${repeat}`}
              onClick={cycleRepeat}
              className={`relative hidden md:inline-flex rounded p-1.5 transition ${
                repeat !== 'off' ? 'text-accent' : 'text-slate-400 hover:text-white'
              }`}
            >
              <RepeatIcon />
              {repeat === 'one' && (
                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-slate-950">
                  1
                </span>
              )}
            </button>
          </div>

          {/* Desktop seek bar */}
          <div className="hidden md:flex w-full max-w-md items-center gap-2 text-[11px] tabular-nums text-slate-400">
            <span className="w-9 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              aria-label="Seek audio position"
              min={0}
              max={duration || 0}
              step={0.1}
              disabled={!currentTrack}
              value={Math.min(currentTime, duration || 0)}
              onChange={(e) => seek(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #14b8a6 ${progressPct}%, rgba(255,255,255,0.15) ${progressPct}%)`,
              }}
              className="player-range h-1 flex-1 rounded-full disabled:opacity-40"
            />
            <span className="w-9">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right: Volume controls */}
        <div className="hidden md:flex items-center justify-end gap-2">
          <button
            type="button"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            onClick={toggleMute}
            className="rounded p-1.5 text-slate-300 transition hover:text-white"
          >
            <VolumeIcon muted={isMuted || volume === 0} className="w-5 h-5" />
          </button>
          <input
            type="range"
            aria-label="Volume"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #f8fafc ${volumePct}%, rgba(255,255,255,0.15) ${volumePct}%)`,
            }}
            className="player-range h-1 w-24 rounded-full"
          />
        </div>
      </div>
    </footer>
  );
}
