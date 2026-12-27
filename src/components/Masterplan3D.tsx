import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  GREY_WATER_POLYGON,
  HIGHWAY_18M_POLYGON,
  INTERNAL_ROADS,
  MSEB_POLYGON,
  OPEN_SPACE_POLYGON,
  PlotStatus,
} from '../data/layoutData';
import { LivePlot } from '../hooks/useTownshipData';
import { MasterplanSvgFallback } from './MasterplanSvgFallback';

export interface CameraAction {
  type: 'zoomIn' | 'zoomOut' | 'reset' | 'resetNorth' | 'focusPlot';
  plotNumber?: number;
  nonce: number;
}

interface Masterplan3DProps {
  plots: LivePlot[];
  selectedPlotNumber: number | null;
  onSelectPlot: (plot: LivePlot) => void;
  showStatusColors: boolean;
  statusFilter: 'all' | PlotStatus;
  is3D: boolean;
  isDark: boolean;
  cameraAction: CameraAction | null;
  onZoomChange: (zoomPct: number) => void;
  onAzimuthChange: (deg: number) => void;
}

interface PlotMeshEntry {
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  borderMat: THREE.LineBasicMaterial;
  plot: LivePlot;
}

interface CameraTransition {
  active: boolean;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  progress: number;
  duration: number;
}

interface MovingCar {
  group: THREE.Group;
  start: THREE.Vector2;
  end: THREE.Vector2;
  speed: number;
  t: number;
  dir: 1 | -1;
}

const STATUS_HEX: Record<
  PlotStatus,
  { fill: number; emissive: number; edge: number }
> = {
  available: { fill: 0x059669, emissive: 0x022c22, edge: 0x34d399 },
  booked: { fill: 0xd97706, emissive: 0x451a03, edge: 0xfcd34d },
  sold: { fill: 0xdc2626, emissive: 0x450a0a, edge: 0xfca5a5 },
};

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();

function isSoftwareRenderer(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function disposeSceneResources(scene: THREE.Scene) {
  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh | THREE.Line;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      for (const m of mat) {
        if ('map' in m && m.map) (m.map as THREE.Texture).dispose();
        m.dispose();
      }
    } else if (mat) {
      if ('map' in mat && mat.map) (mat.map as THREE.Texture).dispose();
      mat.dispose();
    }
  });
  if (scene.environment) {
    scene.environment.dispose();
    scene.environment = null;
  }
}

function createExtrudedPoly(
  points: [number, number][],
  depth: number,
  bevel: boolean
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], -points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], -points[i][1]);
  }
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel,
    bevelThickness: bevel ? 0.08 : 0,
    bevelSize: bevel ? 0.1 : 0,
    bevelSegments: bevel ? 2 : 1,
  });
}

function drawPlotLabelCanvas(canvas: HTMLCanvasElement, plot: LivePlot) {
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  // Bold geometric Space Grotesk plot number with dark architectural outline
  ctx.font = '700 92px "Space Grotesk", "Manrope", system-ui, sans-serif';
  ctx.strokeStyle = 'rgba(2, 6, 23, 0.96)';
  ctx.lineWidth = 14;
  ctx.strokeText(`${plot.plotNumber}`, 256, 94);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`${plot.plotNumber}`, 256, 94);

  // Crisp Manrope area sub-label
  ctx.font = '700 38px "Manrope", system-ui, sans-serif';
  ctx.strokeStyle = 'rgba(2, 6, 23, 0.95)';
  ctx.lineWidth = 9;
  const areaLabel = `${plot.netAreaSqM.toFixed(1)} Sq.m`;
  ctx.strokeText(areaLabel, 256, 178);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText(areaLabel, 256, 178);
}

function createPlotLabelTexture(
  plot: LivePlot,
  maxAnisotropy: number
): { texture: THREE.CanvasTexture; redraw: () => void } {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  drawPlotLabelCanvas(canvas, plot);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return {
    texture: tex,
    redraw: () => {
      drawPlotLabelCanvas(canvas, plot);
      tex.needsUpdate = true;
    },
  };
}

function drawGroundSignCanvas(canvas: HTMLCanvasElement, text: string, color: string) {
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(4, 8, 18, 0.92)';
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(36, 20, canvas.width - 72, canvas.height - 40, 30);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.font = '700 58px "Space Grotesk", "Manrope", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 98);
}

function createGroundSign(
  text: string,
  x: number,
  z: number,
  rotationZ: number,
  width: number,
  height: number,
  color: string,
  maxAnisotropy: number,
  y = 0.13,
  redrawQueue?: (() => void)[]
): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 192;
  drawGroundSignCanvas(canvas, text, color);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  if (redrawQueue) {
    redrawQueue.push(() => {
      drawGroundSignCanvas(canvas, text, color);
      tex.needsUpdate = true;
    });
  }
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.rotation.z = rotationZ;
  mesh.position.set(x, y, z);
  return mesh;
}

function createPalmTree(x: number, z: number, scale = 1, castShadow = true): THREE.Group {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.scale.setScalar(scale);

  // Tapered curved trunk + collar ring
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4f35, roughness: 0.92 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 4.4, 7), trunkMat);
  trunk.position.y = 2.2;
  trunk.castShadow = castShadow;
  group.add(trunk);

  const baseRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.55, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.85 })
  );
  baseRing.position.y = 0.11;
  group.add(baseRing);

  // Lush dark-emerald crown + 7 arching palm fronds
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x155e30,
    roughness: 0.78,
    flatShading: true,
  });
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 0), leafMat);
  crown.position.y = 4.55;
  crown.scale.set(1.2, 0.65, 1.2);
  crown.castShadow = castShadow;
  group.add(crown);

  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.58, 2.5, 4), leafMat);
    frond.position.set(Math.cos(a) * 1.15, 4.35, Math.sin(a) * 1.15);
    frond.rotation.z = -Math.cos(a) * 1.18;
    frond.rotation.x = Math.sin(a) * 1.18;
    frond.castShadow = castShadow;
    group.add(frond);
  }
  return group;
}

function createStreetLamp(x: number, z: number, rotY = 0, castShadow = true): THREE.Group {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.65,
    roughness: 0.35,
  });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.45, 6), metalMat);
  plinth.position.y = 0.225;
  group.add(plinth);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 5.2, 6), metalMat);
  pole.position.y = 2.6;
  pole.castShadow = castShadow;
  group.add(pole);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.09, 0.09), metalMat);
  arm.position.set(0.6, 5.15, 0);
  group.add(arm);

  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.14, 0.28),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  head.position.set(1.1, 5.08, 0);
  group.add(head);

  return group;
}

function createCompositeCar(bodyHex: number, castShadow = true): THREE.Group {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyHex,
    roughness: 0.3,
    metalness: 0.55,
  });
  const cabinMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.18,
    metalness: 0.78,
  });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });

  // Main chassis
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.68, 4.2), bodyMat);
  chassis.position.y = 0.58;
  chassis.castShadow = castShadow;
  car.add(chassis);

  // Cabin greenhouse
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.56, 2.15), cabinMat);
  cabin.position.set(0, 1.12, -0.15);
  cabin.castShadow = castShadow;
  car.add(cabin);

  // 4 wheels
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 10);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelOffsets: [number, number][] = [
    [-0.95, 1.25],
    [0.95, 1.25],
    [-0.95, -1.25],
    [0.95, -1.25],
  ];
  for (const [wx, wz] of wheelOffsets) {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(wx, 0.32, wz);
    car.add(w);
  }

  // Headlights & Taillights
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  for (const side of [-0.62, 0.62]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.08), headMat);
    hl.position.set(side, 0.62, 2.11);
    car.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.08), tailMat);
    tl.position.set(side, 0.62, -2.11);
    car.add(tl);
  }

  return car;
}

function createParkGazebo(x: number, z: number, castShadow = true): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0.35, z);

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.85 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a26, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x9a4822, roughness: 0.6 });

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.9, 0.55, 8), stoneMat);
  plinth.position.y = 0.275;
  plinth.receiveShadow = true;
  g.add(plinth);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 3.4, 8), woodMat);
    col.position.set(Math.cos(a) * 3.4, 2.2, Math.sin(a) * 3.4);
    col.castShadow = castShadow;
    g.add(col);
  }

  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 2.4, 8), roofMat);
  roof.position.y = 5.05;
  roof.castShadow = castShadow;
  g.add(roof);

  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.7, roughness: 0.25 })
  );
  finial.position.y = 6.35;
  g.add(finial);

  return g;
}

function createRoadMarkingsAlongSegment(
  scene: THREE.Scene,
  x1: number,
  z1: number,
  x2: number,
  z2: number,
  step = 5.2,
  dashLen = 2.4,
  dashWidth = 0.26,
  y = 0.115
) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const dist = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const count = Math.floor(dist / step);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xe2e8f0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const geo = new THREE.PlaneGeometry(dashWidth, dashLen);
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const dash = new THREE.Mesh(geo, mat);
    dash.rotation.x = -Math.PI / 2;
    dash.rotation.z = angle;
    dash.position.set(x1 + dx * t, y, z1 + dz * t);
    scene.add(dash);
  }
}

function createZebraCrossing(
  scene: THREE.Scene,
  x: number,
  z: number,
  angleRad: number,
  stripeCount = 6
) {
  const mat = new THREE.MeshBasicMaterial({
    color: 0xf8fafc,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const group = new THREE.Group();
  group.position.set(x, 0.12, z);
  group.rotation.y = angleRad;
  for (let i = 0; i < stripeCount; i++) {
    const offset = (i - (stripeCount - 1) / 2) * 1.15;
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 2.8), mat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(offset, 0, 0);
    group.add(stripe);
  }
  scene.add(group);
}

export function Masterplan3D({
  plots,
  selectedPlotNumber,
  onSelectPlot,
  showStatusColors,
  statusFilter,
  is3D,
  isDark,
  cameraAction,
  onZoomChange,
  onAzimuthChange,
}: Masterplan3DProps) {
  const [useFallbackSvg, setUseFallbackSvg] = useState(false);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const plotMeshesRef = useRef<Map<number, PlotMeshEntry>>(new Map());
  const hoveredPlotRef = useRef<number | null>(null);
  const themeTargetsRef = useRef<{
    hemi: THREE.HemisphereLight;
    sun: THREE.DirectionalLight;
    rim: THREE.DirectionalLight;
    groundMat: THREE.MeshStandardMaterial;
    slabMat: THREE.MeshStandardMaterial;
    roadMat: THREE.MeshStandardMaterial;
    highwayMat: THREE.MeshStandardMaterial;
    parkMat: THREE.MeshStandardMaterial;
  } | null>(null);

  const selectedRef = useRef(selectedPlotNumber);
  const showColorsRef = useRef(showStatusColors);
  const filterRef = useRef(statusFilter);
  const onSelectRef = useRef(onSelectPlot);
  const plotsRef = useRef(plots);
  selectedRef.current = selectedPlotNumber;
  showColorsRef.current = showStatusColors;
  filterRef.current = statusFilter;
  onSelectRef.current = onSelectPlot;
  plotsRef.current = plots;

  const transitionRef = useRef<CameraTransition | null>(null);

  const animateCameraTo = useCallback(
    (endPos: THREE.Vector3, endTarget: THREE.Vector3, duration = 0.65) => {
      if (!cameraRef.current || !controlsRef.current) return;
      transitionRef.current = {
        active: true,
        startPos: cameraRef.current.position.clone(),
        endPos: endPos.clone(),
        startTarget: controlsRef.current.target.clone(),
        endTarget: endTarget.clone(),
        progress: 0,
        duration,
      };
    },
    []
  );

  const refreshPlotMaterials = useCallback(() => {
    const showStatus = showColorsRef.current;
    const selId = selectedRef.current;
    const hovId = hoveredPlotRef.current;
    const activeFilter = filterRef.current;

    for (const plot of plotsRef.current) {
      const entry = plotMeshesRef.current.get(plot.plotNumber);
      if (!entry) continue;
      entry.plot = plot;

      const isSelected = plot.plotNumber === selId;
      const isHovered = plot.plotNumber === hovId;
      const matchesFilter = activeFilter === 'all' || plot.status === activeFilter;
      const palette = STATUS_HEX[plot.status];

      entry.material.opacity = matchesFilter ? 1 : 0.22;
      entry.material.transparent = !matchesFilter;

      if (isSelected) {
        entry.material.color.setHex(0x10b981);
        entry.material.emissive.setHex(0x047857);
        entry.material.emissiveIntensity = 0.55;
        entry.borderMat.color.setHex(0xffffff);
        entry.mesh.position.y = 0.34;
      } else if (isHovered) {
        entry.material.color.setHex(showStatus ? palette.fill : 0x2563eb);
        entry.material.emissive.setHex(showStatus ? palette.edge : 0x1d4ed8);
        entry.material.emissiveIntensity = 0.32;
        entry.borderMat.color.setHex(0xffffff);
        entry.mesh.position.y = 0.16;
      } else if (showStatus) {
        entry.material.color.setHex(palette.fill);
        entry.material.emissive.setHex(palette.emissive);
        entry.material.emissiveIntensity = 0.35;
        entry.borderMat.color.setHex(palette.edge);
        entry.mesh.position.y = 0;
      } else {
        const baseHex = plot.status === 'available' ? 0x0c3822 : 0x291d16;
        entry.material.color.setHex(baseHex);
        entry.material.emissive.setHex(0x020617);
        entry.material.emissiveIntensity = 0.1;
        entry.borderMat.color.setHex(0xd97706);
        entry.mesh.position.y = 0;
      }
    }
  }, []);

  // Initialize Three.js WebGL scene ONCE (with safe fallback if WebGL is unavailable or blocked)
  useEffect(() => {
    if (useFallbackSvg) return;
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const canvas = document.createElement('canvas');
    const contextAttrs: WebGLContextAttributes = {
      alpha: false,
      antialias: true,
      powerPreference: 'default',
      failIfMajorPerformanceCaveat: false,
    };
    const gl =
      (canvas.getContext('webgl2', contextAttrs) as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl', contextAttrs) as WebGLRenderingContext | null);

    if (!gl || gl.isContextLost()) {
      setUseFallbackSvg(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl,
        antialias: true,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
      });
    } catch {
      setUseFallbackSvg(true);
      return;
    }

    const isSoftwareGl = isSoftwareRenderer(gl);

    const scene = new THREE.Scene();
    const bgHex = isDark ? 0x04070f : 0xcbd5e1;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.Fog(bgHex, 480, 1050);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.8, 1200);
    // Start directly overhead facing the full 108m x 188m layout cleanly
    camera.position.set(0, 265, 16);
    cameraRef.current = camera;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.98;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Subtle studio IBL (low intensity so dark colors remain deep & saturated, never chalky)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environmentIntensity = isDark ? 0.16 : 0.55;
    roomEnv.dispose();
    pmrem.dispose();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2.22;
    controls.minDistance = 28;
    controls.maxDistance = 360;
    controls.screenSpacePanning = true;
    controls.target.set(0, 0, -4);
    controls.update();
    controlsRef.current = controls;

    // Cancel camera flights when user manually interacts
    const onControlStart = () => {
      transitionRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // High-contrast architectural dark/daylight rig
    const hemi = new THREE.HemisphereLight(
      isDark ? 0x64748b : 0xf8fafc,
      isDark ? 0x020617 : 0x334155,
      isDark ? 0.42 : 0.95
    );
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, isDark ? 1.15 : 1.45);
    sun.position.set(75, 155, 65);
    sun.castShadow = !isSoftwareGl;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 15;
    sun.shadow.camera.far = 380;
    sun.shadow.camera.left = -135;
    sun.shadow.camera.right = 135;
    sun.shadow.camera.top = 135;
    sun.shadow.camera.bottom = -135;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, isDark ? 0.36 : 0.25);
    rimLight.position.set(-80, 60, -90);
    scene.add(rimLight);

    // Deep dark surrounding terrain (never washed out)
    const groundMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x0a1117 : 0x263b2b,
      roughness: 0.96,
      metalness: 0.04,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(860, 860), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.14;
    ground.receiveShadow = true;
    scene.add(ground);

    // Township base slab underneath plots & roads
    const slabMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x111722 : 0x36342f,
      roughness: 0.92,
    });
    const estateSlab = new THREE.Mesh(new THREE.BoxGeometry(128, 0.24, 212), slabMat);
    estateSlab.position.set(-4, -0.12, -2);
    estateSlab.receiveShadow = true;
    scene.add(estateSlab);

    // --- ROADS (Exact AutoCAD polygons in real-world meters) ---
    const internalRoadMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x161e2e : 0x333c4a,
      roughness: 0.88,
    });
    const highwayMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x0f1522 : 0x262e3b,
      roughness: 0.9,
    });

    // 18.000M WIDE APPROACH HIGHWAY (West)
    const hwGeo = createExtrudedPoly(HIGHWAY_18M_POLYGON, 0.1, false);
    const hwMesh = new THREE.Mesh(hwGeo, highwayMat);
    hwMesh.rotation.x = -Math.PI / 2;
    hwMesh.position.y = -0.01;
    hwMesh.receiveShadow = true;
    scene.add(hwMesh);

    // Highway median curb strip
    const median = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.2, 210),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.72 })
    );
    median.position.set(-61.2, 0.09, -11);
    median.rotation.y = -0.025;
    scene.add(median);

    // 5 Exact Internal 9.000M WIDE ROADS
    for (const road of INTERNAL_ROADS) {
      const rGeo = createExtrudedPoly(road.points, 0.09, false);
      const rMesh = new THREE.Mesh(rGeo, internalRoadMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.position.y = 0;
      rMesh.receiveShadow = true;
      scene.add(rMesh);
    }

    // Crisp white dashed lane centerlines along all roads
    createRoadMarkingsAlongSegment(scene, -57.0, -112, -55.0, 26, 6.0, 2.8, 0.28);
    createRoadMarkingsAlongSegment(scene, -65.5, -112, -63.5, 26, 6.0, 2.8, 0.28);
    createRoadMarkingsAlongSegment(scene, -2.3, -81, 3.0, 54, 5.2, 2.4, 0.24); // Central spine 9m
    createRoadMarkingsAlongSegment(scene, 5.5, -60.8, 45.5, -56.9, 5.0, 2.2, 0.22); // NE 9m
    createRoadMarkingsAlongSegment(scene, 8.5, 19.6, 49.0, 30.2, 5.0, 2.2, 0.22); // SE 9m
    createRoadMarkingsAlongSegment(scene, -47.5, 47.4, 35.5, 69.0, 5.2, 2.4, 0.24); // South main 9m
    createRoadMarkingsAlongSegment(scene, 32.8, 74.5, 33.5, 91.5, 4.5, 2.0, 0.22); // SE connector 9m

    // Zebra crossings at main junctions
    createZebraCrossing(scene, -50.8, 47.4, Math.PI / 2 - 0.24, 6);
    createZebraCrossing(scene, 3.6, -60.5, Math.PI / 2 + 0.08, 5);
    createZebraCrossing(scene, 6.5, 19.6, Math.PI / 2 - 0.24, 5);
    createZebraCrossing(scene, 2.7, 55.2, 0.24, 5);
    createZebraCrossing(scene, 32.8, 74.2, 0.24, 5);

    // Track all canvas text redraw callbacks so Space Grotesk / Manrope crisp up after webfont load
    const fontRedrawCallbacks: (() => void)[] = [];

    // Road & Adjoining Khasra Ground Labels
    scene.add(
      createGroundSign(
        '18.00M WIDE APPROACH ROAD',
        -61.2,
        -24,
        Math.PI / 2 - 0.03,
        46,
        5.2,
        '#fbbf24',
        maxAniso,
        0.13,
        fontRedrawCallbacks
      )
    );
    scene.add(
      createGroundSign('9.00M WIDE ROAD', 0.4, -14, Math.PI / 2 - 0.04, 26, 3.8, '#f1f5f9', maxAniso, 0.13, fontRedrawCallbacks)
    );
    scene.add(
      createGroundSign('9.00M WIDE ROAD', 25, -59, -0.09, 22, 3.5, '#f1f5f9', maxAniso, 0.13, fontRedrawCallbacks)
    );
    scene.add(
      createGroundSign('9.00M WIDE ROAD', 29, 25, -0.25, 22, 3.5, '#f1f5f9', maxAniso, 0.13, fontRedrawCallbacks)
    );
    scene.add(
      createGroundSign('9.00M WIDE ROAD', -10, 57.5, -0.25, 24, 3.6, '#f1f5f9', maxAniso, 0.13, fontRedrawCallbacks)
    );
    scene.add(
      createGroundSign('KH. NO. 281', -26, -101, 0, 18, 3.6, '#cbd5e1', maxAniso, 0.13, fontRedrawCallbacks)
    );
    scene.add(
      createGroundSign('KH. NO. 285', 26, -88, 0, 18, 3.6, '#cbd5e1', maxAniso, 0.13, fontRedrawCallbacks)
    );
    scene.add(
      createGroundSign('SANCT. LAYOUT KH. NO. 286/2 PT.', 58, -14, Math.PI / 2, 42, 3.8, '#cbd5e1', maxAniso, 0.13, fontRedrawCallbacks)
    );
    scene.add(
      createGroundSign('KH. NO. 287', -14, 92, -0.25, 20, 3.8, '#cbd5e1', maxAniso, 0.13, fontRedrawCallbacks)
    );

    // --- 3D CENTRAL OPEN SPACE PARK (1,682.888 Sq.m — Exact CAD Polygon) ---
    const parkGeo = createExtrudedPoly(OPEN_SPACE_POLYGON.points, 0.34, true);
    const parkMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x0c4a26 : 0x1f6b36,
      roughness: 0.9,
    });
    const parkMesh = new THREE.Mesh(parkGeo, parkMat);
    parkMesh.rotation.x = -Math.PI / 2;
    parkMesh.receiveShadow = true;
    scene.add(parkMesh);

    themeTargetsRef.current = {
      hemi,
      sun,
      rim: rimLight,
      groundMat,
      slabMat,
      roadMat: internalRoadMat,
      highwayMat,
      parkMat,
    };

    const [parkCx, parkCz] = OPEN_SPACE_POLYGON.centroid;
    // Cobblestone jogging ring inside Open Space
    const trackRing = new THREE.Mesh(
      new THREE.RingGeometry(10.5, 12.6, 36),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.88 })
    );
    trackRing.rotation.x = -Math.PI / 2;
    trackRing.position.set(parkCx + 1, 0.44, parkCz + 1);
    trackRing.receiveShadow = true;
    scene.add(trackRing);

    // 3D Octagonal Gazebo Pavilion at heart of Open Space
    scene.add(createParkGazebo(parkCx + 1, parkCz + 1, !isSoftwareGl));

    // Park label
    scene.add(
      createGroundSign(
        'OPEN SPACE · 1,682.89 Sq.m',
        parkCx + 1,
        parkCz - 13.5,
        -0.08,
        29,
        4.3,
        '#4ade80',
        maxAniso,
        0.48,
        fontRedrawCallbacks
      )
    );

    // --- 3D MSEB SUBSTATION & GREY WATER PLANT (Exact 5m x 5m CAD Footprints) ---
    const msebMesh = new THREE.Mesh(
      createExtrudedPoly(MSEB_POLYGON.points, 1.1, true),
      new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.72, metalness: 0.18 })
    );
    msebMesh.rotation.x = -Math.PI / 2;
    msebMesh.castShadow = !isSoftwareGl;
    scene.add(msebMesh);
    scene.add(
      createGroundSign('MSEB', MSEB_POLYGON.centroid[0], MSEB_POLYGON.centroid[1], 0, 5.4, 2.2, '#fda4af', maxAniso, 1.25, fontRedrawCallbacks)
    );

    const gwMesh = new THREE.Mesh(
      createExtrudedPoly(GREY_WATER_POLYGON.points, 0.95, true),
      new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.68, metalness: 0.22 })
    );
    gwMesh.rotation.x = -Math.PI / 2;
    gwMesh.castShadow = !isSoftwareGl;
    scene.add(gwMesh);
    scene.add(
      createGroundSign('GREY WATER', GREY_WATER_POLYGON.centroid[0], GREY_WATER_POLYGON.centroid[1], 0, 6.4, 2.2, '#93c5fd', maxAniso, 1.1, fontRedrawCallbacks)
    );

    // --- ALL 59 EXTRUDED 3D PLOT MESHES (Exact AutoCAD Polygons) ---
    plotMeshesRef.current.clear();
    for (const plot of plotsRef.current) {
      const geo = createExtrudedPoly(plot.points, 0.48, true);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x059669,
        roughness: 0.76,
        metalness: 0.04,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = true;
      mesh.userData = { plotNumber: plot.plotNumber };
      scene.add(mesh);

      // Crisp perimeter boundary line in local rotated space (x, -z, 0.58)
      const borderPts = [...plot.points, plot.points[0]].map(
        ([px, pz]) => new THREE.Vector3(px, -pz, 0.58)
      );
      const borderGeo = new THREE.BufferGeometry().setFromPoints(borderPts);
      const borderMat = new THREE.LineBasicMaterial({ color: 0x34d399 });
      const borderLine = new THREE.Line(borderGeo, borderMat);
      mesh.add(borderLine);

      // High-contrast plot number & Sq.m canvas texture label floating flush on top
      const { texture: labelTex, redraw } = createPlotLabelTexture(plot, maxAniso);
      fontRedrawCallbacks.push(redraw);
      const labelW = Math.min(Math.max(plot.widthM * 0.76, 6.6), 17.5);
      const labelH = labelW * 0.5;
      const labelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(labelW, labelH),
        new THREE.MeshBasicMaterial({
          map: labelTex,
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        })
      );
      labelMesh.position.set(plot.centroid[0], -plot.centroid[1], 0.6);
      mesh.add(labelMesh);

      plotMeshesRef.current.set(plot.plotNumber, {
        mesh,
        material: mat,
        borderMat,
        plot,
      });
    }

    // Re-render all 3D canvas text once Space Grotesk & Manrope fonts finish loading
    let fontsCancelled = false;
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(() => {
        if (fontsCancelled) return;
        for (const fn of fontRedrawCallbacks) fn();
      });
    }

    // --- COMPOSITE 3D PALM TREES & LED STREETLAMPS ---
    const palmCoords: [number, number, number][] = [
      // Along 18m highway west & east verges
      [-51.8, -88, 0.92],
      [-51.2, -62, 0.9],
      [-50.5, -36, 0.94],
      [-49.8, -10, 0.9],
      [-49.2, 16, 0.92],
      [-52.6, 56, 0.92],
      [-72.5, -82, 1.05],
      [-71.5, -46, 1.0],
      [-70.5, -10, 1.05],
      [-70.0, 26, 1.0],
      [-73.5, 62, 1.05],
      // Along central 9m road
      [-5.6, -70, 0.78],
      [-4.2, -40, 0.78],
      [-2.8, -10, 0.78],
      [-1.4, 20, 0.78],
      [-0.2, 46, 0.78],
      // Park perimeter lush grove
      [10, -24, 0.95],
      [21, -28, 0.92],
      [37, -26, 0.98],
      [44, -14, 0.92],
      [43, 0, 0.96],
      [24, -4, 0.92],
      [11, -10, 0.95],
    ];
    for (const [px, pz, sc] of palmCoords) {
      scene.add(createPalmTree(px, pz, sc, !isSoftwareGl));
    }

    // Modern LED Streetlamps along internal roads & highway
    const lampSpecs: [number, number, number][] = [
      [-52.0, -75, Math.PI],
      [-50.6, -24, Math.PI],
      [-49.4, 24, Math.PI],
      [-4.8, -55, 0],
      [-3.2, -25, 0],
      [-1.8, 5, 0],
      [-0.4, 34, 0],
      [16, -63, -Math.PI / 2],
      [36, -61, -Math.PI / 2],
      [18, 22, -Math.PI / 2],
      [38, 27, -Math.PI / 2],
      [-22, 52, Math.PI / 2],
      [16, 61, Math.PI / 2],
    ];
    for (const [lx, lz, rot] of lampSpecs) {
      scene.add(createStreetLamp(lx, lz, rot, !isSoftwareGl));
    }

    // --- 5 ANIMATED MULTI-PART 3D CARS CRUISING ALONG ROADS ---
    const cars: MovingCar[] = [
      {
        group: createCompositeCar(0xf8fafc, !isSoftwareGl),
        start: new THREE.Vector2(-56.8, -108),
        end: new THREE.Vector2(-54.8, 26),
        speed: 0.085,
        t: 0.18,
        dir: 1,
      },
      {
        group: createCompositeCar(0x334155, !isSoftwareGl),
        start: new THREE.Vector2(-65.4, -108),
        end: new THREE.Vector2(-63.4, 26),
        speed: 0.095,
        t: 0.72,
        dir: -1,
      },
      {
        group: createCompositeCar(0xe2e8f0, !isSoftwareGl),
        start: new THREE.Vector2(-2.2, -79),
        end: new THREE.Vector2(3.0, 52),
        speed: 0.068,
        t: 0.42,
        dir: 1,
      },
      {
        group: createCompositeCar(0x3b82f6, !isSoftwareGl),
        start: new THREE.Vector2(-46, 47.6),
        end: new THREE.Vector2(34, 68.4),
        speed: 0.075,
        t: 0.65,
        dir: -1,
      },
      {
        group: createCompositeCar(0xfef3c7, !isSoftwareGl),
        start: new THREE.Vector2(8.5, 19.8),
        end: new THREE.Vector2(47, 29.8),
        speed: 0.11,
        t: 0.25,
        dir: 1,
      },
    ];
    for (const c of cars) scene.add(c.group);

    refreshPlotMaterials();

    // --- RAYCASTING HOVER & CLICK SELECTION ---
    const raycaster = new THREE.Raycaster();
    let downX = 0;
    let downY = 0;
    let lastHoverTs = 0;

    const pickPlotAt = (clientX: number, clientY: number): number | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const targets = Array.from(plotMeshesRef.current.values()).map((e) => e.mesh);
      const hits = raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        return (hits[0].object.userData.plotNumber as number) ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTs < 35) return;
      lastHoverTs = now;
      const hit = pickPlotAt(e.clientX, e.clientY);
      if (hit !== hoveredPlotRef.current) {
        hoveredPlotRef.current = hit;
        renderer.domElement.style.cursor = hit !== null ? 'pointer' : 'grab';
        refreshPlotMaterials();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
        const hit = pickPlotAt(e.clientX, e.clientY);
        if (hit !== null) {
          const found = plotsRef.current.find((p) => p.plotNumber === hit);
          if (found) onSelectRef.current(found);
        }
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallbackSvg(true);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    // Pre-warm shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // --- ANIMATION LOOP (with Software-WebGL afterDraw pacing guard) ---
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let lastZoomReported = -1;
    let lastAzimuthReported = -999;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Update cruising cars along exact road vectors
      for (const c of cars) {
        c.t += c.speed * c.dir * dt;
        if (c.t > 1) c.t = 0;
        if (c.t < 0) c.t = 1;
        const cx = THREE.MathUtils.lerp(c.start.x, c.end.x, c.t);
        const cz = THREE.MathUtils.lerp(c.start.y, c.end.y, c.t);
        const dx = (c.end.x - c.start.x) * c.dir;
        const dz = (c.end.y - c.start.y) * c.dir;
        c.group.position.set(cx, 0.08, cz);
        c.group.rotation.y = Math.atan2(dx, dz);
      }

      // Smooth cubic ease-out camera transition
      const tr = transitionRef.current;
      if (tr?.active) {
        tr.progress = Math.min(1, tr.progress + dt / tr.duration);
        const ease = 1 - Math.pow(1 - tr.progress, 3);
        camera.position.lerpVectors(tr.startPos, tr.endPos, ease);
        controls.target.lerpVectors(tr.startTarget, tr.endTarget, ease);
        if (tr.progress >= 1) tr.active = false;
      }

      controls.update();

      // Report zoom percentage & compass azimuth cleanly
      const dist = camera.position.distanceTo(controls.target);
      const pct = Math.round(THREE.MathUtils.clamp(((360 - dist) / 332) * 140 + 18, 15, 200));
      if (Math.abs(pct - lastZoomReported) >= 1) {
        lastZoomReported = pct;
        onZoomChange(pct);
      }

      const azDeg = Math.round(THREE.MathUtils.radToDeg(controls.getAzimuthalAngle()));
      if (Math.abs(azDeg - lastAzimuthReported) >= 1) {
        lastAzimuthReported = azDeg;
        onAzimuthChange(azDeg);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      fontsCancelled = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      disposeSceneResources(scene);
      plotMeshesRef.current.clear();
      themeTargetsRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [useFallbackSvg, onAzimuthChange, onZoomChange, refreshPlotMaterials]);

  // Sync Dark / Light scene sky, fog, lighting & ground contrast dynamically
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const hex = isDark ? 0x04070f : 0xcbd5e1;
    scene.background = new THREE.Color(hex);
    scene.fog = new THREE.Fog(hex, 480, 1050);
    scene.environmentIntensity = isDark ? 0.16 : 0.55;

    const t = themeTargetsRef.current;
    if (t) {
      t.hemi.color.setHex(isDark ? 0x64748b : 0xf8fafc);
      t.hemi.groundColor.setHex(isDark ? 0x020617 : 0x334155);
      t.hemi.intensity = isDark ? 0.42 : 0.95;
      t.sun.intensity = isDark ? 1.15 : 1.45;
      t.rim.intensity = isDark ? 0.36 : 0.25;
      t.groundMat.color.setHex(isDark ? 0x0a1117 : 0x263b2b);
      t.slabMat.color.setHex(isDark ? 0x111722 : 0x36342f);
      t.roadMat.color.setHex(isDark ? 0x161e2e : 0x333c4a);
      t.highwayMat.color.setHex(isDark ? 0x0f1522 : 0x262e3b);
      t.parkMat.color.setHex(isDark ? 0x0c4a26 : 0x1f6b36);
    }
  }, [isDark]);

  // Sync live plot statuses, selection, and status toggle
  useEffect(() => {
    refreshPlotMaterials();
  }, [plots, selectedPlotNumber, showStatusColors, statusFilter, refreshPlotMaterials]);

  // Smooth 2D Top-Down ↔ 3D Isometric Perspective switch
  useEffect(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const target = ctrl.target.clone();
    const dist = cam.position.distanceTo(target);
    if (is3D) {
      _vec3A.set(-dist * 0.34, dist * 0.62, dist * 0.7);
      animateCameraTo(target.clone().add(_vec3A), target, 0.72);
    } else {
      _vec3A.set(0, dist, 6);
      animateCameraTo(target.clone().add(_vec3A), target, 0.72);
    }
  }, [is3D, animateCameraTo]);

  // Execute camera button actions (zoomIn, zoomOut, reset, resetNorth, focusPlot)
  useEffect(() => {
    if (!cameraAction || !cameraRef.current || !controlsRef.current) return;
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    const target = ctrl.target.clone();
    _vec3B.copy(cam.position).sub(target);
    const dist = _vec3B.length();

    if (cameraAction.type === 'zoomIn') {
      _vec3B.setLength(Math.max(28, dist * 0.72));
      animateCameraTo(target.clone().add(_vec3B), target, 0.35);
    } else if (cameraAction.type === 'zoomOut') {
      _vec3B.setLength(Math.min(350, dist * 1.35));
      animateCameraTo(target.clone().add(_vec3B), target, 0.35);
    } else if (cameraAction.type === 'reset') {
      const origin = new THREE.Vector3(0, 0, -4);
      const pos = is3D ? new THREE.Vector3(-82, 152, 168) : new THREE.Vector3(0, 265, 16);
      animateCameraTo(pos, origin, 0.68);
    } else if (cameraAction.type === 'resetNorth') {
      const pos = is3D
        ? target.clone().add(new THREE.Vector3(0, dist * 0.68, dist * 0.72))
        : target.clone().add(new THREE.Vector3(0, dist, 6));
      animateCameraTo(pos, target, 0.5);
    } else if (cameraAction.type === 'focusPlot' && cameraAction.plotNumber != null) {
      const found = plotsRef.current.find((p) => p.plotNumber === cameraAction.plotNumber);
      if (found) {
        const focusTarget = new THREE.Vector3(found.centroid[0], 0.5, found.centroid[1]);
        const pos = is3D
          ? focusTarget.clone().add(new THREE.Vector3(-22, 46, 46))
          : focusTarget.clone().add(new THREE.Vector3(0, 68, 4));
        animateCameraTo(pos, focusTarget, 0.75);
      }
    }
  }, [cameraAction, is3D, animateCameraTo]);

  if (useFallbackSvg) {
    return (
      <MasterplanSvgFallback
        plots={plots}
        selectedPlotNumber={selectedPlotNumber}
        onSelectPlot={onSelectPlot}
        showStatusColors={showStatusColors}
        statusFilter={statusFilter}
        is3D={is3D}
        isDark={isDark}
        cameraAction={cameraAction}
        onZoomChange={onZoomChange}
        onAzimuthChange={onAzimuthChange}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative h-full w-full touch-none select-none overflow-hidden"
      aria-label="Interactive 3D Plot Masterplan"
    />
  );
}
