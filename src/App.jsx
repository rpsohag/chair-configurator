import React from "react";
import { Chair } from "./components/models/Chair";
import { Canvas } from "@react-three/fiber";
import { Center, AccumulativeShadows, RandomizedLight, Environment, OrbitControls } from '@react-three/drei'
import chairImg from "./assets/images/chair.png";
import  {Skirt}  from "./components/models/Skirt";

const App = () => {
  return (
    <div className="w-screen h-screen flex flex-col md:flex-row bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="md:flex md:w-1/6 p-2 lg:p-4 flex-row md:flex-col gap-4 lg:gap-6 bg-white shadow-md">
        <div className="flex md:flex-col gap-4 min-w-max md:min-w-0">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-gray-50 border rounded-xl flex items-center justify-center h-32 lg:h-48 w-32 lg:w-full shadow-sm hover:shadow-md transition flex-shrink-0 cursor-pointer"
            >
              <img src={chairImg} alt="Chair" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* <Canvas 
            camera={{ position: [0, 2, 5], fov: 45 }}
            style={{ width: '100%', height: '100%' }}
          >
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            
            <group position={[0, 0, 0]}>
              <Chair scale={2} />
            </group>
            
            <OrbitControls 
              enableZoom={true}
              minDistance={3}
              maxDistance={10}
              autoRotate
              autoRotateSpeed={1}
            />
            <Environment preset="city" />
          </Canvas> */}

      <div className="w-full md:w-2/3 p-2 sm:p-4 md:p-6 flex items-center justify-center">
        <div className="bg-white border-2 border-dashed rounded-xl md:rounded-3xl w-full h-64 sm:h-80 md:h-full flex items-center justify-center text-gray-400 text-sm sm:text-base md:text-xl shadow-inner">
          <Canvas 
            camera={{ position: [0, 2, 5], fov: 45 }}
            style={{ width: '100%', height: '100%' }}
          >
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            
            <group position={[0, 0, 0]}>
              <Skirt position={[0.1, -4, 0]} />
            </group>
            
            <OrbitControls 
              enableZoom={true}
              minDistance={3}
              maxDistance={10}
              autoRotateSpeed={1}
            />
            <Environment preset="city" />
          </Canvas>
        </div>
      </div>

      {/* Right Sidebar - Full width on mobile, 1/6 on desktop */}
      <div className="max-w-full md:w-1/6 p-2 lg:p-4 flex flex-col gap-3 lg:gap-6 bg-white shadow-md md:overflow-y-auto">
        {/* Top Grid of Images */}
        <div className="grid grid-cols-3 gap-2 lg:gap-3">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-gray-50 border rounded-lg lg:rounded-xl flex items-center justify-center h-16 lg:h-20 shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <span className="text-xs text-gray-500">Image</span>
            </div>
          ))}
        </div>

        {/* Upload Input */}
        <div className="flex flex-col gap-1 lg:gap-2">
          <label className="text-xs lg:text-sm font-semibold text-gray-600">Upload Files</label>
          <input
            type="file"
            className="border border-gray-300 rounded-lg p-1 lg:p-2 text-xs lg:text-sm file:mr-2 lg:file:mr-4 file:py-1 lg:file:py-2 file:px-2 lg:file:px-4 file:rounded-full file:border-0 file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 transition"
          />
          <button className="mt-1 lg:mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-2 lg:px-4 py-1 lg:py-2 text-xs lg:text-sm shadow-md transition">
            Upload
          </button>
        </div>

        {/* Bottom Grid of Images */}
        <div className="grid grid-cols-3 gap-2 lg:gap-3 mt-3 lg:mt-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-gray-50 border rounded-lg lg:rounded-xl flex items-center justify-center h-16 lg:h-20 shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <span className="text-xs text-gray-500">Image</span>
            </div>
          ))}
        </div>

        {/* Another Upload Input */}
        <div className="flex flex-col gap-1 lg:gap-2 mt-2 lg:mt-4">
          <label className="text-xs lg:text-sm font-semibold text-gray-600">Upload More</label>
          <input
            type="file"
            className="border border-gray-300 rounded-lg p-1 lg:p-2 text-xs lg:text-sm file:mr-2 lg:file:mr-4 file:py-1 lg:file:py-2 file:px-2 lg:file:px-4 file:rounded-full file:border-0 file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 transition"
          />
          <button className="mt-1 lg:mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-2 lg:px-4 py-1 lg:py-2 text-xs lg:text-sm shadow-md transition">
            Upload
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;