import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { simplexNoise } from './noise.glsl.js'

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
${simplexNoise}

float field(vec3 p){
  return snoise(p * uFreq + vec3(uTime * 0.25)) * 0.65
       + snoise(p * uFreq * 2.1 - vec3(uTime * 0.18)) * 0.35;
}

void main(){
  vec3 p = position;
  float n = field(normalize(p));
  vec3 displaced = p + normal * n * uAmp;

  // Recompute normal from neighbouring displaced points for nice liquid lighting.
  vec3 tangent = normalize(cross(normal, vec3(0.0, 1.0, 0.001)));
  vec3 bitangent = normalize(cross(normal, tangent));
  float e = 0.02;
  vec3 pa = p + tangent * e;
  vec3 pb = p + bitangent * e;
  vec3 da = pa + normalize(pa) * field(normalize(pa)) * uAmp;
  vec3 db = pb + normalize(pb) * field(normalize(pb)) * uAmp;
  vec3 newNormal = normalize(cross(da - displaced, db - displaced));
  if (dot(newNormal, normal) < 0.0) newNormal = -newNormal;

  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vNormal = normalize(normalMatrix * newNormal);
  vView = normalize(-mv.xyz);
  vNoise = n;
  gl_Position = projectionMatrix * mv;
}
`

const fragmentShader = /* glsl */ `
uniform vec3 uLemon;
uniform vec3 uLavender;
uniform vec3 uCharcoal;
uniform float uMix;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;

void main(){
  float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.2);
  float band = smoothstep(-0.6, 0.8, vNoise + (uMix - 0.5));
  vec3 base = mix(uLavender, uLemon, band);
  vec3 col = mix(uCharcoal, base, 0.35 + fres * 0.9);
  // soft specular highlight
  vec3 light = normalize(vec3(0.4, 0.8, 0.6));
  float spec = pow(max(dot(reflect(-light, vNormal), vView), 0.0), 24.0);
  col += spec * 0.55;
  col += fres * mix(uLemon, uLavender, uMix) * 0.35;
  gl_FragColor = vec4(col, 1.0);
}
`

export default function FluidBlob({ detail = 96, reduced = false, position = [0, 0, 0], scale = 1 }) {
  const mesh = useRef()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.32 },
      uFreq: { value: 1.4 },
      uMix: { value: 0.3 },
      uLemon: { value: new THREE.Color('#FFF21A') },
      uLavender: { value: new THREE.Color('#A66BFF') },
      uCharcoal: { value: new THREE.Color('#171717') },
    }),
    [],
  )

  useFrame((state, delta) => {
    const u = uniforms
    if (!reduced) u.uTime.value += delta
    u.uMix.value = 0.35 + Math.sin(u.uTime.value * 0.3) * 0.25
    const m = mesh.current
    if (!m) return
    m.position.x = THREE.MathUtils.lerp(m.position.x, position[0] + state.pointer.x * 0.2, 0.05)
    m.position.y = THREE.MathUtils.lerp(m.position.y, position[1] + state.pointer.y * 0.15 + Math.sin(u.uTime.value * 0.8) * 0.08, 0.05)
    m.rotation.y += delta * 0.15
  })

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <icosahedronGeometry args={[1.35, detail]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  )
}
