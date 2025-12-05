import React from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import { Canvas, useLoader } from "@react-three/fiber";
import { Center, AccumulativeShadows, RandomizedLight, Environment, OrbitControls } from '@react-three/drei'
import { TextureLoader } from 'three';

function Model(props) {
  const { nodes, materials } = useGLTF('/models/skirt/Skirt.gltf')

    const textures = useTexture({
      fabric: '/images/textures/base_color.png',
    })

  

    console.log(textures)
  

  
  return (
    <group {...props} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.004}>
        <mesh geometry={nodes.Object_2.geometry} >
          <meshStandardMaterial map={textures.fabric} />
        </mesh>
        <mesh geometry={nodes.Object_3.geometry} >
          <meshStandardMaterial map={textures.fabric} />
        </mesh>
        <mesh geometry={nodes.Object_4.geometry}  >
          <meshStandardMaterial map={textures.fabric} />
        </mesh>
        <mesh geometry={nodes.Object_5.geometry} >
          <meshStandardMaterial map={textures.fabric} />
        </mesh>
      </group>
    </group>
  )
}

useGLTF.preload('/models/skirt/Skirt.gltf')

export function Skirt(){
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
        <Center>
          <Model />
        </Center>
      </group>
      
      <OrbitControls 
        enableZoom={true}
        minDistance={3}
        maxDistance={10}
        autoRotateSpeed={1}
        />
      <Environment preset="city" />
    </Canvas>
        </>
  )
}