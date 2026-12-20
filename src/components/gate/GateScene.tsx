"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are mutated in the render loop by design */

/**
 * "The Gate" — the site's signature 3D element.
 *
 * A stream of task cards enters from the left in disorder, passes three gates
 * (oracle run, no-op run, human review) and is sorted by verdict:
 *   - accepted cards straighten, turn moss and settle into the delivered stack
 *   - rework cards turn vermilion and arc back to the start of the line
 *   - rejected cards drop out of the line and fall away
 * Scroll through the hero dollies the camera from the intake to the stack.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export const GATES = [
  { x: -2.7, label: "Oracle run" },
  { x: 0, label: "No-op run" },
  { x: 2.7, label: "Review" },
] as const;

const START_X = -7.8;
const STACK_X = 5.1;
const FLOOR_Y = -2.05;
const PERIOD = 13; // seconds per full trip

const C = {
  paper: new THREE.Color("#f1eee7"),
  card: new THREE.Color("#fbf9f4"),
  cardRaw: new THREE.Color("#d9d3c6"),
  ink: new THREE.Color("#16140f"),
  accent: new THREE.Color("#c63f19"),
  moss: new THREE.Color("#4d7a5d"),
  graphite: new THREE.Color("#6a655c"),
};

type Fate = { kind: "accept" | "rework" | "reject"; gate: number };

type Tile = {
  fate: Fate;
  offset: number;
  laneY: number;
  laneZ: number;
  rot: THREE.Euler;
  slot: THREE.Vector3;
  speed: number;
};

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

function makeTiles(n: number): Tile[] {
  const rand = mulberry32(7);
  const cols = 3;
  const tiles: Tile[] = [];
  for (let i = 0; i < n; i++) {
    const r = rand();
    const fate: Fate =
      r < 0.6
        ? { kind: "accept", gate: 3 }
        : r < 0.82
          ? { kind: "rework", gate: rand() < 0.5 ? 1 : 2 }
          : { kind: "reject", gate: Math.floor(rand() * 3) };
    const col = i % cols;
    const row = Math.floor(i / cols) % 26;
    tiles.push({
      fate,
      offset: rand(),
      laneY: (rand() - 0.5) * 2.2 + 0.2,
      laneZ: (rand() - 0.5) * 2.2,
      rot: new THREE.Euler((rand() - 0.5) * 1.6, (rand() - 0.5) * 1.4, (rand() - 0.5) * 1.8),
      slot: new THREE.Vector3(STACK_X + (col - 1) * 0.58, FLOOR_Y + 0.03 + row * 0.038, (col % 2) * 0.05),
      speed: 0.92 + rand() * 0.16,
    });
  }
  return tiles;
}

function Tiles({ count, still }: { count: number; still: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const tiles = useMemo(() => makeTiles(count), [count]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const col = useMemo(() => new THREE.Color(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const qFlat = useMemo(() => new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.04)), []);
  const qRaw = useMemo(() => new THREE.Quaternion(), []);
  const qTmp = useMemo(() => new THREE.Quaternion(), []);
  const eTmp = useMemo(() => new THREE.Euler(), []);
  const ident = useMemo(() => new THREE.Quaternion(), []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const time = still ? 6.4 : clock.getElapsedTime();
    const travelEnd = 0.66; // fraction of cycle spent travelling the line
    const lineLen = GATES[2].x + 1.2 - START_X;

    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      const s = (time / PERIOD) * t.speed + t.offset;
      const phase = s - Math.floor(s);
      const travel = Math.min(phase / travelEnd, 1);
      let x = START_X + travel * lineLen;

      // order increases as the card clears gates: lanes converge, tilt straightens
      const cleared = smooth(START_X, GATES[2].x, x);
      let y = t.laneY * (1 - cleared * 0.72);
      let z = t.laneZ * (1 - cleared * 0.55);
      qRaw.setFromEuler(t.rot);
      q.copy(qRaw).slerp(ident, smooth(START_X + 1, GATES[1].x, x));
      let scale = 1;
      col.copy(C.cardRaw).lerp(C.card, smooth(START_X, GATES[0].x, x));

      const { kind, gate } = t.fate;
      const gx = gate < 3 ? GATES[gate].x : Infinity;

      if (kind === "reject" && x > gx) {
        // falls out of the line and tumbles away
        const d = x - gx;
        x = gx + d * 0.35;
        y = Math.max(FLOOR_Y + 0.05, y - d * d * 0.55);
        z += d * 0.25 * Math.sign(t.laneZ || 1);
        q.multiply(qTmp.setFromEuler(eTmp.set(d * 0.9, 0, d * 1.3)));
        scale = Math.max(0, 1 - d / 4.5);
        col.lerp(C.graphite, smooth(0, 0.6, d));
      } else if (kind === "rework" && x > gx) {
        // flagged, lifts over the line and returns to the intake
        const d = Math.min((x - gx) / (lineLen * 0.9), 1);
        const back = smooth(0, 1, d);
        x = gx + (START_X + 1.5 - gx) * back;
        y = y + Math.sin(back * Math.PI) * 2.4 + back * 0.4;
        z = z * (1 - back) - 1.2 * Math.sin(back * Math.PI);
        col.copy(C.accent);
        scale = 1 - smooth(0.75, 1, back);
      } else if (kind === "accept") {
        col.lerp(C.moss, smooth(GATES[2].x - 0.2, GATES[2].x + 0.6, x));
        if (phase > travelEnd) {
          // settle into the delivered stack, lying flat
          const k = smooth(travelEnd, travelEnd + 0.09, phase);
          x = THREE.MathUtils.lerp(x, t.slot.x, k);
          y = THREE.MathUtils.lerp(y, t.slot.y, k);
          z = THREE.MathUtils.lerp(z, t.slot.z, k);
          q.slerp(qFlat, k);
          scale = 1 - smooth(0.985, 1, phase);
        }
      }

      if (kind !== "accept" && phase > travelEnd) scale = 0;
      // fade in at intake
      scale *= smooth(0, 0.035, phase);

      dummy.position.set(x, y, z);
      dummy.quaternion.copy(q);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      m.setColorAt(i, col);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[0.5, 0.36, 0.025]} />
      <meshStandardMaterial roughness={0.62} metalness={0} />
    </instancedMesh>
  );
}

function Gate({ x, index }: { x: number; index: number }) {
  const h = 3.1;
  const d = 2.7;
  const t = 0.045;
  const y0 = FLOOR_Y + h / 2;
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, y0 + h / 2, 0]}>
        <boxGeometry args={[t, t, d]} />
        <meshStandardMaterial color={C.ink} roughness={0.5} />
      </mesh>
      <mesh position={[0, y0, d / 2]}>
        <boxGeometry args={[t, h, t]} />
        <meshStandardMaterial color={C.ink} roughness={0.5} />
      </mesh>
      <mesh position={[0, y0, -d / 2]}>
        <boxGeometry args={[t, h, t]} />
        <meshStandardMaterial color={C.ink} roughness={0.5} />
      </mesh>
      {/* verdict marker */}
      <mesh position={[0, y0 + h / 2 + 0.11, d / 2]}>
        <boxGeometry args={[0.16, 0.16, 0.16]} />
        <meshStandardMaterial color={index === 2 ? C.moss : C.accent} roughness={0.45} />
      </mesh>
    </group>
  );
}

type Props = {
  progress: React.RefObject<number>;
  pointer: React.RefObject<{ x: number; y: number }>;
  labels: React.RefObject<(HTMLElement | null)[]>;
  still: boolean;
};

function Rig({ progress, pointer, labels, still }: Props) {
  const { camera, size } = useThree();
  const from = useMemo(() => new THREE.Vector3(-4.4, 1.9, 14), []);
  const to = useMemo(() => new THREE.Vector3(7.4, 4.2, 8.6), []);
  const lookFrom = useMemo(() => new THREE.Vector3(1.0, 0.0, 0), []);
  const lookTo = useMemo(() => new THREE.Vector3(3.6, -0.4, 0), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const curLook = useMemo(() => new THREE.Vector3(1.0, 0.0, 0), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  const anchors = useMemo(
    () => [...GATES.map((g) => new THREE.Vector3(g.x, FLOOR_Y + 3.45, 1.35)), new THREE.Vector3(STACK_X, FLOOR_Y + 1.85, 0)],
    [],
  );

  useFrame((_, dt) => {
    const p = still ? 0 : smooth(0, 1, progress.current ?? 0);
    const narrow = size.width < 640;
    pos.lerpVectors(from, to, p);
    look.lerpVectors(lookFrom, lookTo, p);
    // pull back on tall/narrow canvases so the whole line stays in frame
    const fit = THREE.MathUtils.clamp(1.15 / (size.width / size.height), 0.8, 2);
    pos.sub(look).multiplyScalar(fit).add(look);
    if (narrow) pos.y += 0.6;
    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;
    if (!still) {
      pos.x += px * 0.5;
      pos.y += py * 0.3;
    }
    const k = still ? 1 : 1 - Math.exp(-dt * 4);
    camera.position.lerp(pos, k);
    curLook.lerp(look, k);
    camera.lookAt(curLook);

    const els = labels.current;
    if (!els) return;
    for (let i = 0; i < anchors.length; i++) {
      const el = els[i];
      if (!el) continue;
      v.copy(anchors[i]).project(camera);
      const sx = (v.x * 0.5 + 0.5) * size.width;
      const sy = (-v.y * 0.5 + 0.5) * size.height;
      const vis = v.z < 1 && sx > -40 && sx < size.width + 40;
      // imperative DOM write inside the render loop is intentional (no React re-render per frame)
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
      el.style.opacity = vis ? "1" : "0";
    }
  });
  return null;
}

export default function GateScene({ progress, pointer, labels, still, active, count }: Props & { active: boolean; count: number }) {
  const gl = useRef<THREE.WebGLRenderer | null>(null);
  useEffect(() => () => gl.current?.dispose(), []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={still ? "demand" : active ? "always" : "never"}
      camera={{ fov: 34, near: 0.1, far: 120, position: [-4.4, 1.9, 14] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={(s) => {
        gl.current = s.gl;
        s.gl.toneMapping = THREE.ACESFilmicToneMapping;
        s.gl.toneMappingExposure = 1.3;
      }}
      aria-hidden
    >
      <fog attach="fog" args={[C.paper, 14, 32]} />
      <hemisphereLight args={[0xfffaf0, 0xb9b0a0, 1.25]} />
      <directionalLight position={[4, 9, 6]} intensity={1.7} />
      <directionalLight position={[-7, 2, -4]} intensity={0.45} color={0xfff1e0} />
      <Tiles count={count} still={still} />
      {GATES.map((g, i) => (
        <Gate key={g.label} x={g.x} index={i} />
      ))}
      <gridHelper args={[80, 160, 0xdcd5c8, 0xe6e1d6]} position={[0, FLOOR_Y - 0.001, 0]} />
      <Rig progress={progress} pointer={pointer} labels={labels} still={still} />
    </Canvas>
  );
}
