import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  THREE_D_CAMERA_PRESETS,
  THREE_D_FINISHES,
  type ThreeDCameraPresetId,
  type ThreeDFinishId,
  type ThreeDSceneId,
} from './threeDModel';

// Pre-allocated math helpers at module scope (zero GC in render loop)
const _offset = new THREE.Vector3();
const _spherical = new THREE.Spherical();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

export interface ThreeEngineCallbacks {
  onContextLost: () => void;
  onContextRestored: () => void;
  onSoftwareGlDetected?: (isSoftware: boolean) => void;
}

export interface ThreeEngineController {
  setScene: (sceneId: ThreeDSceneId) => void;
  setFinish: (finishId: ThreeDFinishId) => void;
  setExploded: (amount: number) => void;
  applyPreset: (presetId: ThreeDCameraPresetId) => void;
  setAutoRotate: (enabled: boolean) => void;
  setDarkSurface: (isDark: boolean) => void;
  rotateBy: (dAzimuth: number, dPolar: number) => void;
  zoomBy: (factor: number) => void;
  resetCamera: () => void;
  dispose: () => void;
}

export function detectWebGLSupport(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: true };
  }
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ??
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function createRadialShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 122);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
    grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.16)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createOledDisplayTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07101f';
    ctx.fillRect(0, 0, 512, 256);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 32; x < 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }

    // Acoustic waveform bars
    const heights = [48, 86, 128, 94, 152, 118, 76, 140, 108, 66, 98, 54];
    heights.forEach((h, i) => {
      const bx = 56 + i * 34;
      const by = 188 - h;
      const grad = ctx.createLinearGradient(0, by, 0, 188);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(1, '#0284c7');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(bx, by, 18, h, 6);
      ctx.fill();
    });

    // Clean UI header inside OLED screen
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 24px sans-serif';
    ctx.fillText('KAYAN STUDIO POD', 48, 46);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 18px monospace';
    ctx.fillText('360° PBR · 48kHz', 310, 46);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 16px monospace';
    ctx.fillText('STAGE 06 · PROCEDURAL 3D', 48, 228);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createWoodPlankTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d8cbb8';
    ctx.fillRect(0, 0, 512, 512);
    const plankCount = 8;
    const h = 512 / plankCount;
    for (let i = 0; i < plankCount; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#d5c7b2' : '#cfc0a9';
      ctx.fillRect(0, i * h, 512, h - 2);
      ctx.fillStyle = 'rgba(71, 56, 38, 0.16)';
      ctx.fillRect(0, (i + 1) * h - 2, 512, 2);
      // Subtle grain streaks
      ctx.strokeStyle = 'rgba(110, 88, 62, 0.09)';
      ctx.lineWidth = 1.5;
      for (let g = 0; g < 6; g++) {
        ctx.beginPath();
        const y = i * h + 8 + g * 9;
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(170, y + (g % 2 ? 3 : -3), 340, y - (g % 2 ? 2 : -2), 512, y);
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

interface ExplodablePart {
  obj: THREE.Object3D;
  baseY: number;
  explodeOffsetY: number;
}

interface SceneBuildResult {
  group: THREE.Group;
  bodyMaterials: THREE.MeshPhysicalMaterial[];
  accentMaterials: THREE.MeshStandardMaterial[];
  explodable: ExplodablePart[];
  disposables: Array<{ dispose: () => void }>;
}

/**
 * Builds the 9-part composite procedural Kayan Studio Pod (Product Viewer).
 * Pivoted cleanly at y = 0 so it sits flush on the studio stage.
 */
function buildProductPodGroup(
  finish: (typeof THREE_D_FINISHES)[number],
  maxAnisotropy: number,
  isSoftwareGl: boolean,
): SceneBuildResult {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const explodable: ExplodablePart[] = [];

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: finish.bodyHex,
    metalness: finish.metalness,
    roughness: finish.roughness,
    clearcoat: 0.45,
    clearcoatRoughness: 0.2,
  });
  const matteRubberMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.08,
    roughness: 0.88,
  });
  const brushedTrimMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    metalness: 0.94,
    roughness: 0.16,
    anisotropy: 0.65,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: finish.accentHex,
    emissive: finish.accentHex,
    emissiveIntensity: 0.65,
    metalness: 0.3,
    roughness: 0.25,
  });
  const oledTex = createOledDisplayTexture(maxAnisotropy);
  const oledMat = new THREE.MeshStandardMaterial({
    map: oledTex,
    emissiveMap: oledTex,
    emissive: 0xffffff,
    emissiveIntensity: 0.55,
    roughness: 0.12,
    metalness: 0.1,
  });
  const glassDomeMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    metalness: 0.05,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.72,
    transparent: true,
    opacity: isSoftwareGl ? 0.34 : 0.96,
    ior: 1.5,
    thickness: 0.4,
    clearcoat: 1.0,
    depthWrite: false,
  });

  disposables.push(bodyMat, matteRubberMat, brushedTrimMat, accentMat, oledTex, oledMat, glassDomeMat);

  // Part 1: Silicone anti-vibration base ring (grounded flush at y=0)
  const baseGeo = new THREE.CylinderGeometry(1.06, 1.12, 0.14, 48);
  const baseMesh = new THREE.Mesh(baseGeo, matteRubberMat);
  baseMesh.position.y = 0.07;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);
  disposables.push(baseGeo);
  explodable.push({ obj: baseMesh, baseY: 0.07, explodeOffsetY: -0.18 });

  // Part 2: Primary beveled extruded rounded-square acoustic chassis
  const roundedRect = new THREE.Shape();
  const s = 1.02;
  const r = 0.34;
  roundedRect.moveTo(-s + r, -s);
  roundedRect.lineTo(s - r, -s);
  roundedRect.quadraticCurveTo(s, -s, s, -s + r);
  roundedRect.lineTo(s, s - r);
  roundedRect.quadraticCurveTo(s, s, s - r, s);
  roundedRect.lineTo(-s + r, s);
  roundedRect.quadraticCurveTo(-s, s, -s, s - r);
  roundedRect.lineTo(-s, -s + r);
  roundedRect.quadraticCurveTo(-s, -s, -s + r, -s);

  const hullGeo = new THREE.ExtrudeGeometry(roundedRect, {
    depth: 0.62,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 4,
    curveSegments: 16,
  });
  hullGeo.rotateX(-Math.PI / 2);
  const hullMesh = new THREE.Mesh(hullGeo, bodyMat);
  hullMesh.position.y = 0.22;
  hullMesh.castShadow = true;
  hullMesh.receiveShadow = true;
  group.add(hullMesh);
  disposables.push(hullGeo);
  explodable.push({ obj: hullMesh, baseY: 0.22, explodeOffsetY: 0.08 });

  // Part 3: Recessed OLED front screen face + bezel
  const bezelGeo = new THREE.BoxGeometry(1.36, 0.5, 0.08);
  const bezelMesh = new THREE.Mesh(bezelGeo, matteRubberMat);
  bezelMesh.position.set(0, 0.54, 1.08);
  group.add(bezelMesh);
  disposables.push(bezelGeo);

  const screenGeo = new THREE.PlaneGeometry(1.24, 0.42);
  const screenMesh = new THREE.Mesh(screenGeo, oledMat);
  screenMesh.position.set(0, 0.54, 1.125);
  group.add(screenMesh);
  disposables.push(screenGeo);
  explodable.push({ obj: bezelMesh, baseY: 0.54, explodeOffsetY: 0.08 });
  explodable.push({ obj: screenMesh, baseY: 0.54, explodeOffsetY: 0.08 });

  // Part 4: Illuminated perimeter status light ring
  const ringGeo = new THREE.TorusGeometry(0.86, 0.032, 16, 64);
  ringGeo.rotateX(Math.PI / 2);
  const ringMesh = new THREE.Mesh(ringGeo, accentMat);
  ringMesh.position.y = 0.94;
  group.add(ringMesh);
  disposables.push(ringGeo);
  explodable.push({ obj: ringMesh, baseY: 0.94, explodeOffsetY: 0.48 });

  // Part 5: Perforated acoustic speaker crown (LatheGeometry)
  const crownPts = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.82, 0.0),
    new THREE.Vector2(0.76, 0.12),
    new THREE.Vector2(0.64, 0.16),
    new THREE.Vector2(0.42, 0.16),
    new THREE.Vector2(0.42, 0.06),
  ];
  const crownGeo = new THREE.LatheGeometry(crownPts, 48);
  const crownMesh = new THREE.Mesh(crownGeo, matteRubberMat);
  crownMesh.position.y = 0.94;
  crownMesh.castShadow = true;
  group.add(crownMesh);
  disposables.push(crownGeo);
  explodable.push({ obj: crownMesh, baseY: 0.94, explodeOffsetY: 0.72 });

  // Part 6: Precision knurled rotary aluminum dial (LatheGeometry)
  const dialPts = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.36, 0),
    new THREE.Vector2(0.38, 0.05),
    new THREE.Vector2(0.38, 0.22),
    new THREE.Vector2(0.34, 0.26),
    new THREE.Vector2(0.01, 0.26),
  ];
  const dialGeo = new THREE.LatheGeometry(dialPts, 40);
  const dialMesh = new THREE.Mesh(dialGeo, brushedTrimMat);
  dialMesh.position.y = 1.04;
  dialMesh.castShadow = true;
  group.add(dialMesh);
  disposables.push(dialGeo);
  explodable.push({ obj: dialMesh, baseY: 1.04, explodeOffsetY: 1.08 });

  // Part 7: Dial index notch accent
  const notchGeo = new THREE.BoxGeometry(0.05, 0.04, 0.18);
  const notchMesh = new THREE.Mesh(notchGeo, accentMat);
  notchMesh.position.set(0, 1.31, 0.18);
  group.add(notchMesh);
  disposables.push(notchGeo);
  explodable.push({ obj: notchMesh, baseY: 1.31, explodeOffsetY: 1.08 });

  // Part 8: Tactile hardware control buttons (3 side keys via InstancedMesh-ready mini cylinders)
  const keyGeo = new THREE.CylinderGeometry(0.065, 0.075, 0.07, 20);
  const keyOffsets = [-0.46, 0, 0.46];
  keyOffsets.forEach((kx) => {
    const keyMesh = new THREE.Mesh(keyGeo, brushedTrimMat);
    keyMesh.position.set(kx, 0.97, 0.72);
    group.add(keyMesh);
    explodable.push({ obj: keyMesh, baseY: 0.97, explodeOffsetY: 0.48 });
  });
  disposables.push(keyGeo);

  // Part 9: Protective acoustic sapphire-glass rim cap
  const domeGeo = new THREE.CylinderGeometry(0.41, 0.43, 0.05, 36);
  const domeMesh = new THREE.Mesh(domeGeo, glassDomeMat);
  domeMesh.position.y = 1.33;
  domeMesh.renderOrder = 2;
  group.add(domeMesh);
  disposables.push(domeGeo);
  explodable.push({ obj: domeMesh, baseY: 1.33, explodeOffsetY: 1.34 });

  return {
    group,
    bodyMaterials: [bodyMat],
    accentMaterials: [accentMat],
    explodable,
    disposables,
  };
}

/**
 * Builds a compact, lightweight 11-part Shared Agent Office 3D Diorama.
 * Not a heavyweight showroom — grounded cleanly at y = 0.
 */
function buildSharedOfficeGroup(
  finish: (typeof THREE_D_FINISHES)[number],
  maxAnisotropy: number,
): SceneBuildResult {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const explodable: ExplodablePart[] = [];

  const woodTex = createWoodPlankTexture(maxAnisotropy);
  const floorMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.78,
    metalness: 0.04,
  });
  const deskMat = new THREE.MeshPhysicalMaterial({
    color: finish.bodyHex,
    metalness: finish.metalness * 0.6,
    roughness: Math.min(0.65, finish.roughness + 0.18),
    clearcoat: 0.25,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.85,
    metalness: 0.05,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.45,
    metalness: 0.65,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: finish.accentHex,
    emissive: finish.accentHex,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.35,
  });

  disposables.push(woodTex, floorMat, deskMat, wallMat, frameMat, accentMat);

  // 1. Studio Floor Slab (grounded at y = 0)
  const floorGeo = new THREE.BoxGeometry(4.8, 0.14, 3.8);
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.y = 0.07;
  floorMesh.receiveShadow = true;
  group.add(floorMesh);
  disposables.push(floorGeo);

  // 2. Acoustic Rear Studio Wall
  const backWallGeo = new THREE.BoxGeometry(4.8, 1.9, 0.14);
  const backWall = new THREE.Mesh(backWallGeo, wallMat);
  backWall.position.set(0, 1.02, -1.83);
  backWall.receiveShadow = true;
  group.add(backWall);
  disposables.push(backWallGeo);
  explodable.push({ obj: backWall, baseY: 1.02, explodeOffsetY: 0.35 });

  // 3. Acoustic Left Partition Wing
  const sideWallGeo = new THREE.BoxGeometry(0.14, 1.9, 3.66);
  const sideWall = new THREE.Mesh(sideWallGeo, wallMat);
  sideWall.position.set(-2.33, 1.02, 0.07);
  sideWall.receiveShadow = true;
  group.add(sideWall);
  disposables.push(sideWallGeo);
  explodable.push({ obj: sideWall, baseY: 1.02, explodeOffsetY: 0.35 });

  // 4. Shared Collaborative Desk Cluster (4 workstations in one unified table)
  const tableGeo = new THREE.BoxGeometry(2.8, 0.09, 1.45);
  const tableMesh = new THREE.Mesh(tableGeo, deskMat);
  tableMesh.position.set(0.15, 0.72, 0.15);
  tableMesh.castShadow = true;
  tableMesh.receiveShadow = true;
  group.add(tableMesh);
  disposables.push(tableGeo);
  explodable.push({ obj: tableMesh, baseY: 0.72, explodeOffsetY: 0.45 });

  // 5. Four architectural desk legs
  const legGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.58, 16);
  const legCoords: Array<[number, number]> = [
    [-1.12, -0.46],
    [1.42, -0.46],
    [-1.12, 0.76],
    [1.42, 0.76],
  ];
  legCoords.forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.41, lz);
    leg.castShadow = true;
    group.add(leg);
  });
  disposables.push(legGeo);

  // 6-9. Four Agent Monitors + Glowing Status Beacons (matching the 4 shared-office agents)
  const agentColors = [0x0ea5e9, 0x10b981, 0xf59e0b, 0x6366f1];
  const stationPositions: Array<[number, number, number]> = [
    [-0.55, 0.99, -0.2],
    [0.85, 0.99, -0.2],
    [-0.55, 0.99, 0.5],
    [0.85, 0.99, 0.5],
  ];
  const monGeo = new THREE.BoxGeometry(0.62, 0.36, 0.04);
  const standGeo = new THREE.BoxGeometry(0.08, 0.16, 0.08);
  const orbGeo = new THREE.SphereGeometry(0.11, 24, 24);
  disposables.push(monGeo, standGeo, orbGeo);

  stationPositions.forEach(([sx, sy, sz], idx) => {
    const mon = new THREE.Mesh(monGeo, frameMat);
    mon.position.set(sx, sy, sz);
    mon.castShadow = true;
    group.add(mon);
    explodable.push({ obj: mon, baseY: sy, explodeOffsetY: 0.8 });

    const stand = new THREE.Mesh(standGeo, frameMat);
    stand.position.set(sx, 0.82, sz);
    group.add(stand);
    explodable.push({ obj: stand, baseY: 0.82, explodeOffsetY: 0.65 });

    const agentMat = new THREE.MeshStandardMaterial({
      color: agentColors[idx],
      emissive: agentColors[idx],
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.2,
    });
    disposables.push(agentMat);

    // Stylized seated agent marker
    const orb = new THREE.Mesh(orbGeo, agentMat);
    const seatZ = idx < 2 ? sz - 0.34 : sz + 0.34;
    orb.position.set(sx, 0.86, seatZ);
    orb.castShadow = true;
    group.add(orb);
    explodable.push({ obj: orb, baseY: 0.86, explodeOffsetY: 0.95 });
  });

  // 10-11. Central Kayan Geometric Sculpture on Plinth
  const plinthGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.62, 28);
  const plinth = new THREE.Mesh(plinthGeo, frameMat);
  plinth.position.set(-1.62, 0.45, -0.95);
  plinth.castShadow = true;
  group.add(plinth);
  disposables.push(plinthGeo);

  const emblemGeo = new THREE.IcosahedronGeometry(0.28, 0);
  const emblem = new THREE.Mesh(emblemGeo, accentMat);
  emblem.position.set(-1.62, 1.06, -0.95);
  emblem.castShadow = true;
  group.add(emblem);
  disposables.push(emblemGeo);
  explodable.push({ obj: emblem, baseY: 1.06, explodeOffsetY: 1.25 });

  return {
    group,
    bodyMaterials: [deskMat],
    accentMaterials: [accentMat],
    explodable,
    disposables,
  };
}

export function createThreeEngine(
  container: HTMLElement,
  initial: {
    sceneId: ThreeDSceneId;
    finishId: ThreeDFinishId;
    darkSurface: boolean;
    autoRotate: boolean;
  },
  callbacks: ThreeEngineCallbacks,
): ThreeEngineController {
  const { isSoftwareGl } = detectWebGLSupport();
  callbacks.onSoftwareGlDetected?.(isSoftwareGl);

  const width = Math.max(280, container.clientWidth || 640);
  const height = Math.max(280, container.clientHeight || 420);

  const scene = new THREE.Scene();
  const bgHex = initial.darkSurface ? 0x0b1220 : 0xf1f5f9;
  scene.background = new THREE.Color(bgHex);
  scene.fog = new THREE.Fog(bgHex, 10, 26);

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
  const startPreset = THREE_D_CAMERA_PRESETS[initial.sceneId].iso;
  camera.position.set(...startPreset.position);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  // Mandatory Studio Environment Map (RoomEnvironment + PMREMGenerator)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  pmremGenerator.dispose();

  // Balanced 3-Point Warm/Cool Studio Rig
  const hemiLight = new THREE.HemisphereLight(0xcbe8ff, 0x334155, 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.55);
  keyLight.position.set(5.5, 8.5, 5.2);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  const d = 5;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.75);
  rimLight.position.set(-5.0, 4.2, -5.4);
  scene.add(rimLight);

  // Soft Grounded Radial Contact Shadow Plane
  const shadowTex = createRadialShadowTexture();
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.52,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const shadowPlaneGeo = new THREE.PlaneGeometry(5.8, 5.8);
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.004;
  scene.add(shadowPlane);

  // OrbitControls (touch + mouse)
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...startPreset.target);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.0;
  controls.maxDistance = 12.5;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.autoRotate = !isSoftwareGl && initial.autoRotate;
  controls.autoRotateSpeed = 1.4;

  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  let activeSceneId: ThreeDSceneId = initial.sceneId;
  let activeFinishId: ThreeDFinishId = initial.finishId;
  let targetExploded = 0;
  let currentExploded = 0;
  let cameraTransitionActive = false;
  let autoRotateDesired = initial.autoRotate;
  let disposed = false;

  let currentBuild: SceneBuildResult | null = null;

  const mountSceneGeometry = (sceneId: ThreeDSceneId, finishId: ThreeDFinishId) => {
    if (currentBuild) {
      scene.remove(currentBuild.group);
      currentBuild.disposables.forEach((dItem) => dItem.dispose());
      currentBuild = null;
    }
    const finish = THREE_D_FINISHES.find((f) => f.id === finishId) ?? THREE_D_FINISHES[0];
    currentBuild =
      sceneId === 'product-viewer'
        ? buildProductPodGroup(finish, maxAnisotropy, isSoftwareGl)
        : buildSharedOfficeGroup(finish, maxAnisotropy);

    scene.add(currentBuild.group);
    currentExploded = 0;
    targetExploded = 0;
  };

  mountSceneGeometry(activeSceneId, activeFinishId);
  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  // On-demand coalesced rendering with software-WebGL fenceSync pacing
  let frameId = 0;
  let renderBusy = false;
  let renderDirty = false;
  let lastTimestamp = performance.now();

  const afterDraw = (cb: () => void) => {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (status === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  };

  const requestRender = () => {
    if (disposed) return;
    if (renderBusy) {
      renderDirty = true;
      return;
    }
    renderBusy = true;
    frameId = window.requestAnimationFrame((now) => {
      if (disposed) return;
      renderDirty = false;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      let needsMoreFrames = false;

      // Smooth damped camera preset transitions
      if (cameraTransitionActive) {
        const lambda = 7.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, lambda, dt);
        if (
          camera.position.distanceToSquared(_targetCamPos) < 0.0008 &&
          controls.target.distanceToSquared(_targetLookAt) < 0.0008
        ) {
          camera.position.copy(_targetCamPos);
          controls.target.copy(_targetLookAt);
          cameraTransitionActive = false;
        } else {
          needsMoreFrames = true;
        }
      }

      // Smooth damped exploded view
      if (currentBuild && Math.abs(currentExploded - targetExploded) > 0.002) {
        currentExploded = isSoftwareGl
          ? targetExploded
          : THREE.MathUtils.damp(currentExploded, targetExploded, 8, dt);
        for (const part of currentBuild.explodable) {
          part.obj.position.y = part.baseY + part.explodeOffsetY * currentExploded;
        }
        if (Math.abs(currentExploded - targetExploded) > 0.002) {
          needsMoreFrames = true;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const done = () => {
        renderBusy = false;
        if (disposed) return;
        if (renderDirty || needsMoreFrames || (controls.autoRotate && !isSoftwareGl)) {
          requestRender();
        }
      };

      if (isSoftwareGl) {
        afterDraw(done);
      } else {
        done();
      }
    });
  };

  // Cancel scripted camera transition immediately when user interacts
  const onControlsStart = () => {
    cameraTransitionActive = false;
  };
  const onControlsChange = () => {
    requestRender();
  };
  controls.addEventListener('start', onControlsStart);
  controls.addEventListener('change', onControlsChange);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    callbacks.onContextLost();
  };
  const onContextRestored = () => {
    callbacks.onContextRestored();
    requestRender();
  };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);

  const resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry || disposed) return;
    const w = Math.max(260, Math.round(entry.contentRect.width));
    const h = Math.max(260, Math.round(entry.contentRect.height));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    requestRender();
  });
  resizeObserver.observe(container);

  requestRender();

  const applyPreset = (presetId: ThreeDCameraPresetId) => {
    const preset = THREE_D_CAMERA_PRESETS[activeSceneId][presetId];
    if (!preset) return;
    _targetCamPos.set(...preset.position);
    _targetLookAt.set(...preset.target);
    if (isSoftwareGl) {
      camera.position.copy(_targetCamPos);
      controls.target.copy(_targetLookAt);
      cameraTransitionActive = false;
    } else {
      cameraTransitionActive = true;
    }
    requestRender();
  };

  return {
    setScene(sceneId) {
      if (sceneId === activeSceneId) return;
      activeSceneId = sceneId;
      mountSceneGeometry(sceneId, activeFinishId);
      applyPreset('iso');
    },
    setFinish(finishId) {
      activeFinishId = finishId;
      const finish = THREE_D_FINISHES.find((f) => f.id === finishId);
      if (!finish || !currentBuild) return;
      for (const mat of currentBuild.bodyMaterials) {
        mat.color.setHex(finish.bodyHex);
        mat.metalness = activeSceneId === 'office-scene' ? finish.metalness * 0.6 : finish.metalness;
        mat.roughness =
          activeSceneId === 'office-scene'
            ? Math.min(0.65, finish.roughness + 0.18)
            : finish.roughness;
        mat.needsUpdate = true;
      }
      for (const mat of currentBuild.accentMaterials) {
        mat.color.setHex(finish.accentHex);
        mat.emissive.setHex(finish.accentHex);
        mat.needsUpdate = true;
      }
      requestRender();
    },
    setExploded(amount) {
      targetExploded = THREE.MathUtils.clamp(amount, 0, 1);
      if (isSoftwareGl && currentBuild) {
        currentExploded = targetExploded;
        for (const part of currentBuild.explodable) {
          part.obj.position.y = part.baseY + part.explodeOffsetY * currentExploded;
        }
      }
      requestRender();
    },
    applyPreset,
    setAutoRotate(enabled) {
      autoRotateDesired = enabled;
      controls.autoRotate = !isSoftwareGl && autoRotateDesired;
      requestRender();
    },
    setDarkSurface(isDark) {
      const nextHex = isDark ? 0x0b1220 : 0xf1f5f9;
      scene.background = new THREE.Color(nextHex);
      scene.fog = new THREE.Fog(nextHex, 10, 26);
      requestRender();
    },
    rotateBy(dAzimuth, dPolar) {
      cameraTransitionActive = false;
      _offset.copy(camera.position).sub(controls.target);
      _spherical.setFromVector3(_offset);
      _spherical.theta += dAzimuth;
      _spherical.phi = THREE.MathUtils.clamp(_spherical.phi + dPolar, 0.22, Math.PI * 0.47);
      _offset.setFromSpherical(_spherical);
      camera.position.copy(controls.target).add(_offset);
      camera.lookAt(controls.target);
      requestRender();
    },
    zoomBy(factor) {
      cameraTransitionActive = false;
      _offset.copy(camera.position).sub(controls.target);
      const nextDist = THREE.MathUtils.clamp(_offset.length() * factor, 2.0, 12.5);
      _offset.setLength(nextDist);
      camera.position.copy(controls.target).add(_offset);
      requestRender();
    },
    resetCamera() {
      applyPreset('iso');
    },
    dispose() {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      if (currentBuild) {
        scene.remove(currentBuild.group);
        currentBuild.disposables.forEach((dItem) => dItem.dispose());
      }
      shadowPlaneGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
