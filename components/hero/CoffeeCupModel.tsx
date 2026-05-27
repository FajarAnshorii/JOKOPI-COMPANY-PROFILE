'use client'

import { useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'

export default function CoffeeCupModel() {
  const cupRef = useRef<THREE.Group>(null!)

  // Load logo texture for the sleeve
  const logoTexture = useLoader(THREE.TextureLoader, '/images/jokopi-logo.png')

  // Gentle idle animation — slow float + very subtle rotation
  useFrame((state) => {
    if (!cupRef.current) return
    const t = state.clock.elapsedTime
    cupRef.current.position.y = Math.sin(t * 0.8) * 0.06
    cupRef.current.rotation.y = Math.sin(t * 0.3) * 0.04
  })

  return (
    <group ref={cupRef} position={[0, -0.2, 0]} scale={0.8}>
      {/* ─── Cup Body (Matte white paper takeaway cup) ─── */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.05, 4.0, 48, 1, false]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#0a0a0a"
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>

      {/* ─── Cup Bottom (Sealed base) ─── */}
      <mesh position={[0, -2.0, 0]} rotation={[Math.PI, 0, 0]}>
        <circleGeometry args={[1.05, 48]} />
        <meshStandardMaterial
          color="#f0ebe3"
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* ─── Coffee Liquid Surface (visible from top) ─── */}
      <mesh position={[0, 1.6, 0]}>
        <circleGeometry args={[1.42, 48]} />
        <meshStandardMaterial
          color="#5a3825"
          roughness={0.08}
          metalness={0.05}
        />
      </mesh>

      {/* ─── Cardboard Sleeve (Kraft paper with Jokopi branding) ─── */}
      <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.46, 1.32, 1.6, 48, 1, false]} />
        <meshStandardMaterial
          color="#e6d1ba" // Brighter beige for sleeve
          roughness={0.6}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* ─── Brand Logo Badge on sleeve front ─── */}
      <mesh position={[0, -0.3, 1.4]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.9, 0.9]} />
        <meshStandardMaterial
          map={logoTexture}
          transparent
          roughness={0.6}
          metalness={0}
        />
      </mesh>

      {/* ─── Lid Base Ring (Glossy black plastic) ─── */}
      <mesh position={[0, 2.05, 0]} castShadow>
        <cylinderGeometry args={[1.58, 1.58, 0.12, 48]} />
        <meshPhysicalMaterial
          color="#1a1a1a"
          roughness={0.12}
          metalness={0.15}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* ─── Lid Dome (Slightly sloped contour) ─── */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[1.38, 1.56, 0.22, 48]} />
        <meshPhysicalMaterial
          color="#1a1a1a"
          roughness={0.12}
          metalness={0.15}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* ─── Lid Top Flat ─── */}
      <mesh position={[0, 2.32, 0]}>
        <cylinderGeometry args={[1.38, 1.38, 0.06, 48]} />
        <meshPhysicalMaterial
          color="#1a1a1a"
          roughness={0.12}
          metalness={0.15}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* ─── Lid Mouth Opening (Small recessed detail) ─── */}
      <mesh position={[0.3, 2.32, 1.1]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[0.5, 0.08, 0.3]} />
        <meshStandardMaterial
          color="#0d0d0d"
          roughness={0.3}
          metalness={0.05}
        />
      </mesh>

      {/* ─── Lip Rim (Torus ring at the cup top edge) ─── */}
      <mesh position={[0, 1.98, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.52, 0.04, 12, 64]} />
        <meshStandardMaterial
          color="#ebe5da"
          roughness={0.8}
          metalness={0}
        />
      </mesh>

      {/* ─── Realistic Premium Straw ─── */}
      <mesh position={[0.3, 3.2, 1.1]} rotation={[-0.2, 0, 0.05]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 2.5, 32]} />
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
    </group>
  )
}
