import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { simplexNoise } from './noise.glsl.js'
import { scrollState } from '../hooks/scrollState'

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
uniform float uDim;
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
  col = mix(uCharcoal, col, uDim);
  gl_FragColor = vec4(col, 1.0);
}
`

export default function FluidBlob({ detail = 96, reduced = false, mobile = false }) {
  const mesh = useRef()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.32 },
      uFreq: { value: 1.4 },
      uMix: { value: 0.3 },
      uDim: { value: 1 },
      uLemon: { value: new THREE.Color('#FFF21A') },
      uLavender: { value: new THREE.Color('#A66BFF') },
      uCharcoal: { value: new THREE.Color('#171717') },
    }),
    [],
  )

  useFrame((state, delta) => {
    const p = scrollState.progress
    const v = Math.min(Math.abs(scrollState.velocity) * 0.01, 0.35)
    const u = uniforms
    if (!reduced) u.uTime.value += delta * (1 + v * 6)
    u.uAmp.value = THREE.MathUtils.lerp(u.uAmp.value, 0.28 + v + Math.sin(p * Math.PI) * 0.12, 0.06)
    u.uMix.value = THREE.MathUtils.lerp(u.uMix.value, p, 0.05)
    // Full strength in the hero, softer behind content so text stays readable.
    const dim = p < 0.04 ? 1 : 0.5
    u.uDim.value = THREE.MathUtils.lerp(u.uDim.value, dim, 0.04)

    const m = mesh.current
    if (!m) return
    // Glide across the screen as the page scrolls, like a camera move.
    const tx = p < 0.04 ? 0 : Math.sin(p * Math.PI * 2.0) * (mobile ? 1.1 : 2.2)
    const ty = -p * 0.6 + Math.cos(p * Math.PI * 3.0) * 0.25
    const ts = (mobile ? 0.75 : 1.0) * (1.0 - Math.sin(p * Math.PI) * 0.35)
    m.position.x = THREE.MathUtils.lerp(m.position.x, tx + state.pointer.x * 0.25, 0.05)
    m.position.y = THREE.MathUtils.lerp(m.position.y, ty + state.pointer.y * 0.2, 0.05)
    m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, ts, 0.05))
    m.rotation.y += delta * 0.12
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, p * Math.PI * 1.5, 0.05)
  })

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.35, detail]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  )
}
