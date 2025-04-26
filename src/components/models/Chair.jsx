import React from 'react'
import { useGLTF } from '@react-three/drei'
import { Canvas } from "@react-three/fiber";
import { Center, AccumulativeShadows, RandomizedLight, Environment, OrbitControls } from '@react-three/drei'

export function Model(props) {
  console.log('props', props)
  const { nodes, materials } = useGLTF('/models/office_chair/Chair.gltf')
  return (
    <group {...props} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.531}>
        <mesh geometry={nodes.defaultMaterial.geometry} material={materials.Chair} rotation={[Math.PI / 2, 0, 0]} />
      </group>
    </group>
  )
}

useGLTF.preload('/models/office_chair/Chair.gltf')


export function Chair(props) {
  
  return (
    <>
      <Canvas 
              camera={{ position: [0, 2, 5], fov: 45 }}
              style={{ width: '100%', height: '100%' }}
              >
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} />
              
              <group position={[0, 0, 0]}>
                <Model scale={2} props={props} />
              </group>
              
              <OrbitControls 
                enableZoom={true}
                minDistance={3}
                maxDistance={10}
                autoRotate
                autoRotateSpeed={1}
                />
              <Environment preset="city" />
        </Canvas>
      </>
  )
}