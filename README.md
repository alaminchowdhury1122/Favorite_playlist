# The Favourite Playlist of All Time 🎶

A personal music playlist that runs in the browser, with a 3D old gramophone that comes to life while your song plays.

**Live link:** https://alaminchowdhury1122.github.io/Favorite_playlist/

## Features

- Add, edit and delete songs
- Search, and filter by the year a song was added
- 3D gramophone: the tonearm swings onto the record, the record spins, and the arm returns when the music stops
- The current song's name on the record label
- Previous, Play/Pause and Next buttons
- Keyboard shortcuts for full control
- Auto-play of the next song (YouTube, direct audio and direct video)
- YouTube thumbnails as artwork
- Themes, including Moon and Sea, with your choice remembered
- Glass-style transparent panels and a layout that adapts to small screens

## Keyboard shortcuts

| Key | Action |
|---|---|
| Space | Play / pause |
| Right arrow | 5 sec forword |
| Left arrow | 5 sec backword |
| Up arrow | Volume up |
| Down arrow | Volume down |

## Themes

Four wallpapers are available, including the new **Moon** and **Sea** themes. Your choice is remembered in the browser.

## Supported links

| Source | Plays in the page | Play/Pause button and auto-next |
|---|---|---|
| YouTube | Yes | Yes |
| Direct audio (MP3, WAV, OGG, M4A) | Yes | Yes |
| Direct video (MP4, WebM, OGV) | Yes | Yes |
| Spotify | Yes | No, use Spotify's own player |
| SoundCloud | Yes | No, use SoundCloud's own player |

## How to use

1. Click **+ Add Music**.
2. Enter the song title and paste the link.
3. Click **Save song**, then click the song to play it.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `old_gramophone.glb` | 3D gramophone model, kept in the same folder as `index.html` |

## Run it locally

```bash
git clone https://github.com/alaminchowdhury1122/Favorite_playlist.git
cd Favorite_playlist
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` by double-clicking will not load the 3D model.

## Tech

HTML, CSS and JavaScript with [three.js](https://threejs.org/) (loaded from a CDN), with no build step. Hosted on GitHub Pages.

## Your data

Songs are saved in your browser's `localStorage`. They do not sync between devices, and clearing browser data removes them.

## Roadmap

- [ ] Export and import the playlist as a backup
- [ ] Shuffle and repeat
- [ ] Sync across devices

## Credits

3D model: [Old Gramophone](https://sketchfab.com/3d-models/old-gramophone-3d997263b04c4f6ea2b0df05ff6c9bfb) by [akselmot](https://sketchfab.com/akselmot), under the [Sketchfab Standard License](https://sketchfab.com/licenses). The model belongs to its creator and is not free to reuse or redistribute from this repository.

## Author

**𝓜𝓻. 𝓒𝓱𝓸𝔀𝓭𝓱𝓾𝓻**
