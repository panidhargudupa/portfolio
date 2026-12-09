import { icons } from './icons'

// Creative tools get custom tiles (big row). `badge` = letters drawn in the tile, `glyph` = an SVG path.
export const creativeTools = [
  { name: 'Premiere Pro', maker: 'Adobe', badge: 'Pr', bg: '#00005B', fg: '#9999FF' },
  { name: 'After Effects', maker: 'Adobe', badge: 'Ae', bg: '#00005B', fg: '#D291FF' },
  { name: 'DaVinci Resolve', maker: 'Blackmagic', glyph: icons.davinciresolve.path, bg: 'linear-gradient(135deg,#2b4c6f,#121c27)', fg: '#ffffff' },
  { name: 'CapCut', maker: 'ByteDance', capcut: true, bg: '#0b0b0b', fg: '#ffffff' },
  { name: 'Instagram Edits', maker: 'Meta', glyph: icons.instagram.path, bg: 'linear-gradient(45deg,#feda75,#fa7e1e 30%,#d62976 55%,#962fbf 78%,#4f5bd5)', fg: '#ffffff' },
]

export const devTools = ['react', 'nodedotjs', 'express', 'mongodb', 'mysql', 'javascript', 'html5', 'css', 'wordpress', 'angular', 'dotnet'].map(
  (k) => icons[k],
)
