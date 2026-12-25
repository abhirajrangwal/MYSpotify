import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { storage } from '../services/storage';
import { useLibrary } from './LibraryContext';

const PlayerContext = createContext(null);
const REPEAT_MODES = ['off', 'all', 'one'];

export function PlayerProvider({ children }) {
  const { recordRecentPlay } = useLibrary();
  const audioRef = useRef(null);
  if (!audioRef.current) {
    audioRef.current = new Audio();
  }

  const initialPrefs = useRef(storage.getPlayerPrefs()).current;

  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(initialPrefs.volume);
  const [isMuted, setIsMuted] = useState(initialPrefs.isMuted);
  const [shuffle, setShuffle] = useState(initialPrefs.shuffle);
  const [repeat, setRepeat] = useState(initialPrefs.repeat);
  const [error, setError] = useState(null);

  const currentTrack = currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null;

  // Keep latest state accessible inside audio event callbacks
  const stateRef = useRef({ queue, currentIndex, shuffle, repeat });
  stateRef.current = { queue, currentIndex, shuffle, repeat };

  const persistPrefs = useCallback((patch) => {
    const current = storage.getPlayerPrefs();
    storage.savePlayerPrefs({ ...current, ...patch });
  }, []);

  const loadAndPlayIndex = useCallback(
    (targetQueue, index) => {
      const track = targetQueue[index];
      if (!track) return;
      const audio = audioRef.current;
      setError(null);
      setCurrentIndex(index);
      setCurrentTime(0);
      setDuration(track.duration || 0);
      audio.src = track.audioUrl;
      audio.load();
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          recordRecentPlay(track.id);
        })
        .catch(() => {
          setIsPlaying(false);
          setError('Unable to start audio playback.');
        });
    },
    [recordRecentPlay],
  );

  const playTrack = useCallback(
    (track, trackList) => {
      if (!track) return;
      const nextQueue = trackList && trackList.length > 0 ? trackList : [track];
      const idx = nextQueue.findIndex((t) => t.id === track.id);
      setQueue(nextQueue);
      loadAndPlayIndex(nextQueue, idx >= 0 ? idx : 0);
    },
    [loadAndPlayIndex],
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!currentTrack) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setError('Playback blocked by browser.'));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentTrack]);

  const nextTrack = useCallback(() => {
    const { queue: q, currentIndex: idx, shuffle: isShuffle, repeat: rep } = stateRef.current;
    if (q.length === 0) return;

    if (isShuffle && q.length > 1) {
      let randIdx = Math.floor(Math.random() * q.length);
      if (randIdx === idx) randIdx = (idx + 1) % q.length;
      loadAndPlayIndex(q, randIdx);
      return;
    }

    const nextIdx = idx + 1;
    if (nextIdx < q.length) {
      loadAndPlayIndex(q, nextIdx);
    } else if (rep === 'all') {
      loadAndPlayIndex(q, 0);
    } else {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [loadAndPlayIndex]);

  const prevTrack = useCallback(() => {
    const audio = audioRef.current;
    const { queue: q, currentIndex: idx, repeat: rep } = stateRef.current;
    if (q.length === 0) return;

    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    const prevIdx = idx - 1;
    if (prevIdx >= 0) {
      loadAndPlayIndex(q, prevIdx);
    } else if (rep === 'all') {
      loadAndPlayIndex(q, q.length - 1);
    } else {
      audio.currentTime = 0;
      setCurrentTime(0);
    }
  }, [loadAndPlayIndex]);

  const seek = useCallback((seconds) => {
    const audio = audioRef.current;
    if (!Number.isFinite(seconds)) return;
    audio.currentTime = seconds;
    setCurrentTime(seconds);
  }, []);

  const setVolume = useCallback(
    (val) => {
      const clamped = Math.max(0, Math.min(1, val));
      audioRef.current.volume = clamped;
      audioRef.current.muted = clamped === 0;
      setVolumeState(clamped);
      setIsMuted(clamped === 0);
      persistPrefs({ volume: clamped, isMuted: clamped === 0 });
    },
    [persistPrefs],
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      audioRef.current.muted = next;
      persistPrefs({ isMuted: next });
      return next;
    });
  }, [persistPrefs]);

  const toggleShuffle = useCallback(() => {
    setShuffle((prev) => {
      const next = !prev;
      persistPrefs({ shuffle: next });
      return next;
    });
  }, [persistPrefs]);

  const cycleRepeat = useCallback(() => {
    setRepeat((prev) => {
      const next = REPEAT_MODES[(REPEAT_MODES.indexOf(prev) + 1) % REPEAT_MODES.length];
      persistPrefs({ repeat: next });
      return next;
    });
  }, [persistPrefs]);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = initialPrefs.volume;
    audio.muted = initialPrefs.isMuted;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => {
      if (stateRef.current.repeat === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => setIsPlaying(false));
      } else {
        nextTrack();
      }
    };
    const onError = () => {
      setIsPlaying(false);
      setError('Audio source could not be loaded.');
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
    };
  }, [initialPrefs.isMuted, initialPrefs.volume, nextTrack]);

  return (
    <PlayerContext.Provider
      value={{
        queue,
        currentTrack,
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        shuffle,
        repeat,
        error,
        playTrack,
        togglePlay,
        nextTrack,
        prevTrack,
        seek,
        setVolume,
        toggleMute,
        toggleShuffle,
        cycleRepeat,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}
