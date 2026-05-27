'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/** A single procedural coffee bean mesh */
function CoffeeBean({
  position,
  scale = 1,
  rotation,
}: {
  position: [number, number, number]
  scale?: number
  rotation?: [number, number, number]
}) {
  const beanRef = useRef<THREE.Group>(null!)

  // Very gentle self-rotation
  useFrame(() => {
    if (!beanRef.current) return
    beanRef.current.rotation.y += 0.002
    beanRef.current.rotation.x += 0.001
  })

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.3}
      floatIntensity={0.4}
      floatingRange={[-0.05, 0.05]}
    >
      <group
        ref={beanRef}
        position={position}
        scale={scale}
        rotation={rotation || [0, 0, 0]}
      >
        {/* Left half of bean */}
        <mesh position={[-0.06, 0, 0]} castShadow>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial
            color="#3d2314"
            roughness={0.35}
            metalness={0.05}
          />
        </mesh>

        {/* Right half of bean */}
        <mesh position={[0.06, 0, 0]} castShadow>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial
            color="#3d2314"
            roughness={0.35}
            metalness={0.05}
          />
        </mesh>

        {/* Center crease line */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.35, 6]} />
          <meshBasicMaterial color="#1a0d06" />
        </mesh>
      </group>
    </Float>
  )
}

/** 4 well-placed floating coffee beans around the cup */
export default function FloatingBeans() {
  return (
    <group>
      {/* Upper-right — near the cup but not blocking */}
      <CoffeeBean
        position={[2.0, 1.4, -0.5]}
        scale={1.1}
        rotation={[0.4, 0.8, 0.2]}
      />

      {/* Lower-left — anchoring the composition */}
      <CoffeeBean
        position={[-1.8, -1.5, 0.3]}
        scale={0.9}
        rotation={[-0.3, 1.2, 0.5]}
      />

      {/* Upper-left — small, subtle */}
      <CoffeeBean
        position={[-1.5, 1.8, -1.0]}
        scale={0.7}
        rotation={[0.6, 0.3, -0.4]}
      />

      {/* Lower-right — medium size, adds balance */}
      <CoffeeBean
        position={[1.6, -1.2, -0.8]}
        scale={0.85}
        rotation={[-0.5, 0.6, 0.3]}
      />
    </group>
  )
}
