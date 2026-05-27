'use client'

import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, PresentationControls, Preload } from '@react-three/drei'
import { Loader2 } from 'lucide-react'
import SceneLighting from './SceneLighting'
import CoffeeCupModel from './CoffeeCupModel'
import FloatingBeans from './FloatingBeans'
import CafeEnvironment from './CafeEnvironment'

import { useThree } from '@react-three/fiber'

function SceneLayout() {
  const { viewport } = useThree()
  // Shift the cup to the right side if on desktop, keep it centered on mobile
  const isDesktop = viewport.width > 7
  const xOffset = isDesktop ? viewport.width * 0.22 : 0

  return (
    <group position={[xOffset, 0, 0]}>
      <PresentationControls
        global
        rotation={[0.05, 0.1, 0]}
        polar={[-0.15, 0.25]}
        azimuth={[-0.5, 0.5]}
        speed={0.5}
        zoom={1}
      >
        <CoffeeCupModel />
        <FloatingBeans />
      </PresentationControls>

      <ContactShadows
        position={[0, -1.78, 0]}
        opacity={0.8}
        scale={10}
        blur={2.5}
        far={4}
        color="#000000"
        resolution={256}
        frames={1} // Bake the shadow once since it's blurred anyway
      />
    </group>
  )
}

function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060505]">
      <Loader2 size={28} className="text-coffee-brown animate-spin mb-2" />
      <p className="text-sm text-coffee-brown/70 font-medium tracking-wide">
        Loading 3D Scene...
      </p>
    </div>
  )
}

export default function HeroCanvas() {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    // Graceful fallback if WebGL fails
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#060505]">
        <div className="text-center p-8">
          <p className="text-coffee-brown text-4xl mb-2">☕</p>
          <p className="text-coffee-charcoal text-sm font-medium">
            Jokopi Coffee Experience
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          camera={{
            position: [0, 1.0, 7.2],
            fov: 38,
            near: 0.1,
            far: 100,
          }}
          shadows
          dpr={[1, 1.5]} // Cap dpr to 1.5 to save massive GPU overhead on 4K/Retina displays
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: 3, // ACESFilmicToneMapping
            toneMappingExposure: 1.1,
          }}
          onCreated={(state) => {
            state.gl.setClearColor('#060505', 1)
          }}
          onError={() => setHasError(true)}
          style={{ touchAction: 'none' }}
        >
          {/* Lighting */}
          <SceneLighting />

          {/* Static Cafe Background Environment (Spans full width) */}
          <CafeEnvironment />

          {/* Dynamic layout for the 3D cup and shadows */}
          <SceneLayout />

          {/* Preload all assets */}
          <Preload all />
        </Canvas>
      </Suspense>
    </div>
  )
}
