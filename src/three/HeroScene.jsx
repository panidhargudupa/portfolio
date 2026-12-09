import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import FluidBlob from './FluidBlob'
import Ribbons from './Ribbons'
import { useInView } from '../hooks/useInView'

// Hero backdrop: silk ribbons + a glossy liquid "product" blob on the right.
export default function HeroScene({ mobile, reduced }) {
  const ref = useRef()
  const inView = useInView(ref, '0px')
  return (
    <div className="hero-scene" ref={ref} aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
        frameloop={inView && !reduced ? 'always' : 'demand'}
      >
        <Ribbons offset={mobile ? 3.3 : 0} />
        <FluidBlob
          detail={mobile ? 40 : 72}
          reduced={reduced}
          position={mobile ? [0.9, 1.6, 0] : [2.3, -0.1, 0]}
          scale={mobile ? 0.75 : 1.05}
        />
      </Canvas>
    </div>
  )
}
