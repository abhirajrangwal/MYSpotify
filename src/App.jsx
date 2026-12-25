import { useState } from 'react';
import { PlaylistModal } from './components/common/PlaylistModal';
import { AppShell } from './components/layout/AppShell';
import { LibraryProvider } from './context/LibraryContext';
import { PlayerProvider } from './context/PlayerContext';
import { FavoritesView } from './views/FavoritesView';
import { HomeView } from './views/HomeView';
import { LibraryView } from './views/LibraryView';
import { PlaylistView } from './views/PlaylistView';
import { SearchView } from './views/SearchView';

export default function App() {
  const [activeView, setActiveView] = useState({ name: 'home' });
  const [searchQuery, setSearchQuery] = useState('');
  const [modalState, setModalState] = useState(null);

  const openCreatePlaylist = () => setModalState({ mode: 'create' });
  const openAddToPlaylist = (track) => setModalState({ mode: 'add-track', track });
  const openRenamePlaylist = (playlist) => setModalState({ mode: 'rename', playlist });

  const renderView = () => {
    switch (activeView.name) {
      case 'search':
        return (
          <SearchView
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onAddToPlaylist={openAddToPlaylist}
          />
        );
      case 'library':
        return (
          <LibraryView
            onNavigate={setActiveView}
            onOpenCreatePlaylist={openCreatePlaylist}
          />
        );
      case 'favorites':
        return <FavoritesView onAddToPlaylist={openAddToPlaylist} />;
      case 'playlist':
        return (
          <PlaylistView
            playlistId={activeView.playlistId}
            onNavigate={setActiveView}
            onRenamePlaylist={openRenamePlaylist}
          />
        );
      case 'home':
      default:
        return (
          <HomeView
            onNavigate={setActiveView}
            onAddToPlaylist={openAddToPlaylist}
          />
        );
    }
  };

  return (
    <LibraryProvider>
      <PlayerProvider>
        <AppShell
          activeView={activeView}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNavigate={setActiveView}
          onOpenCreatePlaylist={openCreatePlaylist}
        >
          {renderView()}
        </AppShell>

        <PlaylistModal
          modalState={modalState}
          onClose={() => setModalState(null)}
          onCreated={(playlist) => setActiveView({ name: 'playlist', playlistId: playlist.id })}
        />
      </PlayerProvider>
    </LibraryProvider>
  );
}
