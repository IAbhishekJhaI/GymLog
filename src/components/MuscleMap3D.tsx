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
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);
  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleId | null>(null);

  // Refs for live props inside Three.js event & on-demand render callbacks
  const recencyRef = useRef(recencyByMuscle);
  const selectedRef = useRef(selectedMuscle);
  const hoveredRef = useRef<MuscleId | null>(null);
  const activeRef = useRef(active);
  const onSelectRef = useRef(onSelectMuscle);
  const muscleMeshesRef = useRef<MuscleMeshEntry[]>([]);
  const raycastTargetsRef = useRef<THREE.Mesh[]>([]);
  const camGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);
  const applyMaterialsRef = useRef<() => void>(() => {});
  const scheduleRenderRef = useRef<() => void>(() => {});

  recencyRef.current = recencyByMuscle;
  selectedRef.current = selectedMuscle;
  activeRef.current = active;
  onSelectRef.current = onSelectMuscle;

  // Trigger material color refresh whenever recency or selection changes
  useEffect(() => {
    applyMaterialsRef.current();
  }, [recencyByMuscle, selectedMuscle]);

  // Wake up renderer when becoming active again
  useEffect(() => {
    if (active) {
      scheduleRenderRef.current();
    }
  }, [active]);

  // Trigger smooth spherical camera orbit whenever preset or request nonce changes
  useEffect(() => {
    const cfg = CAMERA_PRESETS[cameraPreset];
    if (!cfg) return;
    camGoalRef.current = {
      pos: new THREE.Vector3(...cfg.pos),
      target: new THREE.Vector3(...cfg.target),
    };
    scheduleRenderRef.current();
  }, [cameraPreset, cameraRequestNonce]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setLoading(true);
    setLoadError(null);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 40);
    camera.position.set(...CAMERA_PRESETS.full.pos);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setLoading(false);
      setLoadError('WebGL is unavailable on this device.');
      return;
    }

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

    // Neutral carbon studio 3-point + back lighting
    scene.add(new THREE.HemisphereLight(0xf4f4f5, 0x09090b, 0.95));

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
    keyLight.position.set(2.4, 3.4, 2.8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd4d4d8, 1.0);
    fillLight.position.set(-2.6, 1.8, 1.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xa3e635, 0.95);
    rimLight.position.set(1.4, 2.2, -2.8);
    scene.add(rimLight);

    const backKeyLight = new THREE.DirectionalLight(0xf4f4f5, 1.55);
    backKeyLight.position.set(-1.8, 2.6, -2.8);
    scene.add(backKeyLight);

    // Carbon pedestal + Volt Lime accent ring
    const pedestalGeo = new THREE.CylinderGeometry(0.54, 0.59, 0.025, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x141417,
      metalness: 0.35,
      roughness: 0.52,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.0125;
    scene.add(pedestal);

    const ringGeo = new THREE.RingGeometry(0.52, 0.545, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.002;
    scene.add(ring);

    let disposed = false;
    let loadedRoot: THREE.Object3D | null = null;
    let rafId = 0;
    let isInteracting = false;
    let isRenderingFrame = false;

    // On-demand render scheduler: 0 GPU work when idle, strictly <=1 RAF queued while active
    const curSph = new THREE.Spherical();
    const goalSph = new THREE.Spherical();
    const tmpOffset = new THREE.Vector3();

    const scheduleRender = () => {
      if (disposed || !activeRef.current || document.hidden || isRenderingFrame) return;
      if (rafId === 0) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    scheduleRenderRef.current = scheduleRender;

    const renderFrame = () => {
      rafId = 0;
      if (disposed || !activeRef.current || document.hidden) return;

      isRenderingFrame = true;
      let keepGoing = false;
      try {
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
          } else {
            keepGoing = true;
          }
        }

        const moved = controls.update();
        if (moved || isInteracting) {
          keepGoing = true;
        }

        renderer.render(scene, camera);
      } finally {
        isRenderingFrame = false;
      }

      if (keepGoing) {
        scheduleRender();
      }
    };

    const onControlsStart = () => {
      isInteracting = true;
      scheduleRender();
    };
    const onControlsChange = () => {
      scheduleRender();
    };
    const onControlsEnd = () => {
      isInteracting = false;
      scheduleRender();
    };

    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);
    controls.addEventListener('end', onControlsEnd);

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        scheduleRender();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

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
          entry.mat.emissive.setHex(0xa3e635);
          entry.mat.emissiveIntensity = 0.24;
        } else {
          entry.mat.emissive.setHex(0x000000);
          entry.mat.emissiveIntensity = 0;
        }
      }
      scheduleRender();
    };
    applyMaterialsRef.current = applyMaterials;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      './muscle-body.glb',
      (gltf) => {
        if (disposed) return;
        loadedRoot = gltf.scene;
        const entries: MuscleMeshEntry[] = [];
        const allMeshes: THREE.Mesh[] = [];

        loadedRoot.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          allMeshes.push(obj);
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
        raycastTargetsRef.current = allMeshes;
        scene.add(loadedRoot);
        loadedRoot.updateMatrixWorld(true);
        applyMaterials();
        setLoading(false);
        setLoadError(null);
      },
      undefined,
      () => {
        if (disposed) return;
        setLoading(false);
        setLoadError('Could not load 3D anatomy model.');
      }
    );

    // Raycasting for tap & desktop hover (uses cached mesh list with body occlusion)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const activePointers = new Set<number>();
    let primaryTap: {
      id: number;
      x: number;
      y: number;
      maxMove: number;
      type: string;
    } | null = null;

    const pickMuscle = (clientX: number, clientY: number): MuscleId | null => {
      if (raycastTargetsRef.current.length === 0) return null;
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      // Ensure camera matrix reflects the latest OrbitControls state even before next RAF
      camera.updateMatrixWorld();
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(raycastTargetsRef.current, false);
      if (hits.length === 0) return null;

      const first = hits[0];
      const firstId = first.object.userData.muscleId as MuscleId | undefined;
      if (firstId) return firstId;

      // Front body mesh hit: allow a muscle sitting right on the surface (<= 1.5 cm),
      // but block piercing straight through the torso to back-side muscles.
      for (let i = 1; i < hits.length; i++) {
        if (hits[i].distance - first.distance > 0.015) break;
        const id = hits[i].object.userData.muscleId as MuscleId | undefined;
        if (id) return id;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      activePointers.add(e.pointerId);
      camGoalRef.current = null;
      if (activePointers.size > 1) {
        primaryTap = null; // Multi-touch pinch gesture
        return;
      }
      primaryTap = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        maxMove: 0,
        type: e.pointerType,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (primaryTap && primaryTap.id === e.pointerId) {
        const d = Math.hypot(e.clientX - primaryTap.x, e.clientY - primaryTap.y);
        if (d > primaryTap.maxMove) primaryTap.maxMove = d;
      }
      if (e.pointerType !== 'mouse' || e.buttons !== 0) return;
      const hit = pickMuscle(e.clientX, e.clientY);
      if (hit !== hoveredRef.current) {
        hoveredRef.current = hit;
        setHoveredMuscle(hit);
        renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
        applyMaterials();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      activePointers.delete(e.pointerId);
      if (!primaryTap || primaryTap.id !== e.pointerId) return;

      const tap = primaryTap;
      primaryTap = null;

      const dist = Math.max(tap.maxMove, Math.hypot(e.clientX - tap.x, e.clientY - tap.y));
      const maxSlop = tap.type === 'touch' ? 18 : 8;
      if (dist > maxSlop) return; // User was orbiting

      const hit = pickMuscle(e.clientX, e.clientY) ?? pickMuscle(tap.x, tap.y);
      if (hit) {
        onSelectRef.current(hit);
      }
    };

    const onPointerCancel = (e: PointerEvent) => {
      activePointers.delete(e.pointerId);
      if (primaryTap && primaryTap.id === e.pointerId) {
        primaryTap = null;
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerCancel);

    // Responsive container resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        scheduleRender();
      }
    });
    resizeObserver.observe(container);

    // Render initial pedestal frame
    scheduleRender();

    return () => {
      disposed = true;
      if (rafId !== 0) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.removeEventListener('end', onControlsEnd);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerCancel);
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
      raycastTargetsRef.current = [];
      scheduleRenderRef.current = () => {};
    };
  }, [retryNonce]);

  const badgeMuscleId = hoveredMuscle ?? selectedMuscle;
  const badgeInfo = badgeMuscleId ? MUSCLE_MAP[badgeMuscleId] : null;

  return (
    <div className="relative w-full h-[430px] sm:h-[460px] rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#1f2127_0%,#09090b_78%)]">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Subtle floating badge showing hovered/selected muscle name */}
      {badgeInfo && (
        <div className="pointer-events-none absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-[#09090B]/88 backdrop-blur-md border border-lime-400/45">
          <p className="text-[10px] font-bold uppercase tracking-wider text-lime-400">
            {badgeInfo.group}
          </p>
          <p className="text-xs font-bold text-white leading-tight">{badgeInfo.name}</p>
        </div>
      )}

      {/* Loading overlay while decoding 510 KB Meshopt GLB */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#09090B]/85 backdrop-blur-sm">
          <div className="w-7 h-7 rounded-full border-2 border-lime-400 border-t-transparent animate-spin" />
          <p className="text-xs font-medium text-zinc-300 mt-2.5">Loading 3D anatomy...</p>
        </div>
      )}

      {/* Error fallback if GLB or WebGL fails */}
      {loadError && !loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#09090B]/92 px-6 text-center">
          <p className="text-sm font-semibold text-white">{loadError}</p>
          <p className="text-xs text-zinc-400 mt-1">
            You can still pick any muscle from the cards below.
          </p>
          <button
            type="button"
            onClick={() => setRetryNonce((n) => n + 1)}
            className="mt-4 px-4 py-2 rounded-xl bg-lime-400 text-zinc-950 font-bold text-xs active:scale-95"
          >
            Retry 3D View
          </button>
        </div>
      )}
    </div>
  );
};
