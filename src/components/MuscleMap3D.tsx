import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { MUSCLE_MAP, RECENCY_STYLES } from '../data/muscles';
import type { CameraPreset, MuscleId, MuscleRecency } from '../types';

interface MuscleMap3DProps {
  cameraPreset: CameraPreset;
  cameraRequestNonce: number;
  selectedMuscle: MuscleId | null;
  recencyByMuscle: Record<MuscleId, MuscleRecency>;
  active: boolean;
  onSelectMuscle: (muscleId: MuscleId) => void;
}

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  full: { pos: [1.05, 1.02, 2.75], target: [0, 0.90, 0] },
  front: { pos: [0, 0.96, 2.90], target: [0, 0.90, 0] },
  side: { pos: [2.85, 0.96, 0.08], target: [0, 0.90, 0] },
  back: { pos: [0, 0.96, -2.90], target: [0, 0.90, 0] },
  upper: { pos: [0.22, 1.30, 1.48], target: [0, 1.24, 0] },
  arms: { pos: [1.18, 1.24, 0.85], target: [0.22, 1.20, 0] },
  legs: { pos: [0.48, 0.54, 1.72], target: [0, 0.46, 0] },
};

interface MuscleMeshEntry {
  id: MuscleId;
  mesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
}

export const MuscleMap3D: React.FC<MuscleMap3DProps> = ({
  cameraPreset,
  cameraRequestNonce,
  selectedMuscle,
  recencyByMuscle,
  active,
  onSelectMuscle,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleId | null>(null);

  // Refs for live props inside Three.js event & render loops
  const recencyRef = useRef(recencyByMuscle);
  const selectedRef = useRef(selectedMuscle);
  const hoveredRef = useRef<MuscleId | null>(null);
  const activeRef = useRef(active);
  const onSelectRef = useRef(onSelectMuscle);
  const muscleMeshesRef = useRef<MuscleMeshEntry[]>([]);
  const camGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);
  const applyMaterialsRef = useRef<() => void>(() => {});

  recencyRef.current = recencyByMuscle;
  selectedRef.current = selectedMuscle;
  activeRef.current = active;
  onSelectRef.current = onSelectMuscle;

  // Trigger material color refresh whenever recency or selection changes
  useEffect(() => {
    applyMaterialsRef.current();
  }, [recencyByMuscle, selectedMuscle]);

  // Trigger smooth spherical camera orbit whenever preset or request nonce changes
  useEffect(() => {
    const cfg = CAMERA_PRESETS[cameraPreset];
    if (!cfg) return;
    camGoalRef.current = {
      pos: new THREE.Vector3(...cfg.pos),
      target: new THREE.Vector3(...cfg.target),
    };
  }, [cameraPreset, cameraRequestNonce]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 40);
    camera.position.set(...CAMERA_PRESETS.full.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.full.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 0.65;
    controls.maxDistance = 4.0;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.maxPolarAngle = Math.PI * 0.56;

    // Studio 3-point + back lighting so every angle is crisp & readable
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.95));

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(2.4, 3.4, 2.8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.0);
    fillLight.position.set(-2.6, 1.8, 1.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x34d399, 1.05);
    rimLight.position.set(1.4, 2.2, -2.8);
    scene.add(rimLight);

    const backKeyLight = new THREE.DirectionalLight(0xf1f5f9, 1.55);
    backKeyLight.position.set(-1.8, 2.6, -2.8);
    scene.add(backKeyLight);

    // Subtle dark gym pedestal ring
    const pedestalGeo = new THREE.CylinderGeometry(0.54, 0.59, 0.025, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.35,
      roughness: 0.55,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.0125;
    scene.add(pedestal);

    const ringGeo = new THREE.RingGeometry(0.52, 0.545, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.002;
    scene.add(ring);

    const applyMaterials = () => {
      const recMap = recencyRef.current;
      const sel = selectedRef.current;
      const hov = hoveredRef.current;

      for (const entry of muscleMeshesRef.current) {
        const level = recMap[entry.id]?.level ?? 'untrained';
        entry.mat.color.setHex(RECENCY_STYLES[level].hex);

        if (entry.id === sel) {
          entry.mat.emissive.setHex(0xffffff);
          entry.mat.emissiveIntensity = 0.34;
        } else if (entry.id === hov) {
          entry.mat.emissive.setHex(0x34d399);
          entry.mat.emissiveIntensity = 0.24;
        } else {
          entry.mat.emissive.setHex(0x000000);
          entry.mat.emissiveIntensity = 0;
        }
      }
    };
    applyMaterialsRef.current = applyMaterials;

    let disposed = false;
    let loadedRoot: THREE.Object3D | null = null;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load('./muscle-body.glb', (gltf) => {
      if (disposed) return;
      loadedRoot = gltf.scene;
      const entries: MuscleMeshEntry[] = [];

      loadedRoot.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        if (obj.name.startsWith('muscle_')) {
          const id = obj.name.replace('muscle_', '') as MuscleId;
          if (id in MUSCLE_MAP) {
            const mat = new THREE.MeshStandardMaterial({
              color: RECENCY_STYLES.untrained.hex,
              roughness: 0.44,
              metalness: 0.08,
            });
            obj.material = mat;
            obj.userData.muscleId = id;
            entries.push({ id, mesh: obj, mat });
            return;
          }
        }

        // Neutral sculpted mannequin head, skeleton & tissue
        const baseColor =
          obj.name === 'body_head'
            ? 0x263449
            : obj.name === 'body_skeleton'
            ? 0x2a364b
            : 0x1b2436;
        obj.material = new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: obj.name === 'body_head' ? 0.44 : 0.62,
          metalness: 0.14,
        });
      });

      muscleMeshesRef.current = entries;
      scene.add(loadedRoot);
      applyMaterials();
      setLoading(false);
    });

    // Raycasting for tap & desktop hover
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const pickMuscle = (clientX: number, clientY: number): MuscleId | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(
        muscleMeshesRef.current.map((e) => e.mesh),
        false
      );
      if (hits.length > 0) {
        return (hits[0].object.userData.muscleId as MuscleId) ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
      camGoalRef.current = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const hit = pickMuscle(e.clientX, e.clientY);
      if (hit !== hoveredRef.current) {
        hoveredRef.current = hit;
        setHoveredMuscle(hit);
        renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
        applyMaterials();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist > 8) return; // User was orbiting
      const hit = pickMuscle(e.clientX, e.clientY);
      if (hit) {
        onSelectRef.current(hit);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Responsive container resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Smooth spherical camera glide + render loop
    const curSph = new THREE.Spherical();
    const goalSph = new THREE.Spherical();
    const tmpOffset = new THREE.Vector3();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!activeRef.current) return;

      const goal = camGoalRef.current;
      if (goal) {
        controls.target.lerp(goal.target, 0.16);
        tmpOffset.copy(camera.position).sub(controls.target);
        curSph.setFromVector3(tmpOffset);
        tmpOffset.copy(goal.pos).sub(goal.target);
        goalSph.setFromVector3(tmpOffset);

        let dTheta = goalSph.theta - curSph.theta;
        while (dTheta > Math.PI) dTheta -= Math.PI * 2;
        while (dTheta < -Math.PI) dTheta += Math.PI * 2;

        curSph.theta += dTheta * 0.16;
        curSph.phi += (goalSph.phi - curSph.phi) * 0.16;
        curSph.radius += (goalSph.radius - curSph.radius) * 0.16;

        tmpOffset.setFromSpherical(curSph);
        camera.position.copy(controls.target).add(tmpOffset);

        if (
          Math.abs(dTheta) < 0.008 &&
          Math.abs(goalSph.phi - curSph.phi) < 0.008 &&
          Math.abs(goalSph.radius - curSph.radius) < 0.01 &&
          controls.target.distanceTo(goal.target) < 0.008
        ) {
          camera.position.copy(goal.pos);
          controls.target.copy(goal.target);
          camGoalRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      pedestalGeo.dispose();
      pedestalMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material?.dispose();
          }
        });
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      muscleMeshesRef.current = [];
    };
  }, []);

  const badgeMuscleId = hoveredMuscle ?? selectedMuscle;
  const badgeInfo = badgeMuscleId ? MUSCLE_MAP[badgeMuscleId] : null;

  return (
    <div className="relative w-full h-[430px] sm:h-[460px] rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#182338_0%,#0c111c_75%)]">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Subtle floating badge showing hovered/selected muscle name */}
      {badgeInfo && (
        <div className="pointer-events-none absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-[#0B0F17]/85 backdrop-blur-md border border-emerald-500/40">
          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
            {badgeInfo.group}
          </p>
          <p className="text-xs font-bold text-white leading-tight">{badgeInfo.name}</p>
        </div>
      )}

      {/* Loading overlay while decoding 510 KB Meshopt GLB */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0F17]/80 backdrop-blur-sm">
          <div className="w-7 h-7 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
          <p className="text-xs font-medium text-slate-300 mt-2.5">Loading 3D anatomy...</p>
        </div>
      )}
    </div>
  );
};
