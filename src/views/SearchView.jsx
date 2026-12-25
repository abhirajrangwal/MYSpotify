import { SearchIcon } from '../components/common/Icons';
import { TrackRow } from '../components/common/TrackRow';
import { getGenres, searchTracks } from '../services/catalogService';

export function SearchView({ query, onQueryChange, onAddToPlaylist }) {
  const results = searchTracks(query);
  const genres = getGenres();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Search</h1>
        {/* Mobile inline search input */}
        <div className="relative mt-3 md:hidden">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 w-4 h-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search songs, artists, albums..."
            className="w-full rounded-full border border-white/10 bg-surface-base py-2.5 pl-9 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Quick genre filter pills */}
      <div className="flex flex-wrap gap-2">
        {genres.map((genre) => {
          const active = query.trim().toLowerCase() === genre.toLowerCase();
          return (
            <button
              key={genre}
              type="button"
              onClick={() => onQueryChange(active ? '' : genre)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-accent text-slate-950'
                  : 'bg-surface-card text-slate-300 border border-white/5 hover:bg-surface-hover'
              }`}
            >
              {genre}
            </button>
          );
        })}
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="rounded-xl border border-white/5 bg-surface-card p-8 text-center">
          <p className="text-sm font-semibold text-slate-200">No matches found for &ldquo;{query}&rdquo;</p>
          <p className="mt-1 text-xs text-slate-400">Try searching by track title, artist, album, or genre.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {results.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              contextQueue={results}
              onAddToPlaylist={onAddToPlaylist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
