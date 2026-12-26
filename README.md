# The Favourite Playlist of All Time 🎶

A personal music playlist that runs in the browser, with a vintage gramophone record that spins while your song plays.

**Live link:** https://alaminchowdhury1122.github.io/Favorite_playlist/

## Features

- Add, edit and delete songs
- Search, and filter by the year a song was added
- Spinning gramophone record
- Previous, Play/Pause and Next buttons
- Auto-play of the next song (YouTube, direct audio and direct video)
- YouTube thumbnails as artwork
- Four wallpapers, with your choice remembered
- Glass-style transparent panels and a layout that adapts to small screens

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

## Run it locally

```bash
git clone https://github.com/alaminchowdhury1122/Favorite_playlist.git
cd Favorite_playlist
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Tech

HTML, CSS and plain JavaScript in a single `index.html`, with no build step. Hosted on GitHub Pages.

## Your data

Songs are saved in your browser's `localStorage`. They do not sync between devices, and clearing browser data removes them.

## Roadmap

- [ ] Export and import the playlist as a backup
- [ ] Shuffle and repeat
- [ ] Sync across devices

## Author

**𝓜𝓻. 𝓒𝓱𝓸𝔀𝓭𝓱𝓾𝓻** 