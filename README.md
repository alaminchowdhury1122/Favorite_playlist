# The Favourite Playlist of All Time

A browser-based personal playlist with an interactive 3D gramophone, an animated record, embedded music playback, and a responsive glass-style interface.

**Live demo:** https://alaminchowdhury1122.github.io/Favorite_playlist/

## Features

- Add, edit, and delete songs
- Export the complete playlist as a portable JSON backup
- Import a backup with automatic duplicate URL protection
- Search by title, platform, or URL
- Filter the playlist by the year a song was added
- Play YouTube, Spotify, SoundCloud, direct audio, and direct video links
- Use YouTube thumbnails as song artwork
- Automatically continue to the next track
- Shuffle and repeat-one controls
- Previous, play/pause, next, volume, power, and fullscreen controls
- Drag the 3D tonearm to play or pause
- Animated tonearm, spinning record, and current track title on the gramophone label
- Seven selectable wallpapers: Sunset, Ocean, Forest, Aurora, Galaxy, Moon, and Sea
- Responsive desktop and mobile layouts

## Player controls

| Control | Action |
|---|---|
| Previous | Play the previous song |
| Play / Pause | Start or pause the selected media |
| Next | Play the next song |
| Shuffle | Randomize the next track |
| Repeat | Replay the current track after it ends |
| Power | Turn the player controls and playback off or on |
| Volume | Adjust playback volume |
| Fullscreen | Expand the player stage |
| Tonearm | Drag up to play or down to pause |

## Keyboard shortcuts

| Key | Action |
|---|---|
| Space | Play / pause |
| Right arrow | Seek forward 5 seconds |
| Left arrow | Seek backward 5 seconds |
| Up arrow | Increase volume |
| Down arrow | Decrease volume |

Shortcuts are disabled while typing in an input or dialog.

## Themes

Use the palette button in the top bar to choose between **Sunset**, **Ocean**, **Forest**, **Aurora**, **Galaxy**, **Moon**, and **Sea**. The selected theme is saved in the browser.

Moon and Sea use a live WebGL scenery canvas. The app falls back safely if WebGL or the gramophone model is unavailable.

## Supported links

| Source | Embedded playback | Previous / Next | Auto-next |
|---|---|---|---|
| YouTube | Yes | Yes | Yes |
| Direct audio (`MP3`, `WAV`, `OGG`, `M4A`, `AAC`, `FLAC`) | Yes | Yes | Yes |
| Direct video (`MP4`, `WebM`, `OGV`) | Yes | Yes | Yes |
| Spotify | Yes | Yes | No |
| SoundCloud | Yes | Yes | No |
| Other URLs | No | N/A | No |

Spotify and SoundCloud continue to follow the behavior of their own embedded players.

## Getting started

1. Open the live demo or run the project locally.
2. Click **+ Add Music**.
3. Enter a song title and paste a supported media URL.
4. Click **Save song**.
5. Select the song to start playback.

The first visit includes ten starter tracks, which can be edited or deleted.

## Run locally

```bash
git clone https://github.com/alaminchowdhury1122/Favorite_playlist.git
cd Favorite_playlist
python3 -m http.server 8000
```

Then visit http://localhost:8000.

Serve the folder through a local web server. Opening `index.html` directly is not enough to load the 3D gramophone model reliably.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Application markup, styles, playlist logic, and Three.js scene |
| `old_gramophone.glb` | 3D gramophone model |

## Technology

- HTML, CSS, and vanilla JavaScript
- [Three.js](https://threejs.org/) loaded from jsDelivr
- GLTF / Meshoptimizer loading for the gramophone model
- WebGL scenery shaders
- Browser `localStorage`
- GitHub Pages hosting

## Saved data

Songs and the selected wallpaper are saved in browser `localStorage`. Data stays in the current browser profile and does not synchronize between devices. Clearing site data removes the saved playlist and theme.

## Backup and restore

Use the **Export** button to download the playlist as a JSON file. Store that file in Google Drive, OneDrive, or another backup location.

Use **Import** on another device or browser to add the saved songs. Import uses merge behavior:

- Existing songs remain unchanged.
- Duplicate URLs are skipped.
- New songs are added.
- Invalid or missing song entries are ignored.

The JSON backup includes song titles, URLs, platforms, artwork, play mode, and added dates.

## Optional Google Sheets sync

Configure the Apps Script Web App URL using **Google Sync** to enable automatic backups after playlist changes, plus manual save and merge-load actions. Follow [GOOGLE_SHEET_SETUP.md](./GOOGLE_SHEET_SETUP.md) to deploy the required Apps Script. The URL is stored in the current browser's local storage; configure it separately on other devices.

## Roadmap

- [ ] Export and import playlist backups
- [ ] Sync across devices
- [ ] Custom artwork uploads

## 3D model credit

3D model: [Old Gramophone](https://sketchfab.com/3d-models/old-gramophone-3d997263b04c4f6ea2b0df05ff6c9bfb) by [akselmot](https://sketchfab.com/akselmot), under the [Sketchfab Standard License](https://sketchfab.com/licenses).

The model belongs to its creator and is not granted for reuse or redistribution from this repository.

## Author

**𝓜𝓻. 𝓒𝓱𝓸𝔀𝓭𝓱𝓾𝓻**
