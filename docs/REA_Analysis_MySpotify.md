# Reverse Engineering Analysis (REA) — MySpotify

**Project Name:** MySpotify  
**Project Type:** Individual Project (Independent Prototype)  
**Reference Application:** Spotify (Publicly Observable Web/Desktop Client Behaviour)  
**Document Version:** 1.0  
**Date:** 2026-12-25  

---

## 1. Application Overview and Purpose

### 1.1 Reference Application Observation
Spotify is a digital audio streaming client whose publicly observable value lies in **instantaneous playback continuity**, **low-friction music discovery**, and **lightweight personal library curation**. Across its web and desktop interfaces, the application separates browsing from playback: users can navigate across views (Home, Search, Library, Playlists) while a persistent bottom player maintains uninterrupted audio state.

### 1.2 MySpotify Purpose & Scope
**MySpotify** is an independent, client-side personal music player prototype inspired by Spotify's core interaction model. Its purpose is to deliver a responsive, zero-backend web music experience using a local JSON music catalog, browser-native audio playback (`HTMLAudioElement`), and `localStorage` persistence—without copying proprietary source code, trademarks, branding, or copyrighted media assets.

---

## 2. Target Users and User Needs

| User Segment | Profile | Primary Needs |
| :--- | :--- | :--- |
| **Casual Listener** | Wants immediate background music with minimal setup | Quick access to curated/recent tracks on Home, one-click play/pause, volume and seek controls |
| **Active Curator** | Organizes tracks by mood, activity, or genre | Create/rename/delete custom playlists, add/remove tracks, mark favourites ("Liked Songs") |
| **Focused Searcher** | Knows a specific track, artist, or album | Fast, responsive search with instant filtering across track titles, artists, and albums |
| **Multi-Device / Window User** | Uses desktop browser, tablet, or mobile viewport | Responsive layout that adapts sidebar/grid/player controls cleanly across screen sizes |

---

## 3. Core Features and Functionality

Aligned with the initial prototype scope, the following 9 core feature areas are derived from observable reference behaviour and scoped for local-first execution:

1. **Home Dashboard**
   - Personalized entry view featuring quick-access cards (Recently Played, Favourite Songs, Featured/Curated Playlists) and a browsable track/album grid.
2. **Search Functionality**
   - Real-time client-side search input filtering the local JSON catalog by track title, artist name, album title, and genre/tag.
   - Displays categorized results (Top Match / Tracks / Playlists) and an empty/no-results state.
3. **Music Library**
   - Centralized view of all user-saved collections: Liked/Favourite Songs and user-created playlists, with track counts and quick-play actions.
4. **Playlist Creation and Management**
   - Create new playlists (with custom name and optional description), rename/delete existing user playlists, and add or remove tracks from any playlist.
5. **Music Playback Controls**
   - Play, Pause, Next Track, Previous Track, Shuffle toggle, and Repeat mode (`off`, `all`, `one`) operating over the active playback queue.
6. **Favourite Songs**
   - One-click heart/like toggle on any track (in lists, cards, or the active player bar) that syncs with a dedicated **Favourite Songs** collection.
7. **Recently Played Songs**
   - Automatically records tracks when playback starts, maintaining a deduplicated, most-recent-first history list (capped to a sensible limit, e.g., 20–50 items).
8. **Audio Progress and Volume Controls**
   - Interactive seek bar showing elapsed time and total duration (`mm:ss`), live progress updates, mute/unmute toggle, and continuous volume slider (`0%–100%`).
9. **Responsive Interface**
   - Adaptive layout supporting desktop (sidebar + main view + bottom player), tablet, and mobile viewports (collapsible/bottom navigation + compact player bar).

---

## 4. User Interface and Navigation Structure

### 4.1 Spatial Layout Architecture (Desktop)
Observable Spotify clients use a **4-zone persistent shell**:

```text
+------------------+------------------------------------------+
|                  |  Top Bar (Navigation History / Search)   |
|   Left Sidebar   +------------------------------------------+
|  - Brand/Logo    |                                          |
|  - Home          |          Main Content Viewport           |
|  - Search        |    (Home / Search / Library / Playlist)  |
|  - Your Library  |                                          |
|  - + Create      |                                          |
|  - Playlists     |                                          |
+------------------+------------------------------------------+
|            Persistent Bottom Now-Playing Bar                |
|  [Track Info + ♥]   [Prev Play Next / Seek]   [Vol / Mute]  |
+-------------------------------------------------------------+
```

### 4.2 Navigation Structure
- **Primary Routes / Views:**
  - `/` (`Home`): Quick-access grid + Recently Played + Recommended/All Tracks.
  - `/search` (`Search`): Search input + live filtered results / genre browse cards when query is empty.
  - `/library` (`Library`): Saved playlists + Favourite Songs summary.
  - `/favorites` (`Favourite Songs`): Dedicated list of liked tracks with Play All and individual controls.
  - `/playlist/:id` (`Playlist Detail`): Header metadata, Play All, track table, add/remove track actions, rename/delete playlist.
- **Mobile / Narrow Viewport Adaptation (`< 768px`):**
  - Left Sidebar collapses into a **Bottom Navigation Bar** (Home, Search, Library) stacked cleanly above a **Compact Now-Playing Bar** (artwork, title, play/pause, expand/progress indicator).

### 4.3 Visual Design Principles (Independent Styling)
- Dark-first high-contrast palette (deep charcoal/slate backgrounds, crisp off-white typography, subtle surface elevation, and an original accent colour distinct from Spotify's trademarked green).
- Original geometric SVG logo and royalty-free/placeholder album artwork.

---

## 5. User Workflows and Interaction Patterns

### 5.1 Discover & Play Workflow
1. User lands on **Home** and clicks a track card or row Play button.
2. Application sets the active queue (e.g., current list context), loads the track's audio URL into the HTML Audio Engine, and starts playback.
3. Track is prepended to **Recently Played** and persisted to `localStorage`.
4. Bottom Player Bar updates immediately with artwork, title, artist, duration, and active pause icon.

### 5.2 Search & Filter Workflow
1. User navigates to **Search** and types into the search bar.
2. Input is debounced (or filtered synchronously on small local JSON datasets) against `title`, `artist`, `album`, and `genre`.
3. Matching tracks render with hover/tap Play, Favourite (`♥`), and "Add to Playlist" actions.

### 5.3 Playlist CRUD Workflow
1. User clicks **Create Playlist** in the Sidebar or Library.
2. A new playlist is created (e.g., "My Playlist #1" or user-entered name) and persisted in `localStorage`.
3. From any track's context/action menu (`+` / `...`), user selects a target playlist to add the track (preventing duplicate entries or confirming if desired).
4. Inside **Playlist Detail**, user can rename the playlist, remove tracks, or delete the playlist.

### 5.4 Favourite Toggle Workflow
1. User clicks the heart icon on a track row or in the Now-Playing Bar.
2. Track ID is added/removed from the `favorites` set in state and `localStorage`.
3. All visible instances of that track (Home, Search, Playlist, Now-Playing Bar) reflect the updated state immediately.

### 5.5 Playback & Queue Control Workflow
- **Seek:** Dragging or clicking the progress bar updates `audio.currentTime` without interrupting state.
- **Next / Previous:** Advances or rewinds in the queue (Previous restarts the current track if `currentTime > 3s`, otherwise goes to the previous track—matching standard player ergonomics).
- **Track End:** Automatically advances to the next track; respects Repeat (`off`, `all`, `one`) and Shuffle states.

---

## 6. Functional Requirements

| ID | Category | Requirement Description |
| :--- | :--- | :--- |
| **FR-01** | Catalog | The system shall load track metadata (id, title, artist, album, duration, genre, coverUrl, audioUrl) from a local JSON database on startup. |
| **FR-02** | Navigation | The system shall allow switching between Home, Search, Library, Favourite Songs, and Playlist Detail views without interrupting active audio playback. |
| **FR-03** | Home | The Home dashboard shall display Recently Played tracks, a link/card to Favourite Songs, user playlists, and a browsable catalog section. |
| **FR-04** | Search | The Search view shall filter tracks in real time (case-insensitive substring match) by title, artist, album, or genre, and show a clear empty state when no matches exist. |
| **FR-05** | Playback | The player shall support Play, Pause, Next, Previous, Shuffle, and Repeat (`off` / `all` / `one`) controls using the HTML Audio API. |
| **FR-06** | Progress & Seek | The player shall display current playback time and total duration (`mm:ss`) and allow seeking to any valid timestamp via a range slider/progress bar. |
| **FR-07** | Volume | The player shall provide a volume slider (`0.0–1.0`) and a Mute/Unmute toggle, persisting the last volume setting in `localStorage`. |
| **FR-08** | Favourites | Users shall be able to toggle any track as a Favourite; favourites shall appear in a dedicated Favourite Songs view and persist in `localStorage`. |
| **FR-09** | Playlists | Users shall be able to create, rename, and delete custom playlists, and add or remove tracks from any playlist, with all changes persisted in `localStorage`. |
| **FR-10** | Recently Played | The system shall automatically record played tracks in a deduplicated Recently Played list ordered by most recent play, persisted in `localStorage`. |
| **FR-11** | Responsive UI | The interface shall adapt cleanly across desktop (`>= 1024px`), tablet (`768px–1023px`), and mobile (`< 768px`) viewports without horizontal overflow. |

---

## 7. Non-Functional Requirements

| ID | Quality Attribute | Target / Constraint |
| :--- | :--- | :--- |
| **NFR-01** | **Performance** | Initial UI render `< 1.5s` locally; search filtering and view transitions `< 50ms` for local catalog sizes (`<= 500` tracks). |
| **NFR-02** | **Persistence & Reliability** | All user state (playlists, favourites, recently played, volume) must survive page reloads via `localStorage` with graceful fallback if storage is corrupted or unavailable. |
| **NFR-03** | **Usability & Accessibility** | Keyboard-accessible playback controls (buttons, sliders with `aria-label`), clear active-track visual indicators, and readable contrast ratios (`>= 4.5:1` for body text). |
| **NFR-04** | **Maintainability** | Modular separation between UI components, audio engine hook/context, and storage/data services so each layer can be tested or replaced independently. |
| **NFR-05** | **Legal & IP Independence** | Zero proprietary Spotify code, logos, icons, fonts, or copyrighted audio/images; all assets must be original, open-license, or royalty-free. |

---

## 8. System Limitations and Assumptions

### 8.1 Limitations
1. **No Backend / Multi-Device Sync:** All user data lives in the browser's `localStorage`; clearing browser data or switching browsers/devices resets user playlists and history.
2. **Static Local Catalog:** Adding new songs requires updating the local JSON database and static audio assets (no user file upload or remote streaming API in v1).
3. **Browser Autoplay Restrictions:** Modern browsers block unmuted audio playback prior to a user gesture; playback will only start upon explicit user interaction (e.g., clicking Play).
4. **Storage Quota:** `localStorage` is typically capped at ~5 MB per origin; storing only track IDs and lightweight playlist metadata keeps usage well under this limit.
5. **No Offline Service Worker / DRM:** Audio playback requires the local dev/static server or bundled assets to be reachable; no offline caching or DRM is included.

### 8.2 Assumptions
- The user runs the application in a modern evergreen browser (Chrome, Edge, Firefox, Safari) with JavaScript and `localStorage` enabled.
- Local audio files (e.g., `.mp3` or `.ogg` royalty-free samples) and cover images are placed in `public/` or imported as static assets so Vite serves them reliably.
- Single-user local session (no authentication, login, or user profiles required).

---

## 9. Core Application Modules

The prototype will be organized into **6 cohesive client-side modules**:

| Module | Responsibility | Key Exports / Concerns |
| :--- | :--- | :--- |
| **1. Data & Catalog Service** | Loads and normalizes the local JSON music database; provides lookup helpers (`getTrackById`, `searchTracks`). | `tracks.json`, `catalogService.js` |
| **2. Storage Adapter** | Safe wrapper around `localStorage` (`get`, `set`, JSON parse/stringify with try/catch defaults) for playlists, favourites, history, and player preferences. | `storage.js` |
| **3. Audio Player Context / Engine** | Manages the single `HTMLAudioElement` instance, playback state (`isPlaying`, `currentTrack`, `queue`, `currentIndex`, `currentTime`, `duration`, `volume`, `isMuted`, `shuffle`, `repeat`), and audio event listeners (`timeupdate`, `ended`, `loadedmetadata`, `error`). | `PlayerContext.jsx`, `usePlayer.js` |
| **4. Library & Playlist Context** | Manages user-created playlists (CRUD), Favourite track IDs, and Recently Played history, syncing every mutation to the Storage Adapter. | `LibraryContext.jsx`, `useLibrary.js` |
| **5. App Shell & Navigation** | Top-level layout integrating Sidebar, Mobile Bottom Nav, Top Bar, active View container, and persistent Bottom Player Bar. | `AppShell.jsx`, `Sidebar.jsx`, `MobileNav.jsx`, `PlayerBar.jsx` |
| **6. Feature Views & UI Components** | Page views (`HomeView`, `SearchView`, `LibraryView`, `FavoritesView`, `PlaylistView`) and reusable primitives (`TrackRow`, `MediaCard`, `PlaylistModal`). | `views/`, `components/` |

---

## 10. Proposed Technology Stack

| Layer | Technology | Role & Rationale |
| :--- | :--- | :--- |
| **UI Framework** | **React.js** | Component-based UI with Context/Hooks for clean separation of persistent player state and routed views. |
| **Build Tool** | **Vite** | Fast local dev server, instant HMR, and zero-config static asset handling for JSON and audio files. |
| **Language** | **JavaScript (ES6+)** | Rapid prototyping without TypeScript overhead, aligned with project constraints. |
| **Styling** | **Tailwind CSS** | Utility-first styling for rapid dark-theme UI construction and responsive breakpoints (`sm`, `md`, `lg`). |
| **Audio Engine** | **HTML Audio API (`HTMLAudioElement`)** | Native browser audio playback, seeking, volume control, and lifecycle events with zero external dependencies. |
| **Persistence** | **Browser `localStorage`** | Zero-backend persistence for playlists, favourites, recently played history, and volume state. |
| **Music Database** | **Local JSON (`tracks.json`)** | Lightweight, human-editable catalog of track metadata and local/royalty-free audio paths. |

---

## 11. Phase 5 — Verification & Implementation Status

All core functional requirements (`FR-01` through `FR-11`) and non-functional requirements (`NFR-01` through `NFR-05`) have been implemented in the independent React + Vite + Tailwind CSS prototype:

- **Audio Configurability:** `catalogService.js` supports `VITE_AUDIO_BASE_URL` for configurable audio asset paths, defaulting to local `public/audio/`.
- **Verified Checks:**
  - `npm run build`: Passed (`49` modules bundled into `dist/`, exit code `0`).
  - `verify_app.mjs` (Node unit & asset check): Passed (`tracks.json` schema, all 6 `.wav` and `.svg` files on disk, `formatTime`, and `storage.js` `localStorage` round-trips + corrupted-JSON fallback).
  - Live Vite dev server HTTP probe (`http://127.0.0.1:5173/`): Passed (`200 OK` on `/`, all 6 `/audio/*.wav` tracks, and `/covers/midnight-horizon.svg`).
- **Pending Manual Browser Verification:**
  - Automated Chrome DevTools browser testing could not attach because Chrome remote debugging (`DevToolsActivePort`) was not enabled in the environment. Interactive UI clicks, audio playback in Chrome, and `localStorage` persistence across browser reloads should be verified manually via `npm run dev`.
