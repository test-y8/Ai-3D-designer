import React from 'react';
import { Canvas } from '@react-three/fiber';
import Viewport from './components/Viewport';

const App: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 2, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} />
        <Viewport />
      </Canvas>
      {/* example AI call */}
      <button
        style={{ position: 'absolute', top: 20, left: 20, zIndex: 1 }}
        onClick={async () => {
          const result = await fetch('http://localhost:4000/api/ai/text-to-3d', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: 'a low-poly tree' }),
          });
          const data = await result.json();
          console.log('AI job', data);
        }}
      >
        Generate 3D Model
      </button>
    </div>
  );
};

export default App;
