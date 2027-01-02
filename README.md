# The Favourite Playlist of All Time

A browser-based music and video playlist with a 3D gramophone player, animated record, seven visual themes, and optional Google Sheets backup.

**Live app:** https://alaminchowdhury1122.github.io/Favorite_playlist/

## Install the app

Open the live app in Brave over HTTPS and select **Install app**. If the browser prompt does not appear, use **⋮ > Save and share > Install page as app**. Close any **Open with Daily Habit Tracker** suggestion first; the installed playlist will have its own **Favourite Playlist** tile in `brave://apps`. On iPhone or iPad, use **Share > Add to Home Screen**. You can also run the app locally at `http://localhost` for installation testing.

The app uses the current `favicon.png` as its install icon, with square 192 px and 512 px versions. Its service worker caches the app shell and gramophone model for repeat visits; media embeds and CDN-hosted libraries still need an internet connection.

## Features

- Add, edit, and delete playlist items
- Search by title, platform, or URL; search YouTube when there is no playlist match
- Add YouTube search results to the playlist
- Play YouTube search results in the app's embedded player
- Automatically play the next YouTube search result when a searched video ends
- Filter songs by the year they were added
- Play supported YouTube, Spotify, SoundCloud, direct audio, and direct video links
- Use YouTube video thumbnails as playlist artwork
- Previous, next, play/pause, shuffle, repeat-one, volume, and fullscreen controls
- Automatically continue to the next item when supported by the media player
- Interact with the 3D gramophone tonearm and animated record
- Choose Sunset, Ocean, Forest, Aurora, Galaxy, Moon, or Sea themes
- Export and import JSON backups
- Optionally sync backups with a Google Sheet
- Responsive layout for desktop and mobile

The app starts with sample tracks on first use. Edit or delete them to make the playlist yours.

## Get started

1. Open the [live app](https://alaminchowdhury1122.github.io/Favorite_playlist/).
2. Select **+ Add Music**.
3. Enter a title and a media URL, then save.
4. Select a playlist item to play it.

Use the **Backup** menu for **Export**, **Import**, and **Google Sync**.

## YouTube search

When a search has no match in the playlist, the app can show YouTube video results. Select a result's title or **Play here** to play it in the app; when it ends, the next result from the same search plays automatically. The player's **Previous** and **Next** controls move through those search results too. Select **+ Add** to save a result to your playlist. This uses the YouTube Data API v3 and requires your own API key:

1. In Google Cloud Console, create or select a project and enable **YouTube Data API v3**.
2. Create an API key. Restrict it to the app's website referrer (and `http://localhost:8000/*` if testing locally) and to **YouTube Data API v3**.
3. Search for a song that is not in your playlist, select **Set up YouTube search**, and save the key.

The key is saved in that browser's local storage and is not included in playlist backups. Browser-based apps cannot keep API keys secret, so set both the website and API restrictions in Google Cloud Console. Search is performed only when there is no matching playlist item.

## Supported media

| Source | Playback | Auto-next |
|---|---|---|
| YouTube video or playlist | Embedded player | Yes |
| Direct audio: MP3, WAV, OGG, M4A, AAC, or FLAC | Browser audio player | Yes |
| Direct video: MP4, WebM, or OGV | Browser video player | Yes |
| Spotify track, album, playlist, or episode | Embedded player | No |
| SoundCloud | Embedded player | No |
| Other URLs | Not supported for playback | No |

Direct audio and video links must point to a compatible media file. Spotify and SoundCloud playback depends on their embedded players and may follow their own playback restrictions.

## Player controls and keyboard shortcuts

| Control or key | Action |
|---|---|
| Previous / Next | Play another playlist item |
| Play / Pause | Control the current item |
| Shuffle | Choose the next item randomly |
| Repeat one | Replay the current item when supported |
| Volume | Adjust playback volume |
| Power | Turn player controls off or on |
| Fullscreen | Expand the player |
| Tonearm | Drag the 3D tonearm to play or pause |
| Space | Play or pause |
| Left / Right arrow | Seek backward or forward by 5 seconds |
| Up / Down arrow | Increase or decrease volume |

Keyboard shortcuts are disabled while typing in a field or using a dialog.

## Themes

Open the palette button in the top bar and select one of the seven themes. The selection is saved in the current browser. Moon and Sea use animated WebGL scenery.

## Export and import

Choose **Backup > Export** to download the playlist as a JSON file. The backup contains song titles, media URLs, platform metadata, artwork references, playback mode, and added dates; it does not contain audio or video files.

Choose **Backup > Import** to merge a JSON backup into the current playlist:

- Existing items are kept.
- Duplicate media URLs are skipped.
- Valid new items are added.
- Invalid entries are ignored.

Keep exported backup files somewhere safe. Importing does not replace or delete existing songs.

## Optional Google Sheets backup

Google Sheets sync can automatically save playlist changes and provides **Save now** and **Load & merge** actions. Loading merges new songs from the latest Sheet backup into the current playlist; it does not remove existing songs. Each save is appended as a new row in the Sheet.

### Set up the Apps Script

1. Create a Google Sheet for your backups.
2. In the Sheet, open **Extensions > Apps Script**.
3. Replace the editor contents with [`apps_script/Code.gs`](./apps_script/Code.gs) and save.
4. Create or update a Web App deployment:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Authorize the script and copy the Web App URL ending in `/exec`.
6. In the app, open **Backup > Google Sync**, paste the URL, and select **Connect**.

The script creates a `Playlist Backups` tab and its header row the first time it is used. Keep the spreadsheet sharing settings private.

**Keep the Web App URL private.** The deployment allows access to anyone who has the URL, so treat it like a secret. Do not commit it to this repository or share it publicly. Anyone who obtains it may read the latest backup or submit a backup. If it is exposed, disable the old deployment, create a replacement, and update the URL in Google Sync.

The URL and last-sync time are stored in the current browser's local storage. Configure sync separately on each device. Selecting **Disconnect** removes the URL from that browser; it does not delete backups already in the Sheet.

## Run locally

```bash
git clone https://github.com/alaminchowdhury1122/Favorite_playlist.git
cd Favorite_playlist
python3 -m http.server 8000
```

Open http://localhost:8000. Use a local web server rather than opening `index.html` directly so the 3D model and browser modules can load correctly. An internet connection is needed for the app's CDN-hosted Three.js dependencies and embedded media.

## Data storage

The playlist and selected theme are saved in the current browser profile using `localStorage`. Without Google Sheets sync, data does not move between browsers or devices. Clearing the browser's site data removes the local playlist, so export a backup if you want a separate copy.

## Project files

| File | Purpose |
|---|---|
| [`index.html`](./index.html) | App interface, playlist logic, player, themes, and backup controls |
| [`apps_script/Code.gs`](./apps_script/Code.gs) | Google Apps Script endpoint for Google Sheets backups |
| [`old_gramophone.glb`](./old_gramophone.glb) | 3D gramophone model |
| [`favicon.png`](./favicon.png) | Browser tab icon |
| [`manifest.webmanifest`](./manifest.webmanifest) | Install name, display mode, colors, and icons |
| [`service-worker.js`](./service-worker.js) | App-shell caching for installed and repeat visits |
| [`pwa-192.png`](./pwa-192.png), [`pwa-512.png`](./pwa-512.png) | Square install icons based on the favicon |

## Technology

- HTML, CSS, and vanilla JavaScript
- Three.js and GLTF / Meshoptimizer loaders from jsDelivr
- WebGL shaders for Moon and Sea scenery
- Browser `localStorage`
- Google Apps Script and Google Sheets for optional remote backup
- GitHub Pages hosting

## Credits

3D model: [Old Gramophone](https://sketchfab.com/3d-models/old-gramophone-3d997263b04c4f6ea2b0df05ff6c9bfb) by [akselmot](https://sketchfab.com/akselmot), under the [Sketchfab Standard License](https://sketchfab.com/licenses).

The model belongs to its creator and is not granted for reuse or redistribution from this repository.

**Author:** 𝓜𝓻. 𝓒𝓱𝓸𝔀𝓭𝓱𝓾𝓻
