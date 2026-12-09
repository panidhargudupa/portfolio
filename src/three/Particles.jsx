import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { scrollState } from '../hooks/scrollState'

export default function Particles({ count = 600 }) {
  const ref = useRef()
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const lemon = [1, 0.949, 0.102]
    const lav = [0.651, 0.42, 1]
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6
      const t = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos.set([r * Math.sin(ph) * Math.cos(t), r * Math.sin(ph) * Math.sin(t), r * Math.cos(ph) - 2], i * 3)
      col.set(Math.random() > 0.5 ? lemon : lav, i * 3)
    }
    return [pos, col]
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.02
    ref.current.rotation.x = scrollState.progress * 0.8
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.7} depthWrite={false} sizeAttenuation />
    </points>
  )
}
