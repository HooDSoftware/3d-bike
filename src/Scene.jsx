import React, { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import './styles.css'
import { Billboard, Capsule, Environment, Float, Lightformer, MeshTransmissionMaterial, Text, Grid, OrbitControls, MeshReflectorMaterial } from '@react-three/drei'
import Particles from './Particles'
import { Bloom, DepthOfField, EffectComposer, HueSaturation, Vignette, Glitch } from '@react-three/postprocessing'
import CameraAnimation from './CameraAnimation'
import Effects from './Effects'
import Modell from './Model'
import { useSnapshot } from 'valtio'
import { state } from './store'


function Scene() {
  const { selectedColor } = useSnapshot(state)
  return (
    <Canvas shadows
      camera={{ position: [0, 0, 4] }}
      
    >
      <fogExp2 attach="fog" args={['green', 0.05]} />
      {/* <color args={['#222222']} attach="background" /> */}
      <color attach="background" args={['green']} />
      
      <Suspense fallback={null}>

          <Modell transitionColor={selectedColor} castShadow receiveShadow scale={3} position={[0, -2.43, 0]} rotation={[0, 0, 0]} />

          <Environment resolution={512}>
            {/* Ceiling */}
            <Lightformer intensity={2} rotation-x={Math.PI / 2} position={[0, 4, -9]} scale={[10, 1, 1]} />
            <Lightformer intensity={2} rotation-x={Math.PI / 2} position={[0, 4, -6]} scale={[10, 1, 1]} />
            <Lightformer intensity={2} rotation-x={Math.PI / 2} position={[0, 4, -3]} scale={[10, 1, 1]} />
            <Lightformer intensity={1} rotation-x={Math.PI / 2} position={[0, 4, 0]} scale={[10, 1, 1]} />
            <Lightformer intensity={2} rotation-x={Math.PI / 2} position={[0, 4, 3]} scale={[10, 1, 1]} />
            <Lightformer intensity={2} rotation-x={Math.PI / 2} position={[0, 4, 6]} scale={[10, 1, 1]} />
            <Lightformer intensity={20} rotation-x={Math.PI / 2} position={[0, 4, 9]} scale={[10, 1, 1]} />
            {/* Sides */}
            <Lightformer intensity={20} rotation-y={Math.PI / 2} position={[-50, 2, 0]} scale={[100, 2, 1]} />
            <Lightformer intensity={2} rotation-y={-Math.PI / 2} position={[50, 2, 0]} scale={[100, 2, 1]} />
            {/* Key */}
            <Lightformer form="ring" color="white" intensity={10} scale={2} position={[10, 5, 10]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
          </Environment>

          <mesh castShadow receiveShadow scale={5.5} position={[0.5, -2.399, 0.5]} rotation={[-Math.PI / 2, 0, Math.PI / 2.5]}>
            <ringGeometry args={[0.9, 1, 4, 1]} />
            <MeshReflectorMaterial
              blur={[100, 100]}
              resolution={1000}
              mixStrength={400}
              roughness={0.1}
              depthScale={2.2}
              color="#1f1f1f" 
              metalness={0.1}
            />
          </mesh>


          {/* <OrbitControls 
            onChange={(e) => {
              const pos = e.target.object.position
              console.log(pos.x, pos.y, pos.z)
            }} 
          /> */}

          <directionalLight
            castShadow
            position={[5, 10, 5]}
            intensity={2}
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          {/* <Environment preset="night" /> */}
          <Particles particlesCount={50} />

          <mesh castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, -1]}>
            <planeGeometry args={[500, 500]} />
            <MeshReflectorMaterial
              blur={[100, 100]}
              resolution={1000}
              mixBlur={0.6}
              mixStrength={400}
              roughness={0.8}
              depthScale={2.2}
              minDepthThreshold={1.4}
              maxDepthThreshold={1.4}
              color="#101010"
              metalness={1}
            />
          </mesh>
          <hemisphereLight intensity={1} />

        {/* <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0} mipmapBlur luminanceSmoothing={0.0} intensity={1} />
          <DepthOfField target={[0, 0, 13]} focalLength={0.3} bokehScale={15} height={700} />
        </EffectComposer> */}
        <Effects />

        <CameraAnimation />
      </Suspense>
    </Canvas>
  )
}

export default Scene

