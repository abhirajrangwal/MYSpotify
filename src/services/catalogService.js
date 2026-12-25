import tracksData from '../data/tracks.json';

const AUDIO_BASE_URL = (import.meta.env?.VITE_AUDIO_BASE_URL || '').replace(/\/+$/, '');

function resolveAssetUrl(url, baseUrl) {
  if (!url || !baseUrl || /^https?:\/\//i.test(url)) return url;
  return `${baseUrl}/${url.replace(/^\/+/, '')}`;
}

const normalizedTracks = tracksData.map((track) => ({
  ...track,
  audioUrl: resolveAssetUrl(track.audioUrl, AUDIO_BASE_URL),
}));

const trackMap = new Map(normalizedTracks.map((track) => [track.id, track]));

export function getAllTracks() {
  return normalizedTracks;
}

export function getTrackById(id) {
  return trackMap.get(id) ?? null;
}

export function getTracksByIds(ids) {
  return ids.map((id) => trackMap.get(id)).filter(Boolean);
}

export function searchTracks(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return normalizedTracks;

  return normalizedTracks.filter((track) =>
    [track.title, track.artist, track.album, track.genre].some((field) =>
      field.toLowerCase().includes(normalized),
    ),
  );
}

export function getGenres() {
  return Array.from(new Set(normalizedTracks.map((track) => track.genre)));
}
