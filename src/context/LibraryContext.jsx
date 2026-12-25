import { createContext, useCallback, useContext, useState } from 'react';
import { storage } from '../services/storage';

const MAX_RECENT_ITEMS = 30;
const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [playlists, setPlaylists] = useState(() => storage.getPlaylists());
  const [favorites, setFavorites] = useState(() => storage.getFavorites());
  const [recentlyPlayed, setRecentlyPlayed] = useState(() => storage.getRecentlyPlayed());

  const createPlaylist = useCallback((name, description = '') => {
    const trimmed = name.trim();
    const newPlaylist = {
      id: `pl-${Date.now()}`,
      name: trimmed || 'Untitled Playlist',
      description: description.trim(),
      trackIds: [],
      createdAt: Date.now(),
    };
    setPlaylists((prev) => {
      const next = [newPlaylist, ...prev];
      storage.savePlaylists(next);
      return next;
    });
    return newPlaylist;
  }, []);

  const renamePlaylist = useCallback((playlistId, newName) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setPlaylists((prev) => {
      const next = prev.map((pl) => (pl.id === playlistId ? { ...pl, name: trimmed } : pl));
      storage.savePlaylists(next);
      return next;
    });
  }, []);

  const deletePlaylist = useCallback((playlistId) => {
    setPlaylists((prev) => {
      const next = prev.filter((pl) => pl.id !== playlistId);
      storage.savePlaylists(next);
      return next;
    });
  }, []);

  const addTrackToPlaylist = useCallback((playlistId, trackId) => {
    setPlaylists((prev) => {
      const next = prev.map((pl) => {
        if (pl.id !== playlistId || pl.trackIds.includes(trackId)) return pl;
        return { ...pl, trackIds: [...pl.trackIds, trackId] };
      });
      storage.savePlaylists(next);
      return next;
    });
  }, []);

  const removeTrackFromPlaylist = useCallback((playlistId, trackId) => {
    setPlaylists((prev) => {
      const next = prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        return { ...pl, trackIds: pl.trackIds.filter((id) => id !== trackId) };
      });
      storage.savePlaylists(next);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((trackId) => {
    setFavorites((prev) => {
      const exists = prev.includes(trackId);
      const next = exists ? prev.filter((id) => id !== trackId) : [trackId, ...prev];
      storage.saveFavorites(next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (trackId) => favorites.includes(trackId),
    [favorites],
  );

  const recordRecentPlay = useCallback((trackId) => {
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter((entry) => entry.trackId !== trackId);
      const next = [{ trackId, playedAt: Date.now() }, ...filtered].slice(0, MAX_RECENT_ITEMS);
      storage.saveRecentlyPlayed(next);
      return next;
    });
  }, []);

  return (
    <LibraryContext.Provider
      value={{
        playlists,
        favorites,
        recentlyPlayed,
        createPlaylist,
        renamePlaylist,
        deletePlaylist,
        addTrackToPlaylist,
        removeTrackFromPlaylist,
        toggleFavorite,
        isFavorite,
        recordRecentPlay,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
  return ctx;
}
