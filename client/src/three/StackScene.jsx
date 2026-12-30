import { Environment, Float, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SLAB_H, SLAB_W, roundedShape, slabTexture } from "./slabs.js";

const { damp, lerp, clamp, smoothstep } = THREE.MathUtils;
const LAYERS = ["interface", "server", "intelligence", "data"];
const quat = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));

// Three poses: closed device (hero), exploded stack, and one layer held up to read.
const Q_DEVICE = quat(-0.28, -0.5, -0.2);
const Q_EXPLODED = quat(-0.95, 0.12, 0.62);
const Q_HELD = quat(-0.08, -0.3, 0.03);
const HERO_OFFSET = [[0.5, 0.35], [0.1, -0.1], [-0.2, 0.12], [0, 0]];

const body = new THREE.ExtrudeGeometry(roundedShape(SLAB_W, SLAB_H, 0.28), {
  depth: 0.07,
  bevelEnabled: true,
  bevelSize: 0.02,
  bevelThickness: 0.02,
  bevelSegments: 3,
  curveSegments: 16,
});
const edge = new THREE.BufferGeometry().setFromPoints(roundedShape(SLAB_W, SLAB_H, 0.28).getPoints(16));

function Slab({ id, index, progress }) {
  const group = useRef();
  const glass = useRef();
  const face = useRef();
  const rim = useRef();
  const texture = useMemo(() => slabTexture(id), [id]);
  const target = useMemo(() => ({ p: new THREE.Vector3(), q: new THREE.Quaternion(), held: 0 }), []);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ clock }, dt) => {
    const p = progress.current;
    const open = smoothstep(p, 0.15, 0.9);
    // 1 while this layer's text is on screen, easing in and out between steps.
    const held = smoothstep(1 - Math.abs(p - (index + 1)), 0.35, 0.8);
    const last = index === LAYERS.length - 1 && p > LAYERS.length ? 1 : held;

    target.q.slerpQuaternions(Q_DEVICE, Q_EXPLODED, open);
    const spacing = lerp(0.3, 0.85, open);
    const [ox, oy] = HERO_OFFSET[index];
    target.p.set(ox * (1 - open), oy * (1 - open), (1.5 - index) * spacing).applyQuaternion(target.q);
    target.p.y += Math.sin(clock.elapsedTime * 0.9 + index * 0.8) * 0.05;
    target.p.add({ x: open * 0.5, y: open * 0.35, z: open * -2.4 });
    target.p.lerp({ x: 0, y: 0, z: 1.1 }, last);
    target.q.slerp(Q_HELD, last);

    const g = group.current;
    const ease = 1 - Math.exp(-7 * dt);
    g.position.lerp(target.p, ease);
    g.quaternion.slerp(target.q, ease);
    target.held = damp(target.held, last, 7, dt);

    const rest = lerp(1, 0.4, open);
    const lit = lerp(rest, 1, target.held);
    glass.current.opacity = lerp(0.72, 0.92, target.held) * lerp(0.6, 1, lit);
    // In the closed device only the front layer is legible; the rest read as depth.
    face.current.opacity = lerp([1, lerp(0.3, 1, open), open, open][index], 1, target.held) * lit;
    rim.current.opacity = lerp(0.35, 0.9, target.held);
  });

  return (
    <group ref={group}>
      <mesh geometry={body} position-z={-0.09}>
        <meshPhysicalMaterial
          ref={glass}
          color="#4b3f82"
          metalness={0.35}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.15}
          transparent
        />
      </mesh>
      <mesh position-z={0.02}>
        <planeGeometry args={[SLAB_W, SLAB_H]} />
        <meshBasicMaterial ref={face} map={texture} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <lineLoop geometry={edge} position-z={0.012}>
        <lineBasicMaterial ref={rim} color="#cbb2ff" transparent toneMapped={false} />
      </lineLoop>
    </group>
  );
}

const SHAPES = [
  { at: [2.35, -0.55, 0.9], size: 0.55, color: "#6b7fd6", geo: <coneGeometry args={[0.8, 1.3, 4]} /> },
  { at: [1.75, -2.15, 0.7], size: 0.52, color: "#a0508f", geo: <octahedronGeometry args={[1]} /> },
  { at: [-1.9, -1.55, 1.1], size: 0.42, color: "#6f9bd8", geo: <sphereGeometry args={[1, 48, 48]} /> },
  { at: [-1.75, 1.75, -0.4], size: 0.38, color: "#ff7ac6", geo: <torusGeometry args={[0.8, 0.32, 24, 64]} /> },
  { at: [2.2, 1.95, -0.8], size: 0.3, color: "#bd9bf9", geo: <icosahedronGeometry args={[1]} /> },
];

function Shapes({ progress }) {
  const group = useRef();
  useFrame((_, dt) => {
    const away = smoothstep(progress.current, 0, 1.1);
    const g = group.current;
    g.position.y = damp(g.position.y, away * 5, 5, dt);
    g.scale.setScalar(damp(g.scale.x, 1 + away * 0.6, 5, dt));
    g.visible = g.position.y < 4.9;
  });
  return (
    <group ref={group}>
      {SHAPES.map(({ at, size, color, geo }) => (
        <Float key={color} position={at} speed={1.4} rotationIntensity={1.1} floatIntensity={0.9}>
          <mesh scale={size}>
            {geo}
            <meshPhysicalMaterial color={color} metalness={0.45} roughness={0.28} clearcoat={1} clearcoatRoughness={0.2} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Rig({ progress, still }) {
  const group = useRef();
  const { width, height } = useThree((s) => s.viewport);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (still) return;
    const move = (e) => {
      pointer.current.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [still]);

  const wide = width > height;
  const x = wide ? width * 0.245 : 0;
  const y = wide ? -0.05 : height * 0.22;
  const scale = wide ? clamp(width / 12.5, 0.72, 1) : clamp(width / 6.4, 0.55, 0.9);

  useFrame((_, dt) => {
    const g = group.current;
    g.rotation.y = damp(g.rotation.y, pointer.current.x * 0.16, 4, dt);
    g.rotation.x = damp(g.rotation.x, pointer.current.y * 0.1, 4, dt);
  });

  return (
    <group position={[x, y, 0]} scale={scale}>
      <group ref={group}>
        {LAYERS.map((id, i) => (
          <Slab key={id} id={id} index={i} progress={progress} />
        ))}
        <Shapes progress={progress} />
      </group>
    </group>
  );
}

export default function StackScene({ progress, active, still }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 40 }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 3, 4]} intensity={2.4} color="#ff9ad5" />
      <directionalLight position={[-5, 5, 3]} intensity={1.3} color="#b9a4ff" />
      <Rig progress={progress} still={still} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ff8fd0" position={[5, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 6, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#a98bff" position={[-4, 4, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 3, 6]} scale={2} />
      </Environment>
    </Canvas>
  );
}
