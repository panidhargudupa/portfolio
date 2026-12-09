import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import { Braces, Clapperboard, CodeTag, CodeWindow, FilmReel, FilmStrip, Floating, Keyframe, PlayButton } from './EditorProps'
import { useInView } from '../hooks/useInView'

// Hero backdrop: deep-space stars with editing props floating around the headline.
export default function HeroScene({ mobile, reduced }) {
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

        {m ? (
          <>
            {/* phone: props live in the band above the headline and below the buttons, never over text */}
            <Floating position={[-1.6, 3.55, -1.5]} rotation={[0.2, 0.5, -0.15]} scale={0.42} speed={0.8}><Clapperboard /></Floating>
            <Floating position={[1.65, 3.6, -2]} rotation={[0.4, -0.4, 0]} scale={0.42} speed={0.6} spin={0.5}><FilmReel /></Floating>
            <Floating position={[0.05, 3.95, -3]} speed={1.3} spin={1}><Keyframe /></Floating>
            <Floating position={[-1.45, -3.75, -1]} rotation={[1.35, -0.2, 0]} scale={0.36} speed={1}><PlayButton /></Floating>
            <Floating position={[-0.15, -4.0, -1.5]} rotation={[0.2, 0.3, 0]} scale={0.34} speed={1.1} spin={0.6}><CodeTag /></Floating>
            <Floating position={[1.15, -3.7, -1]} rotation={[0.15, -0.45, 0.05]} scale={0.42} speed={0.7} spin={0.25}><CodeWindow /></Floating>
          </>
        ) : (
          <>
            <Floating position={[-4.3, 1.9, -1]} rotation={[0.2, 0.5, -0.15]} scale={0.95} speed={0.8}><Clapperboard /></Floating>
            <Floating position={[4.4, 1.9, -1.5]} rotation={[0.4, -0.4, 0]} scale={1} speed={0.6} spin={0.5}><FilmReel /></Floating>
            {/* editing side: left; coding side: bottom right */}
            <Floating position={[4.2, -2.0, 0]} rotation={[0.15, -0.45, 0.05]} scale={0.95} speed={0.7} spin={0.25}><CodeWindow /></Floating>
            <Floating position={[2.3, -3.2, -0.5]} rotation={[0.2, 0.3, 0]} scale={0.6} speed={1.1} spin={0.6}><CodeTag /></Floating>
            <Floating position={[5.3, -0.9, -2]} rotation={[0.1, -0.3, 0]} scale={0.7} speed={0.9} spin={0.7}><Braces /></Floating>
            <Floating position={[-2.6, -3.2, -1]} rotation={[1.35, -0.2, 0]} scale={0.6} speed={1}><PlayButton /></Floating>
            <Floating position={[-4.3, -2.2, -2]} rotation={[0.1, 0.6, 0.35]} scale={0.85} speed={0.7}><FilmStrip /></Floating>
            <Floating position={[-2.6, 3.2, -3]} speed={1.3} spin={1}><Keyframe /></Floating>
            <Floating position={[2.7, 3.3, -3]} speed={1.1} spin={1}><Keyframe color="#A66BFF" /></Floating>
            <Floating position={[0.4, -3.4, -3]} speed={0.9} spin={1}><Keyframe /></Floating>
          </>
        )}
      </Canvas>
    </div>
  )
}
