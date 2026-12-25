import { useEffect, useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { PlusIcon } from './Icons';

export function PlaylistModal({ modalState, onClose, onCreated }) {
  const { playlists, createPlaylist, renamePlaylist, addTrackToPlaylist } = useLibrary();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!modalState) return;
    if (modalState.mode === 'rename' && modalState.playlist) {
      setName(modalState.playlist.name);
      setDescription(modalState.playlist.description || '');
    } else {
      setName('');
      setDescription('');
    }
  }, [modalState]);

  if (!modalState) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalState.mode === 'create') {
      const created = createPlaylist(name, description);
      if (modalState.track) {
        addTrackToPlaylist(created.id, modalState.track.id);
      }
      onCreated?.(created);
      onClose();
    } else if (modalState.mode === 'rename' && modalState.playlist) {
      renamePlaylist(modalState.playlist.id, name);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/10 bg-surface-elevated p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {modalState.mode === 'add-track' && modalState.track ? (
          <>
            <h2 className="text-lg font-bold text-white">Add to Playlist</h2>
            <p className="mt-1 truncate text-xs text-slate-400">
              {modalState.track.title} — {modalState.track.artist}
            </p>

            <div className="mt-4 max-h-60 space-y-1.5 overflow-y-auto pr-1">
              {playlists.length === 0 ? (
                <p className="rounded-lg bg-surface-card p-3 text-xs text-slate-400">
                  No playlists yet. Create one below.
                </p>
              ) : (
                playlists.map((pl) => {
                  const alreadyIn = pl.trackIds.includes(modalState.track.id);
                  return (
                    <button
                      key={pl.id}
                      type="button"
                      disabled={alreadyIn}
                      onClick={() => {
                        addTrackToPlaylist(pl.id, modalState.track.id);
                        onClose();
                      }}
                      className="flex w-full items-center justify-between rounded-lg bg-surface-card px-3.5 py-2.5 text-left text-sm transition hover:bg-surface-hover disabled:opacity-50"
                    >
                      <span className="truncate font-medium text-slate-100">{pl.name}</span>
                      <span className="ml-2 shrink-0 text-xs text-slate-400">
                        {alreadyIn ? 'Added' : `${pl.trackIds.length} tracks`}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim()) return;
                const created = createPlaylist(name);
                addTrackToPlaylist(created.id, modalState.track.id);
                onClose();
              }}
              className="mt-4 flex gap-2 border-t border-white/10 pt-4"
            >
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="New playlist name..."
                className="flex-1 rounded-lg border border-white/10 bg-surface-base px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="flex items-center gap-1 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-slate-950 hover:bg-accent-hover"
              >
                <PlusIcon className="w-4 h-4" />
                Create
              </button>
            </form>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 className="text-lg font-bold text-white">
              {modalState.mode === 'rename' ? 'Rename Playlist' : 'Create Playlist'}
            </h2>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300">Playlist Name</label>
                <input
                  type="text"
                  autoFocus
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Late Night Focus"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-surface-base px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
                />
              </div>
              {modalState.mode === 'create' && (
                <div>
                  <label className="block text-xs font-medium text-slate-300">Description (optional)</label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Short mood or genre note"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-surface-base px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-accent focus:outline-none"
                  />
                </div>
              )}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-accent-hover"
              >
                {modalState.mode === 'rename' ? 'Save' : 'Create'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
