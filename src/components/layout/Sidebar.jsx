import { useLibrary } from '../../context/LibraryContext';
import { HeartIcon, HomeIcon, LibraryIcon, MusicNoteIcon, PlusIcon, SearchIcon } from '../common/Icons';

export function Sidebar({ activeView, onNavigate, onOpenCreatePlaylist }) {
  const { playlists, favorites } = useLibrary();

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'search', label: 'Search', icon: SearchIcon },
    { id: 'library', label: 'Your Library', icon: LibraryIcon },
  ];

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col gap-2 bg-surface-base p-2">
      {/* Primary Navigation */}
      <div className="rounded-xl bg-surface-elevated p-4 border border-white/5">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'home' })}
          className="mb-5 flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-slate-950">
            <MusicNoteIcon className="w-5 h-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">MySpotify</span>
        </button>

        <nav className="space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activeView.name === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate({ name: id })}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-surface-hover text-white'
                    : 'text-slate-400 hover:bg-surface-card hover:text-slate-100'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-accent' : ''}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Playlists & Favourites */}
      <div className="flex min-h-0 flex-1 flex-col rounded-xl bg-surface-elevated p-3 border border-white/5">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Playlists</span>
          <button
            type="button"
            aria-label="Create playlist"
            onClick={onOpenCreatePlaylist}
            className="rounded-full p-1.5 text-slate-400 transition hover:bg-surface-hover hover:text-white"
          >
            <PlusIcon className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'favorites' })}
          className={`mb-2 flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition ${
            activeView.name === 'favorites'
              ? 'bg-surface-hover text-white'
              : 'text-slate-300 hover:bg-surface-card'
          }`}
        >
          <span className="flex items-center gap-2.5 truncate">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-gradient-to-br from-teal-500 to-cyan-600 text-slate-950">
              <HeartIcon filled className="w-3.5 h-3.5" />
            </span>
            <span className="truncate font-medium">Favourite Songs</span>
          </span>
          <span className="text-xs text-slate-400">{favorites.length}</span>
        </button>

        <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto pr-1">
          {playlists.length === 0 ? (
            <p className="px-2 py-4 text-xs text-slate-500">
              Create your first playlist to organize tracks.
            </p>
          ) : (
            playlists.map((pl) => {
              const active = activeView.name === 'playlist' && activeView.playlistId === pl.id;
              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => onNavigate({ name: 'playlist', playlistId: pl.id })}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition ${
                    active
                      ? 'bg-surface-hover text-accent font-medium'
                      : 'text-slate-300 hover:bg-surface-card hover:text-white'
                  }`}
                >
                  <span className="truncate">{pl.name}</span>
                  <span className="ml-2 shrink-0 text-xs text-slate-500">{pl.trackIds.length}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
}
