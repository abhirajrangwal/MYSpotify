import { MobileNav } from './MobileNav';
import { PlayerBar } from './PlayerBar';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppShell({
  activeView,
  searchQuery,
  onSearchChange,
  onNavigate,
  onOpenCreatePlaylist,
  children,
}) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-surface-base text-slate-100">
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar
          activeView={activeView}
          onNavigate={onNavigate}
          onOpenCreatePlaylist={onOpenCreatePlaylist}
        />

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden md:p-2 md:pl-0">
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-surface-elevated md:rounded-xl md:border md:border-white/5">
            <TopBar
              activeView={activeView}
              searchQuery={searchQuery}
              onSearchChange={onSearchChange}
              onNavigate={onNavigate}
              onOpenCreatePlaylist={onOpenCreatePlaylist}
            />
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 md:px-6">
              {children}
            </div>
          </div>
        </main>
      </div>

      <PlayerBar />
      <MobileNav activeView={activeView} onNavigate={onNavigate} />
    </div>
  );
}
