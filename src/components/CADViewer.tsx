import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Grid, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Sheet metal part geometry with bends
function SheetMetalPart({ highlightedBend }: { highlightedBend: number | null }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  // Material for the main part
  const metalMaterial = new THREE.MeshStandardMaterial({
    color: '#4a5568',
    metalness: 0.8,
    roughness: 0.3,
  });

  // Highlighted material for bend zones
  const highlightMaterial = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    metalness: 0.9,
    roughness: 0.2,
    emissive: '#0891b2',
    emissiveIntensity: 0.3,
  });

  return (
    <group ref={groupRef} position={[0, 0.5, 0]}>
      {/* Base plate */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 0.08, 2.5]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>

      {/* Bend 1 - Left flange */}
      <group position={[-2, 0.6, 0]} rotation={[0, 0, Math.PI / 2.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.08, 2.5]} />
          <primitive object={highlightedBend === 0 ? highlightMaterial : metalMaterial} />
        </mesh>
        {highlightedBend === 0 && (
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[1.25, 0.02, 2.55]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
          </mesh>
        )}
      </group>

      {/* Bend 2 - Right flange */}
      <group position={[2, 0.6, 0]} rotation={[0, 0, -Math.PI / 2.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.08, 2.5]} />
          <primitive object={highlightedBend === 1 ? highlightMaterial : metalMaterial} />
        </mesh>
        {highlightedBend === 1 && (
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[1.25, 0.02, 2.55]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
          </mesh>
        )}
      </group>

      {/* Bend 3 - Back flange */}
      <group position={[0, 0.5, -1.25]} rotation={[Math.PI / 3, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4, 0.08, 1]} />
          <primitive object={highlightedBend === 2 ? highlightMaterial : metalMaterial} />
        </mesh>
        {highlightedBend === 2 && (
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[4.05, 0.02, 1.05]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
          </mesh>
        )}
      </group>

      {/* Bend 4 - Front lip */}
      <group position={[0, 0.3, 1.25]} rotation={[-Math.PI / 4, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.08, 0.6]} />
          <primitive object={highlightedBend === 3 ? highlightMaterial : metalMaterial} />
        </mesh>
        {highlightedBend === 3 && (
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[3.55, 0.02, 0.65]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
          </mesh>
        )}
      </group>

      {/* Cutout holes */}
      {[[-1.2, 0], [0, 0], [1.2, 0]].map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.06, pos[1]]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, 0.2, 32]} />
          <meshStandardMaterial color="#1a1f2e" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

// Grid floor
function FloorGrid() {
  return (
    <Grid
      position={[0, -0.5, 0]}
      args={[20, 20]}
      cellSize={0.5}
      cellThickness={0.5}
      cellColor="#1e3a5f"
      sectionSize={2}
      sectionThickness={1}
      sectionColor="#0891b2"
      fadeDistance={15}
      fadeStrength={1}
      infiniteGrid
    />
  );
}

// Camera controls wrapper
function CameraController() {
  const { camera } = useThree();
  
  return (
    <>
      <PerspectiveCamera makeDefault position={[6, 4, 6]} fov={45} />
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={15}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}

interface CADViewerProps {
  highlightedBend: number | null;
  onBendClick?: (bendIndex: number) => void;
}

export function CADViewer({ highlightedBend }: CADViewerProps) {
  return (
    <div className="w-full h-full relative">
      {/* Scanline overlay effect */}
      <div className="absolute inset-0 scanlines z-10 pointer-events-none" />
      
      {/* Corner decorations */}
      <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-primary/50 z-10" />
      <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-primary/50 z-10" />
      <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-primary/50 z-10" />
      <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-primary/50 z-10" />

      <Canvas shadows className="bg-transparent">
        <Suspense fallback={null}>
          <CameraController />
          
          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-camera-far={20}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <pointLight position={[-5, 3, -5]} intensity={0.5} color="#22d3ee" />
          <pointLight position={[5, 3, 5]} intensity={0.3} color="#0891b2" />

          {/* Scene */}
          <SheetMetalPart highlightedBend={highlightedBend} />
          <FloorGrid />
          <ContactShadows
            position={[0, -0.49, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />

          {/* Environment for reflections */}
          <Environment preset="city" />
        </Suspense>
      </Canvas>

      {/* Viewer info overlay */}
      <div className="absolute bottom-4 left-4 z-20">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span>RENDER ACTIVE</span>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-20">
        <div className="text-xs font-mono text-muted-foreground space-y-1">
          <div>SCALE: 1:1</div>
          <div>UNITS: MM</div>
        </div>
      </div>
    </div>
  );
}
