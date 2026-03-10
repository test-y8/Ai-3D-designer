import React from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const Viewport: React.FC = () => {
  const { scene } = useThree();

  // Example: add a spinning cube
  useFrame(({ clock }) => {
    const cube = scene.getObjectByName('demo-cube');
    if (cube) {
      // @ts-ignore
      cube.rotation.y = clock.getElapsedTime();
    }
  });

  return (
    <>
      <mesh name="demo-cube" position={[0, 1, 0]}> 
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="royalblue" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}> 
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#444" />
      </mesh>
      <OrbitControls />
    </>
  );
};

export default Viewport;
