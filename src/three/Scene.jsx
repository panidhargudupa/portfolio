import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import FluidBlob from './FluidBlob'
import Particles from './Particles'

// Fixed, full-screen WebGL background. Pauses rendering when the tab is hidden.
export default function Scene({ mobile, reduced }) {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, mobile ? 6.2 : 5], fov: 45 }}
        gl={{ antialias: !mobile, powerPreference: 'high-performance', alpha: true }}
        frameloop={visible ? 'always' : 'never'}
      >
        <FluidBlob detail={mobile ? 40 : 72} reduced={reduced} mobile={mobile} />
        <Particles count={mobile ? 250 : 600} />
      </Canvas>
    </div>
  )
}
