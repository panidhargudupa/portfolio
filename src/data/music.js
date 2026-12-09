// Background music.
// To use your own songs: put MP3 files in /public/music and add them here as
//   { title: 'Song name', artist: 'Artist', src: 'music/song.mp3' }
// Use music you have the rights to (your own, or royalty-free from YouTube Audio Library / Pixabay Music).
// Tracks with `ambient` are generated live in the browser and need no files.
export const tracks = [
  { title: 'Night Edit', artist: 'Built-in ambient', ambient: 'Night Edit' },
  { title: 'Render Queue', artist: 'Built-in ambient', ambient: 'Render Queue' },
  { title: 'Golden Hour', artist: 'Built-in ambient', ambient: 'Golden Hour' },
]

export const musicSettings = {
  volume: 0.4, // background volume (0 to 1)
  autoplay: true, // tries to start as soon as the page opens; if the browser blocks sound, starts on the first click/tap/key
}
