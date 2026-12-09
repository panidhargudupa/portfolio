import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import { Clapperboard, FilmReel, FilmStrip, Floating, Keyframe, PlayButton, Stars } from './EditorProps'
import { useInView } from '../hooks/useInView'

// Hero backdrop: deep-space stars with editing props floating around the headline.
export default function HeroScene({ mobile, reduced, theme }) {
  const ref = useRef()
  const inView = useInView(ref, '0px')
  const m = mobile
  return (
    <div className="hero-scene" ref={ref} aria-hidden="true">
      <Canvas
        dpr={m ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, m ? 11 : 8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={inView && !reduced ? 'always' : 'demand'}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 6]} intensity={1.6} />
        <pointLight position={[-6, 2, 3]} intensity={30} color="#A66BFF" />
        <pointLight position={[6, -3, 3]} intensity={25} color="#FFF21A" />
        {theme !== 'light' && <Stars count={m ? 450 : 900} />}

        <Floating position={m ? [-1.4, 3.2, -1] : [-4.3, 1.9, -1]} rotation={[0.2, 0.5, -0.15]} scale={m ? 0.7 : 0.95} speed={0.8}>
          <Clapperboard />
        </Floating>
        <Floating position={m ? [1.6, 3.4, -2] : [4.4, 1.9, -1.5]} rotation={[0.4, -0.4, 0]} scale={m ? 0.7 : 1} speed={0.6} spin={0.5}>
          <FilmReel />
        </Floating>
        <Floating position={m ? [1.5, -3.4, 0] : [4.2, -2.1, 0]} rotation={[1.35, -0.2, 0]} scale={m ? 0.65 : 0.9} speed={1}>
          <PlayButton />
        </Floating>
        <Floating position={m ? [-1.5, -3.6, -2] : [-4.3, -2.2, -2]} rotation={[0.1, 0.6, 0.35]} scale={m ? 0.55 : 0.85} speed={0.7}>
          <FilmStrip />
        </Floating>
        <Floating position={m ? [0, 4.3, -3] : [-2.6, 3.2, -3]} speed={1.3} spin={1}><Keyframe /></Floating>
        <Floating position={m ? [-2, -2.2, -3] : [2.7, 3.3, -3]} speed={1.1} spin={1}><Keyframe color="#A66BFF" /></Floating>
        {!m && <Floating position={[0.4, -3.4, -3]} speed={0.9} spin={1}><Keyframe /></Floating>}
      </Canvas>
    </div>
  )
}
