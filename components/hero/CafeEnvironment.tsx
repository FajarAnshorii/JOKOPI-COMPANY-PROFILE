'use client'

import { useThree, useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

export default function CafeEnvironment() {
  const { viewport } = useThree()
  const isMobile = viewport.width < 7
  
  // Align neon sign with the cup's offset
  const xOffset = isMobile ? 0 : viewport.width * 0.22

  // Bokeh Particles logic
  const particlesCount = isMobile ? 40 : 100
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3)
    for (let i = 0; i < particlesCount; i++) {
      // Scatter behind the window across the whole screen
      positions[i * 3 + 0] = (Math.random() - 0.5) * 40 // X: -20 to 20
      positions[i * 3 + 1] = Math.random() * 10 - 2 // Y: -2 to 8
      positions[i * 3 + 2] = -5 - Math.random() * 20 // Z: -5 to -25
    }
    return positions
  }, [particlesCount])

  const particlesColor = useMemo(() => {
    const colors = new Float32Array(particlesCount * 3)
    const colorChoices = [
      new THREE.Color('#ff5500'), // Warm orange/red
      new THREE.Color('#ffaa00'), // Amber
      new THREE.Color('#3388ff'), // Cool blue
      new THREE.Color('#ffffff'), // White
    ]
    for (let i = 0; i < particlesCount; i++) {
      const color = colorChoices[Math.floor(Math.random() * colorChoices.length)]
      colors[i * 3 + 0] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }
    return colors
  }, [particlesCount])

  const pointsRef = useRef<THREE.Points>(null!)

  useFrame((state) => {
    if (pointsRef.current) {
      // Very slow drift for bokeh
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.2
      pointsRef.current.position.x = Math.cos(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* ─── Ground / Dark Polished Table ─── */}
      <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 20]} />
        <meshStandardMaterial 
          color="#0f0d0c" // Very dark warm grey
          roughness={0.15} // Glossy
          metalness={0.6} // Metallic reflection for neon
        />
      </mesh>

      {/* ─── Window Framing (Mullions) ─── */}
      {/* Main horizontal bar */}
      <mesh position={[0, 2, -4]} receiveShadow>
        <boxGeometry args={[40, 0.2, 0.2]} />
        <meshStandardMaterial color="#111111" roughness={0.8} metalness={0.8} />
      </mesh>
      
      {/* Vertical bars */}
      <mesh position={[-8, 2, -4]} receiveShadow>
        <boxGeometry args={[0.2, 10, 0.2]} />
        <meshStandardMaterial color="#111111" roughness={0.8} metalness={0.8} />
      </mesh>
      <mesh position={[-2, 2, -4]} receiveShadow>
        <boxGeometry args={[0.2, 10, 0.2]} />
        <meshStandardMaterial color="#111111" roughness={0.8} metalness={0.8} />
      </mesh>
      <mesh position={[4, 2, -4]} receiveShadow>
        <boxGeometry args={[0.2, 10, 0.2]} />
        <meshStandardMaterial color="#111111" roughness={0.8} metalness={0.8} />
      </mesh>
      <mesh position={[10, 2, -4]} receiveShadow>
        <boxGeometry args={[0.2, 10, 0.2]} />
        <meshStandardMaterial color="#111111" roughness={0.8} metalness={0.8} />
      </mesh>

      {/* ─── Glass Pane (Subtle Reflection) ─── */}
      <mesh position={[0, 2, -4.1]} receiveShadow>
        <planeGeometry args={[40, 10]} />
        <meshPhysicalMaterial 
          color="#000000"
          transmission={0.9}
          opacity={0.2}
          transparent
          roughness={0.1}
          metalness={0.9}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* ─── Neon Coffee Signage (Emissive Glow) ─── */}
      <group position={[xOffset - 1.5, 3, -3.5]} rotation={[0, 0.1, 0]}>
        {/* Abstract Coffee Cup Neon Shape */}
        <mesh>
          <torusGeometry args={[0.8, 0.04, 16, 64, Math.PI]} />
          <meshStandardMaterial 
            color="#ff3300"
            emissive="#ff2200"
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI]}>
          <cylinderGeometry args={[0.8, 0.6, 1.2, 32, 1, true, 0, Math.PI]} />
          <meshStandardMaterial 
            color="#ff3300"
            emissive="#ff2200"
            emissiveIntensity={2}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ─── City Bokeh Particles ─── */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlesPosition, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particlesColor, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.6}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          map={createCircleTexture()}
        />
      </points>

    </group>
  )
}

// Helper to create a soft circular texture for bokeh
function createCircleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const context = canvas.getContext('2d')!
  
  // Soft radial gradient for glowing bokeh effect
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)')
  gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.2)')
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
  
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  
  const texture = new THREE.CanvasTexture(canvas)
  return texture
}
