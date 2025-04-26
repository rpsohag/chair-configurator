import React from 'react'
import { useGLTF } from '@react-three/drei'

export function Skirt(props) {
  const { nodes, materials } = useGLTF('/models/skirt/Skirt.gltf')
  return (
    <group {...props} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={1}>
        <mesh geometry={nodes.Object_2.geometry} material={materials.PT_FABRIC_FRONT_12672} />
        <mesh geometry={nodes.Object_3.geometry} material={materials.pocket_FRONT_4391} />
        <mesh geometry={nodes.Object_4.geometry} material={materials.skirt_FRONT_4383} />
        <mesh geometry={nodes.Object_5.geometry} material={materials['t-shirt_FRONT_4377']} />
      </group>
    </group>
  )
}

useGLTF.preload('/models/skirt/Skirt.gltf')
