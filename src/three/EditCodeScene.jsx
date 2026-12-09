import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

/*
  One set of bars, two layouts:
  - an editing timeline (4 tracks of clips sliding past a playhead)
  - a code editor (indented lines of tokens)
  Scroll progress morphs every bar from clip to token, staggered, with damping for smoothness.
*/

// Deterministic pseudo-random so the layout is the same on every load.
function rng(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) / 2147483647)
}

const CODE = [
  [0, 3], [1, 4], [1, 2], [2, 5], [2, 3], [3, 4], [2, 2], [1, 1],
  [1, 3], [2, 4], [2, 5], [1, 1], [0, 1], [0, 0], [0, 3], [1, 5], [0, 1],
] // [indent, tokens] per line

function buildLayouts() {
  const r = rng(7)
  const code = []
  CODE.forEach(([indent, n], line) => {
    let x = -2.5 + indent * 0.45
    for (let t = 0; t < n; t++) {
      const w = 0.22 + r() * 0.75
      code.push({ x: x + w / 2, y: 2.3 - line * 0.25, w, h: 0.13, kind: t === 0 ? 0 : 1 + Math.floor(r() * 3) })
      x += w + 0.1
    }
  })
  const N = code.length
  const tracks = [1.15, 0.45, -0.3, -1.0]
  const timeline = []
  const span = 16
  let i = 0
  tracks.forEach((ty, ti) => {
    const perTrack = Math.ceil(N / tracks.length)
    let x = -span / 2
    for (let k = 0; k < perTrack && i < N; k++, i++) {
      const w = (span / perTrack) * (0.55 + r() * 0.4)
      timeline.push({ x: x + w / 2, y: ty, w, h: ti < 2 ? 0.5 : 0.32, track: ti })
      x += span / perTrack
    }
  })
  return { code, timeline, N, span }
}

const PALETTE = {
  light: { clip: ['#A66BFF', '#c29bff', '#FFF21A', '#f2e100'], token: ['#A66BFF', '#171717', '#d4b800', '#8a8a85'], line: '#171717' },
  dark: { clip: ['#A66BFF', '#7d4fd1', '#FFF21A', '#d9cd10'], token: ['#A66BFF', '#f5f5f0', '#FFF21A', '#6b6b66'], line: '#f5f5f0' },
}

function Bars({ progress, theme, lift = 0 }) {
  const mesh = useRef()
  const playhead = useRef()
  const group = useRef()
  const { code, timeline, N, span } = useMemo(buildLayouts, [])
  const state = useMemo(() => timeline.map((t) => ({ x: t.x, y: t.y, w: t.w, h: t.h })), [timeline])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const color = useMemo(() => new THREE.Color(), [])
  const color2 = useMemo(() => new THREE.Color(), [])
  const time = useRef(0)

  useLayoutEffect(() => {
    const pal = PALETTE[theme]
    for (let i = 0; i < N; i++) {
      mesh.current.setColorAt(i, color.set(pal.clip[timeline[i].track]))
    }
    mesh.current.instanceColor.needsUpdate = true
  }, [theme, N, code, timeline, color])

  useFrame((_, delta) => {
    const p = progress.current
    time.current += delta
    const pal = PALETTE[theme]
    const drift = time.current * 0.55
    for (let i = 0; i < N; i++) {
      const t = timeline[i]
      const c = code[i]
      // staggered morph window between 0.3 and 0.7 of the section
      const start = 0.28 + (i / N) * 0.22
      const m = THREE.MathUtils.smoothstep(p, start, start + 0.2)
      const tx = ((t.x - drift * (1 + t.track * 0.15)) % span + span * 1.5) % span - span / 2
      const target = {
        x: THREE.MathUtils.lerp(tx, c.x, m),
        y: THREE.MathUtils.lerp(t.y, c.y, m),
        w: THREE.MathUtils.lerp(t.w, c.w, m),
        h: THREE.MathUtils.lerp(t.h, c.h, m),
      }
      const s = state[i]
      const k = 1 - Math.pow(0.0015, delta) // frame-rate independent damping
      if (Math.abs(target.x - s.x) > span / 3) s.x = target.x // wrap-around: jump, don't slide across
      s.x += (target.x - s.x) * k
      s.y += (target.y - s.y) * k
      s.w += (target.w - s.w) * k
      s.h += (target.h - s.h) * k
      dummy.position.set(s.x, s.y, Math.sin(i * 1.7) * 0.15 * (1 - m))
      dummy.scale.set(Math.max(s.w, 0.01), s.h, 0.12 + 0.18 * (1 - m))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
      color.set(pal.clip[t.track]).lerp(color2.set(pal.token[c.kind]), m)
      mesh.current.setColorAt(i, color)
    }
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.instanceColor.needsUpdate = true

    const fade = 1 - THREE.MathUtils.smoothstep(p, 0.25, 0.45)
    if (playhead.current) {
      playhead.current.position.x = -2 + Math.sin(time.current * 0.6) * 2.5
      playhead.current.scale.y = Math.max(fade, 0.001)
    }
    if (group.current) {
      const g = group.current
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, THREE.MathUtils.lerp(-0.55, 0, THREE.MathUtils.smoothstep(p, 0.2, 0.75)), 0.08)
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, THREE.MathUtils.lerp(0.35, -0.12, p), 0.08)
      g.position.y = THREE.MathUtils.lerp(g.position.y, lift + THREE.MathUtils.lerp(0.3, 0.1, THREE.MathUtils.smoothstep(p, 0.3, 0.8)), 0.08)
    }
  })

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[null, null, N]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.35} metalness={0.1} />
      </instancedMesh>
      <mesh ref={playhead} position={[0, 0.1, 0.3]}>
        <boxGeometry args={[0.04, 3.2, 0.04]} />
        <meshBasicMaterial color={theme === 'dark' ? '#FFF21A' : '#171717'} />
      </mesh>
    </group>
  )
}

// Pull the camera back on narrow / portrait screens so the code editor always fits the width.
function FitCamera() {
  const { camera, size } = useThree()
  useLayoutEffect(() => {
    const aspect = size.width / size.height
    const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const needW = 7.2 // world units that must stay visible (code block + margin)
    camera.position.z = Math.max(8.5, needW / 2 / (halfTan * aspect))
    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])
  return null
}

export default function EditCodeScene({ progress, theme, mobile, active }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 8.5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? 'always' : 'never'}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 6]} intensity={1.6} />
      <FitCamera />
      <Bars progress={progress} theme={theme} lift={mobile ? 1.1 : 0} />
    </Canvas>
  )
}
