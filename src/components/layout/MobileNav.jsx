import { HomeIcon, LibraryIcon, SearchIcon } from '../common/Icons';

export function MobileNav({ activeView, onNavigate }) {
  const items = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'search', label: 'Search', icon: SearchIcon },
    { id: 'library', label: 'Library', icon: LibraryIcon },
  ];

  return (
    <nav className="flex md:hidden items-center justify-around border-t border-white/10 bg-surface-base/95 py-2 backdrop-blur-md">
      {items.map(({ id, label, icon: Icon }) => {
        const active =
          activeView.name === id ||
          (id === 'library' && (activeView.name === 'favorites' || activeView.name === 'playlist'));
        return (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate({ name: id })}
            className={`flex flex-col items-center gap-0.5 px-4 py-1 text-[11px] font-medium transition ${
              active ? 'text-accent' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
