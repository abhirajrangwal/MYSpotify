import { MediaCard } from '../components/common/MediaCard';
import { TrackRow } from '../components/common/TrackRow';
import { HeartIcon, MusicNoteIcon } from '../components/common/Icons';
import { useLibrary } from '../context/LibraryContext';
import { usePlayer } from '../context/PlayerContext';
import { getAllTracks, getTrackById } from '../services/catalogService';

export function HomeView({ onNavigate, onAddToPlaylist }) {
  const allTracks = getAllTracks();
  const { recentlyPlayed, favorites, playlists } = useLibrary();
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();

  const recentTracks = recentlyPlayed
    .map((entry) => getTrackById(entry.trackId))
    .filter(Boolean)
    .slice(0, 6);

  const handleCardPlay = (track, queue) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      playTrack(track, queue);
    }
  };

  return (
    <div className="space-y-8">
      {/* Greeting & Quick Access */}
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-white">Good Listening</h1>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'favorites' })}
            className="flex items-center gap-3.5 overflow-hidden rounded-xl bg-surface-card p-3 text-left border border-white/5 transition hover:bg-surface-hover"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 text-slate-950">
              <HeartIcon filled className="w-6 h-6" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">Favourite Songs</p>
              <p className="text-xs text-slate-400">{favorites.length} liked tracks</p>
            </div>
          </button>

          {playlists.slice(0, 2).map((pl) => (
            <button
              key={pl.id}
              type="button"
              onClick={() => onNavigate({ name: 'playlist', playlistId: pl.id })}
              className="flex items-center gap-3.5 overflow-hidden rounded-xl bg-surface-card p-3 text-left border border-white/5 transition hover:bg-surface-hover"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-surface-elevated text-accent">
                <MusicNoteIcon className="w-6 h-6" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{pl.name}</p>
                <p className="text-xs text-slate-400">{pl.trackIds.length} tracks</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Recently Played */}
      {recentTracks.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-white">Recently Played</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {recentTracks.map((track) => (
              <MediaCard
                key={track.id}
                title={track.title}
                subtitle={track.artist}
                coverUrl={track.coverUrl}
                isActive={currentTrack?.id === track.id}
                isPlaying={isPlaying}
                onClick={() => handleCardPlay(track, recentTracks)}
                onPlay={() => handleCardPlay(track, recentTracks)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Browse Catalog */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Browse Tracks</h2>
          <span className="text-xs text-slate-400">{allTracks.length} songs</span>
        </div>
        <div className="mt-3 space-y-1">
          {allTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              contextQueue={allTracks}
              onAddToPlaylist={onAddToPlaylist}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
