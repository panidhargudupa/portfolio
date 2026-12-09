import { icons } from './icons'

// Creative tools get custom tiles (big row). `badge` = letters drawn in the tile, `logo` = a redrawn app icon.
export const creativeTools = [
  { name: 'Premiere Pro', maker: 'Adobe', badge: 'Pr', bg: '#00005B', fg: '#9999FF' },
  { name: 'After Effects', maker: 'Adobe', badge: 'Ae', bg: '#00005B', fg: '#D291FF' },
  { name: 'DaVinci Resolve', maker: 'Blackmagic Design', logo: 'davinci' },
  { name: 'CapCut', maker: 'ByteDance', capcut: true, bg: '#0b0b0b', fg: '#ffffff' },
  { name: 'Edits', maker: 'Instagram', logo: 'edits' },
]

export const devTools = ['react', 'nodedotjs', 'express', 'mongodb', 'mysql', 'javascript', 'html5', 'css', 'wordpress', 'angular', 'dotnet'].map(
  (k) => icons[k],
)
