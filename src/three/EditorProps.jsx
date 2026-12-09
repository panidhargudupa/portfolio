import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

// Simple 3D props from an editor's world, built from primitives (no model files to download).
const LEMON = '#FFF21A'
const LAV = '#A66BFF'
const CHAR = '#1c1c1c'

export function Clapperboard() {
  const stripes = [0, 1, 2, 3, 4, 5]
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.6, 1.1, 0.12]} />
        <meshStandardMaterial color={CHAR} roughness={0.5} />
      </mesh>
      {/* chalk lines */}
      {[0.15, -0.1, -0.35].map((y) => (
        <mesh key={y} position={[0, y, 0.065]}>
          <boxGeometry args={[1.3, 0.025, 0.01]} />
          <meshStandardMaterial color="#d9d9d2" />
        </mesh>
      ))}
      {/* striped base bar */}
      <group position={[0, 0.66, 0]}>
        {stripes.map((i) => (
          <mesh key={i} position={[-0.67 + i * 0.268, 0, 0]}>
            <boxGeometry args={[0.268, 0.22, 0.13]} />
            <meshStandardMaterial color={i % 2 ? CHAR : LEMON} roughness={0.4} />
          </mesh>
        ))}
      </group>
      {/* clapper stick hinged at the left end, opened a little */}
      <group position={[-0.8, 0.8, 0]} rotation={[0, 0, 0.32]}>
        {stripes.map((i) => (
          <mesh key={i} position={[0.134 + i * 0.268, 0.11, 0]}>
            <boxGeometry args={[0.268, 0.22, 0.13]} />
            <meshStandardMaterial color={i % 2 ? LEMON : CHAR} roughness={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export function FilmReel() {
  const holes = useMemo(() => [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2), [])
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.85, 0.85, 0.14, 48]} />
        <meshStandardMaterial color={LAV} metalness={0.55} roughness={0.25} />
      </mesh>
      {holes.map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.48, 0.001, Math.sin(a) * 0.48]}>
          <cylinderGeometry args={[0.19, 0.19, 0.16, 24]} />
          <meshStandardMaterial color="#0d0d12" />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.12, 0.12, 0.2, 20]} />
        <meshStandardMaterial color={LEMON} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.86, 0.05, 12, 64]} />
        <meshStandardMaterial color="#c9a6ff" metalness={0.6} roughness={0.2} />
      </mesh>
    </group>
  )
}

export function PlayButton() {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.6, 0.6, 0.18, 48]} />
        <meshStandardMaterial color={LEMON} roughness={0.3} />
      </mesh>
      <mesh position={[0.06, 0.12, 0]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.06, 3]} />
        <meshStandardMaterial color={CHAR} />
      </mesh>
    </group>
  )
}

export function Keyframe({ color = LEMON }) {
  return (
    <mesh>
      <octahedronGeometry args={[0.32, 0]} />
      <meshStandardMaterial color={color} metalness={0.3} roughness={0.25} flatShading />
    </mesh>
  )
}

// A strip of film with sprocket holes.
export function FilmStrip() {
  const frames = [0, 1, 2, 3]
  return (
    <group>
      <mesh>
        <boxGeometry args={[2.4, 0.7, 0.04]} />
        <meshStandardMaterial color="#121212" roughness={0.6} />
      </mesh>
      {frames.map((i) => (
        <mesh key={i} position={[-0.9 + i * 0.6, 0, 0.025]}>
          <boxGeometry args={[0.5, 0.4, 0.01]} />
          <meshStandardMaterial color={i % 2 ? LAV : '#e7d6ff'} emissive={i % 2 ? LAV : '#b08cff'} emissiveIntensity={0.35} />
        </mesh>
      ))}
      {[-1, 1].map((s) =>
        [...Array(10)].map((_, k) => (
          <mesh key={s + '-' + k} position={[-1.08 + k * 0.24, s * 0.29, 0.025]}>
            <boxGeometry args={[0.1, 0.06, 0.01]} />
            <meshStandardMaterial color="#e5e5e0" />
          </mesh>
        )),
      )}
    </group>
  )
}

// Coding props: a floating code-editor window and a "</>" symbol.
export function CodeWindow() {
  const lines = [
    [0, 0.9, LAV], [0.2, 0.6, LEMON], [0.2, 1.1, '#d9d9d2'], [0.4, 0.7, LAV],
    [0.4, 0.5, LEMON], [0.2, 0.9, '#d9d9d2'], [0, 0.4, LAV],
  ]
  return (
    <group>
      <mesh>
        <boxGeometry args={[2.1, 1.5, 0.08]} />
        <meshStandardMaterial color="#141418" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.66, 0.045]}>
        <boxGeometry args={[2.1, 0.18, 0.01]} />
        <meshStandardMaterial color="#26262c" />
      </mesh>
      {['#ff5f57', LEMON, LAV].map((c, i) => (
        <mesh key={c} position={[-0.92 + i * 0.13, 0.66, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.01, 16]} />
          <meshBasicMaterial color={c} />
        </mesh>
      ))}
      {lines.map(([indent, len, c], i) => (
        <mesh key={i} position={[-0.85 + indent + len / 2, 0.42 - i * 0.16, 0.05]}>
          <boxGeometry args={[len, 0.07, 0.01]} />
          <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} />
        </mesh>
      ))}
      {/* blinking cursor */}
      <Cursor />
    </group>
  )
}

function Cursor() {
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.visible = Math.sin(state.clock.elapsedTime * 6) > 0 })
  return (
    <mesh ref={ref} position={[-0.38, -0.54, 0.05]}>
      <boxGeometry args={[0.04, 0.12, 0.01]} />
      <meshBasicMaterial color={LEMON} />
    </mesh>
  )
}

export function CodeTag() {
  const bar = (x, y, rz, c) => (
    <mesh position={[x, y, 0]} rotation={[0, 0, rz]}>
      <boxGeometry args={[0.12, 0.62, 0.12]} />
      <meshStandardMaterial color={c} metalness={0.3} roughness={0.25} />
    </mesh>
  )
  return (
    <group>
      {bar(-0.62, 0.2, -0.85, LAV)}
      {bar(-0.62, -0.2, 0.85, LAV)}
      {bar(0, 0, -0.35, LEMON)}
      {bar(0.62, 0.2, 0.85, LAV)}
      {bar(0.62, -0.2, -0.85, LAV)}
    </group>
  )
}

export function Braces() {
  // a simple "{ }" from torus arcs
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.35, 0, 0]} scale={[s, 1, 1]}>
          <mesh position={[0, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.25, 0.05, 10, 24, Math.PI]} />
            <meshStandardMaterial color={LEMON} />
          </mesh>
          <mesh position={[0, -0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.25, 0.05, 10, 24, Math.PI]} />
            <meshStandardMaterial color={LEMON} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// Wraps a prop so it bobs, spins slowly and leans towards the pointer.
export function Floating({ children, position, rotation = [0, 0, 0], scale = 1, speed = 1, spin = 0.2 }) {
  const ref = useRef()
  const seed = useMemo(() => position[0] * 3.1 + position[1] * 1.7, [position])
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + seed
    const g = ref.current
    if (!g) return
    g.position.y = position[1] + Math.sin(t) * 0.18
    g.position.x = position[0] + state.pointer.x * 0.25 * (position[2] + 3) * 0.2
    g.rotation.x = rotation[0] + Math.sin(t * 0.7) * 0.15 + state.pointer.y * 0.15
    g.rotation.y = rotation[1] + Math.sin(t * 0.5) * spin * 2
    g.rotation.z = rotation[2] + Math.cos(t * 0.6) * 0.08
  })
  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      {children}
    </group>
  )
}

export function Stars({ count = 900 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3)
    let s = 42
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < count; i++) p.set([(r() - 0.5) * 30, (r() - 0.5) * 20, -4 - r() * 12], i * 3)
    return p
  }, [count])
  useFrame((_, d) => { if (ref.current) ref.current.rotation.z += d * 0.004 })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#ffffff" transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  )
}

