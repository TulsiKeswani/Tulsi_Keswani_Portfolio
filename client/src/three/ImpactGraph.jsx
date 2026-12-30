import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { toGraph } from "./scenarios.js";

const { clamp, damp, smoothstep } = THREE.MathUtils;
const HOP = 0.95; // seconds for the impact to travel one edge
const SIZE = [0.3, 0.2, 0.15];
const PINK = "#ff7ac6";
const LILAC = "#bd9bf9";
const colorOf = (n) => (n.hop === 0 ? "#ffffff" : n.up ? LILAC : PINK);

function Node({ node, time }) {
  const mesh = useRef();
  const size = SIZE[node.hop];
  useFrame((_, dt) => {
    const lit = smoothstep(time.current, node.hop * HOP - 0.1, node.hop * HOP + 0.35);
    const s = damp(mesh.current.scale.x, size * (0.45 + 0.55 * lit), 8, dt);
    mesh.current.scale.setScalar(s);
    mesh.current.material.emissiveIntensity = lit * 0.4;
  });
  return (
    <group position={node.at}>
      <mesh ref={mesh} scale={0.001}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={colorOf(node)} emissive={colorOf(node)} roughness={0.35} />
      </mesh>
    </group>
  );
}

function Edge({ from, to, time }) {
  const pulse = useRef();
  const trail = useRef();
  const [a, b, geometry, trailGeometry] = useMemo(() => {
    const a = new THREE.Vector3(...from.at);
    const b = new THREE.Vector3(...to.at);
    return [a, b, new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.BufferGeometry().setFromPoints([a, a.clone()])];
  }, [from, to]);
  useEffect(() => () => (geometry.dispose(), trailGeometry.dispose()), [geometry, trailGeometry]);

  useFrame(() => {
    const t = clamp((time.current - from.hop * HOP) / HOP, 0, 1);
    pulse.current.position.lerpVectors(a, b, t);
    pulse.current.visible = t > 0 && t < 1;
    const end = trailGeometry.attributes.position;
    end.setXYZ(1, pulse.current.position.x, pulse.current.position.y, pulse.current.position.z);
    end.needsUpdate = true;
  });
  return (
    <>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color="#6d6794" transparent opacity={0.55} />
      </lineSegments>
      <lineSegments ref={trail} geometry={trailGeometry} frustumCulled={false}>
        <lineBasicMaterial color={colorOf(to)} />
      </lineSegments>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </>
  );
}

const point = new THREE.Vector3();

function Graph({ nodes, edges, labels, still }) {
  const group = useRef();
  const time = useRef(still ? 99 : -0.3);
  const { width, height } = useThree((s) => s.viewport);
  const scale = clamp(Math.min(width / 7.6, height / 5.2), 0.45, 1.15);
  useFrame(({ clock, camera, size }, dt) => {
    time.current += Math.min(dt, 0.05);
    // A gentle sway keeps the graph facing the reader, unlike a full spin.
    if (!still) group.current.rotation.y = Math.sin(clock.elapsedTime * 0.35) * 0.3;
    group.current.updateMatrixWorld();
    nodes.forEach((n, i) => {
      const el = labels.current[i];
      if (!el) return;
      point.set(n.at[0], n.at[1] - SIZE[n.hop] - 0.08, n.at[2]).applyMatrix4(group.current.matrixWorld).project(camera);
      const half = el.offsetWidth / 2 + 4;
      const x = clamp(((point.x + 1) / 2) * size.width, half, size.width - half);
      const y = ((1 - point.y) / 2) * size.height;
      el.style.transform = `translate(${x}px, ${y}px) translateX(-50%)`;
      el.style.opacity = 0.35 + 0.65 * smoothstep(time.current, n.hop * HOP - 0.1, n.hop * HOP + 0.35);
    });
  });
  return (
    <group ref={group} scale={scale} position-y={0.2}>
      {edges.map(([a, b]) => <Edge key={b.id} from={a} to={b} time={time} />)}
      {nodes.map((n) => <Node key={n.id} node={n} time={time} />)}
    </group>
  );
}

export default function ImpactGraph({ scenario, run, active, still }) {
  // Dragging would trap page scrolling on touch screens, so it is mouse-only.
  const canDrag = useMemo(() => matchMedia("(hover: hover) and (pointer: fine)").matches, []);
  const { nodes, edges } = useMemo(() => {
    const tall = matchMedia("(max-width: 760px)").matches ? 2.1 : 1;
    return toGraph(scenario, tall);
  }, [scenario]);
  const labels = useRef([]);
  return (
    <div className="graph-view">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 7.4], fov: 42 }} frameloop={active ? "always" : "never"}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={1.5} />
        <Graph key={run} nodes={nodes} edges={edges} labels={labels} still={still} />
        {canDrag && <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={1.1} maxPolarAngle={2} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />}
      </Canvas>
      <div aria-hidden="true">
        {nodes.map((n, i) => (
          <span key={n.id} ref={(el) => void (labels.current[i] = el)} className={`node-label hop-${n.hop}`}>{n.label}</span>
        ))}
      </div>
    </div>
  );
}
