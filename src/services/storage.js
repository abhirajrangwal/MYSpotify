const KEYS = {
  playlists: 'myspotify:playlists',
  favorites: 'myspotify:favorites',
  recentlyPlayed: 'myspotify:recentlyPlayed',
  playerPrefs: 'myspotify:playerPrefs',
};

export const DEFAULT_PLAYER_PREFS = {
  volume: 0.8,
  isMuted: false,
  repeat: 'off',
  shuffle: false,
};

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or private-browsing storage errors gracefully
  }
}

export const storage = {
  getPlaylists: () => readJson(KEYS.playlists, []),
  savePlaylists: (playlists) => writeJson(KEYS.playlists, playlists),

  getFavorites: () => readJson(KEYS.favorites, []),
  saveFavorites: (favorites) => writeJson(KEYS.favorites, favorites),

  getRecentlyPlayed: () => readJson(KEYS.recentlyPlayed, []),
  saveRecentlyPlayed: (entries) => writeJson(KEYS.recentlyPlayed, entries),

  getPlayerPrefs: () => ({
    ...DEFAULT_PLAYER_PREFS,
    ...readJson(KEYS.playerPrefs, DEFAULT_PLAYER_PREFS),
  }),
  savePlayerPrefs: (prefs) => writeJson(KEYS.playerPrefs, prefs),
};
