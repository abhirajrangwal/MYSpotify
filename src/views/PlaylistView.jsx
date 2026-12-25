import { EditIcon, MusicNoteIcon, PlayIcon, TrashIcon } from '../components/common/Icons';
import { TrackRow } from '../components/common/TrackRow';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { getTracksByIds } from '../services/catalogService';

export function PlaylistView({ playlistId, onNavigate, onRenamePlaylist }) {
  const { playlists, deletePlaylist, removeTrackFromPlaylist } = useLibrary();
  const { playTrack } = usePlayer();

  const playlist = playlists.find((pl) => pl.id === playlistId);

  if (!playlist) {
    return (
      <div className="rounded-xl border border-white/5 bg-surface-card p-8 text-center">
        <p className="text-sm font-semibold text-slate-200">Playlist not found</p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'library' })}
          className="mt-3 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-slate-950"
        >
          Back to Library
        </button>
      </div>
    );
  }

  const tracks = getTracksByIds(playlist.trackIds);

  const handleDelete = () => {
    deletePlaylist(playlist.id);
    onNavigate({ name: 'library' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between rounded-2xl bg-surface-card p-6 border border-white/5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-elevated text-accent shadow-lg">
            {tracks[0]?.coverUrl ? (
              <img src={tracks[0].coverUrl} alt={playlist.name} className="h-full w-full object-cover" />
            ) : (
              <MusicNoteIcon className="w-8 h-8" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Playlist</p>
            <h1 className="truncate text-2xl font-bold text-white md:text-3xl">{playlist.name}</h1>
            {playlist.description && <p className="mt-0.5 text-xs text-slate-400">{playlist.description}</p>}
            <p className="mt-1 text-xs text-slate-400">{tracks.length} tracks</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tracks.length > 0 && (
            <button
              type="button"
              onClick={() => playTrack(tracks[0], tracks)}
              className="flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-accent-hover"
            >
              <PlayIcon className="w-4 h-4" />
              <span>Play All</span>
            </button>
          )}
          <button
            type="button"
            aria-label="Rename playlist"
            onClick={() => onRenamePlaylist(playlist)}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-surface-elevated px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-surface-hover"
          >
            <EditIcon className="w-3.5 h-3.5" />
            <span>Rename</span>
          </button>
          <button
            type="button"
            aria-label="Delete playlist"
            onClick={handleDelete}
            className="flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
          >
            <TrashIcon className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {tracks.length === 0 ? (
        <div className="rounded-xl border border-white/5 bg-surface-card p-8 text-center">
          <p className="text-sm font-semibold text-slate-200">This playlist is empty</p>
          <p className="mt-1 text-xs text-slate-400">
            Click the <span className="font-semibold text-slate-200">+</span> icon on any song to add it here.
          </p>
        </div>
      ) : (
        <div className="space-y-1">
          {tracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              contextQueue={tracks}
              onRemoveFromPlaylist={(trackId) => removeTrackFromPlaylist(playlist.id, trackId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
