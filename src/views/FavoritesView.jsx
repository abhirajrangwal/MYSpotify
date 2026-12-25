import { HeartIcon, PlayIcon } from '../components/common/Icons';
import { TrackRow } from '../components/common/TrackRow';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { getTracksByIds } from '../services/catalogService';

export function FavoritesView({ onAddToPlaylist }) {
  const { favorites } = useLibrary();
  const { playTrack } = usePlayer();
  const likedTracks = getTracksByIds(favorites);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between rounded-2xl bg-gradient-to-r from-teal-500/20 to-surface-card p-6 border border-white/5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-slate-950 shadow-lg">
            <HeartIcon filled className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Collection</p>
            <h1 className="text-2xl font-bold text-white md:text-3xl">Favourite Songs</h1>
            <p className="mt-0.5 text-xs text-slate-300">{likedTracks.length} tracks</p>
          </div>
        </div>

        {likedTracks.length > 0 && (
          <button
            type="button"
            onClick={() => playTrack(likedTracks[0], likedTracks)}
            className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-accent-hover"
          >
            <PlayIcon className="w-4 h-4" />
            <span>Play All</span>
          </button>
        )}
      </div>

      {likedTracks.length === 0 ? (
        <div className="rounded-xl border border-white/5 bg-surface-card p-8 text-center">
          <p className="text-sm font-semibold text-slate-200">No favourite songs yet</p>
          <p className="mt-1 text-xs text-slate-400">Click the heart icon on any track to save it here.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {likedTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              contextQueue={likedTracks}
              onAddToPlaylist={onAddToPlaylist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
