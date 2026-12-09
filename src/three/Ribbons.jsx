import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Silky flowing ribbons, like fabric waves in lemon and lavender.
const vert = /* glsl */ `
uniform float uTime;
uniform float uPhase;
uniform float uAmp;
varying vec2 vUv;
varying float vShade;
float wave(vec2 p){
  return sin(p.x * 0.55 + uTime * 0.6 + uPhase) * uAmp
       + sin(p.x * 1.3 - uTime * 0.4 + uPhase * 2.0) * uAmp * 0.35;
}
void main(){
  vUv = uv;
  vec3 p = position;
  float twist = sin(p.x * 0.35 + uTime * 0.3 + uPhase) * 1.2;
  float y = p.y * cos(twist);
  float z = p.y * sin(twist);
  float w = wave(p.xy);
  vec3 pos = vec3(p.x, y + w, z + w * 0.4);
  // fake lighting from how much the ribbon faces the camera
  vShade = 0.55 + 0.45 * abs(cos(twist)) ;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`
const frag = /* glsl */ `
uniform vec3 uA;
uniform vec3 uB;
uniform float uOpacity;
varying vec2 vUv;
varying float vShade;
void main(){
  vec3 col = mix(uA, uB, smoothstep(0.0, 1.0, vUv.x));
  float silk = 0.85 + 0.15 * sin(vUv.y * 3.14159);
  float sheen = pow(vShade, 6.0) * 0.35;
  col = col * (0.7 + 0.3 * vShade) * silk + sheen;
  float edge = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
  float fadeX = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
  gl_FragColor = vec4(col, uOpacity * edge * fadeX);
}
`

function Ribbon({ a, b, phase, y, z, width = 1.1, amp = 0.55, opacity = 0.92 }) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPhase: { value: phase },
      uAmp: { value: amp },
      uA: { value: new THREE.Color(a) },
      uB: { value: new THREE.Color(b) },
      uOpacity: { value: opacity },
    }),
    [a, b, phase, amp, opacity],
  )
  useFrame((_, d) => { uniforms.uTime.value += d })
  return (
    <mesh position={[0, y, z]} rotation={[0, 0, 0.12]}>
      <planeGeometry args={[18, width, 220, 12]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  )
}

export default function Ribbons({ offset = 0 }) {
  const group = useRef()
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.08, 0.04)
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.1, 0.04)
  })
  return (
    <group ref={group} position={[0, offset, 0]}>
      <Ribbon a="#e7d6ff" b="#A66BFF" phase={0} y={-1.3} z={-2.4} width={1.5} />
      <Ribbon a="#fff7a8" b="#FFF21A" phase={1.7} y={-2.1} z={-1.6} width={1.0} />
      <Ribbon a="#A66BFF" b="#c9a6ff" phase={3.1} y={-2.9} z={-2.0} width={1.2} opacity={0.85} />
    </group>
  )
}
