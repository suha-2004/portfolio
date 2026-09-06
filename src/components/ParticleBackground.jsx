import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

function ParticleBackground() {
  return (
    <div className="particles">
      <Canvas
        style={{
          pointerEvents: "none"
        }}
      >
        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
      </Canvas>
    </div>
  );
}

export default ParticleBackground;