'use client'

import { useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'

export default function SceneLighting() {
  const { viewport } = useThree()
  const isDesktop = viewport.width > 7
  const xOffset = isDesktop ? viewport.width * 0.22 : 0

  return (
    <>
      {/* ─── Base Ambient Fill ─── */}
      <ambientLight intensity={0.3} color="#0d1424" />

      {/* ─── Strong Key Light (Front Right) ─── */}
      {/* Dramatically highlights the front and right side of the cup and the sleeve logo */}
      <spotLight
        position={[xOffset + 4, 7, 5]}
        intensity={3.5}
        angle={0.4}
        penumbra={0.6}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-bias={-0.0005}
      />

      {/* ─── Cinematic Rim Light (Back Left) ─── */}
      {/* Creates a sharp, cool highlight on the edge of the cup to separate it from the dark background */}
      <pointLight
        position={[xOffset - 4, 3, -3]}
        intensity={4}
        color="#88bbff"
        distance={8}
        decay={2}
      />

      {/* ─── Neon Cast Glow (Back Right) ─── */}
      {/* Warm orange/red glow cast from the neon sign onto the right rim of the cup */}
      <pointLight
        position={[xOffset - 1, 2.5, -2]}
        intensity={3}
        color="#ff4400"
        distance={6}
        decay={1.5}
      />

      {/* ─── Backdrop Separation Light (Pointing at the wall behind the cup) ─── */}
      {/* Creates a soft halo of light on the window frame behind the cup to increase contrast */}
      <spotLight
        position={[xOffset, 1, 0]}
        target-position={[xOffset, 2, -4]}
        intensity={1.5}
        angle={1.2}
        penumbra={1}
        color="#ffecd6"
        distance={10}
        decay={1.5}
      />

      {/* HDRI environment for physically accurate reflections on the glossy table and cup */}
      <Environment preset="city" environmentIntensity={0.25} resolution={64} />
    </>
  )
}
