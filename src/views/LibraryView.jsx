import { HeartIcon, PlusIcon } from '../components/common/Icons';
import { MediaCard } from '../components/common/MediaCard';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { getTracksByIds } from '../services/catalogService';

export function LibraryView({ onNavigate, onOpenCreatePlaylist }) {
  const { playlists, favorites } = useLibrary();
  const { playTrack } = usePlayer();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-white">Your Library</h1>
        <button
          type="button"
          onClick={onOpenCreatePlaylist}
          className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-accent-hover"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Create Playlist</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {/* Favourite Songs summary card */}
        <button
          type="button"
          onClick={() => onNavigate({ name: 'favorites' })}
          className="col-span-2 flex flex-col justify-between rounded-xl bg-gradient-to-br from-teal-500/25 via-surface-card to-surface-card p-5 text-left border border-teal-500/20 transition hover:border-teal-400/40"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-slate-950">
            <HeartIcon filled className="w-5 h-5" />
          </span>
          <div className="mt-6">
            <p className="text-lg font-bold text-white">Favourite Songs</p>
            <p className="text-xs text-slate-300">{favorites.length} liked tracks</p>
          </div>
        </button>

        {playlists.map((pl) => {
          const plTracks = getTracksByIds(pl.trackIds);
          return (
            <MediaCard
              key={pl.id}
              title={pl.name}
              subtitle={`${pl.trackIds.length} tracks`}
              coverUrl={plTracks[0]?.coverUrl}
              onClick={() => onNavigate({ name: 'playlist', playlistId: pl.id })}
              onPlay={plTracks.length > 0 ? () => playTrack(plTracks[0], plTracks) : undefined}
            />
          );
        })}
      </div>
    </div>
  );
}
