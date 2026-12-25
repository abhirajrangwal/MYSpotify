import { MusicNoteIcon, PlusIcon, SearchIcon } from '../common/Icons';

export function TopBar({ activeView, searchQuery, onSearchChange, onNavigate, onOpenCreatePlaylist }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/5 bg-surface-elevated/90 px-4 py-3 backdrop-blur-md md:px-6">
      {/* Mobile brand */}
      <button
        type="button"
        onClick={() => onNavigate({ name: 'home' })}
        className="flex items-center gap-2 md:hidden"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-slate-950">
          <MusicNoteIcon className="w-4 h-4" />
        </span>
        <span className="text-base font-bold text-white">MySpotify</span>
      </button>

      {/* Search bar (always accessible on desktop, shown on Search view on mobile) */}
      <div className={`${activeView.name === 'search' ? 'flex' : 'hidden md:flex'} flex-1 max-w-md items-center`}>
        <div className="relative w-full">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 w-4 h-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onFocus={() => {
              if (activeView.name !== 'search') onNavigate({ name: 'search' });
            }}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (activeView.name !== 'search') onNavigate({ name: 'search' });
            }}
            placeholder="Search songs, artists, albums, or genres..."
            className="w-full rounded-full border border-white/10 bg-surface-base py-2 pl-9 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Quick Create Playlist action */}
      <button
        type="button"
        onClick={onOpenCreatePlaylist}
        className="flex items-center gap-1.5 rounded-full bg-surface-card px-3.5 py-1.5 text-xs font-semibold text-slate-200 border border-white/10 transition hover:bg-surface-hover hover:text-white"
      >
        <PlusIcon className="w-3.5 h-3.5 text-accent" />
        <span>New Playlist</span>
      </button>
    </header>
  );
}
