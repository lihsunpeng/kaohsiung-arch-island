import * as THREE from "./three.module.js";

// ============================================================================
// Kaohsiung Architecture Island — 3D Intro Sample
// Igloo Inc. (crystalline/mist traversal) + Lusion (dynamic sculpture/ribbons)
// Kaohsiung Narrative: Music Center (音浪塔) -> 3D Tetrapods (消波塊) -> 5 Islands & 7 Bridges
// Color Rule: STRICTLY NO PINK (Deep Navy, Harbor Cyan, Sunset Gold, Sand White, Emerald, Brick Orange)
// ============================================================================

const DURATION = 18.0;

// Deterministic PRNG so visuals are 100% reproducible
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261222);

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const easeOutBack = (t) => {
  const x = clamp01(t);
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const lerp = (a, b, t) => a + (b - a) * t;

// DOM refs
const canvas = document.getElementById("gl");
const flashEl = document.getElementById("flash");
const tapPrompt = document.getElementById("tapPrompt");
const tapRipple = document.getElementById("tapRipple");
const skipBtn = document.getElementById("introSkip");
const replayBtn = document.getElementById("replay");
const stageCap = document.getElementById("stageCaption");
const stageZh = document.getElementById("stageZh");
const stageEn = document.getElementById("stageEn");
const finaleTitle = document.getElementById("finaleTitle");
const islandLegend = document.getElementById("islandLegend");

// Renderer & Scene
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x041326, 0.014);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 220);

function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 0.85 ? 54 : 46;
  camera.updateProjectionMatrix();
}
onResize();
window.addEventListener("resize", onResize);

// ============================================================================
// Lighting (Deep Ocean Cyan + Warm Sunset Gold + Crisp Rim Light)
// ============================================================================
const hemiLight = new THREE.HemisphereLight(0x88e6f5, 0x081c30, 0.95);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xffe0a3, 2.2);
keyLight.position.set(14, 22, 16);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x2ce6f0, 1.8);
rimLight.position.set(-16, 12, -14);
scene.add(rimLight);

const harborPoint = new THREE.PointLight(0x52f0e8, 3.2, 32, 1.6);
harborPoint.position.set(0, 3.5, 2.5);
scene.add(harborPoint);

const goldPoint = new THREE.PointLight(0xf5b841, 2.4, 30, 1.5);
goldPoint.position.set(-4, 4.5, 4);
scene.add(goldPoint);

// ============================================================================
// Sky Dome Shader (Twilight Navy -> Golden-Hour Harbor Dusk)
// ============================================================================
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: {
    uWarmth: { value: 0.0 },
    uTime: { value: 0.0 }
  },
  vertexShader: `
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vDir;
    uniform float uWarmth;
    uniform float uTime;
    void main() {
      float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
      vec3 nightZenith = vec3(0.008, 0.025, 0.065);
      vec3 nightMid    = vec3(0.024, 0.088, 0.175);
      vec3 nightHoriz  = vec3(0.045, 0.185, 0.285);

      vec3 duskZenith  = vec3(0.022, 0.075, 0.165);
      vec3 duskMid     = vec3(0.065, 0.235, 0.365);
      vec3 duskHoriz   = vec3(0.76, 0.54, 0.25);

      vec3 z = mix(nightZenith, duskZenith, uWarmth);
      vec3 m = mix(nightMid, duskMid, uWarmth);
      vec3 hz = mix(nightHoriz, duskHoriz, uWarmth);

      vec3 col = mix(hz, m, smoothstep(0.46, 0.68, h));
      col = mix(col, z, smoothstep(0.65, 0.95, h));

      // Subtle sunset glow on horizon
      float sunGlow = pow(max(0.0, dot(normalize(vDir), normalize(vec3(0.45, 0.12, -0.88)))), 6.0);
      col += vec3(0.95, 0.68, 0.28) * sunGlow * (0.12 + 0.38 * uWarmth);
      gl_FragColor = vec4(col, 1.0);
    }
  `
});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(110, 32, 20), skyMat));

// ============================================================================
// Animated Harbor Ocean Shader (Waves + Specular Reflections + Click Shockwave)
// ============================================================================
const oceanMat = new THREE.ShaderMaterial({
  transparent: true,
  uniforms: {
    uTime: { value: 0 },
    uShock: { value: -1 },
    uWarmth: { value: 0 }
  },
  vertexShader: `
    uniform float uTime;
    varying vec3 vWorld;
    varying float vWave;
    void main() {
      vec3 p = position;
      float w1 = sin(p.x * 0.42 + uTime * 1.4) * cos(p.z * 0.36 + uTime * 1.1) * 0.14;
      float w2 = sin(p.x * 0.95 - uTime * 1.9 + p.z * 0.72) * 0.06;
      p.y += w1 + w2;
      vWave = w1 + w2;
      vec4 wp = modelMatrix * vec4(p, 1.0);
      vWorld = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform float uShock;
    uniform float uWarmth;
    varying vec3 vWorld;
    varying float vWave;
    void main() {
      float dist = length(vWorld.xz);
      vec3 deepNight = vec3(0.015, 0.065, 0.135);
      vec3 midTeal   = vec3(0.045, 0.22, 0.34);
      vec3 warmSea   = vec3(0.055, 0.31, 0.44);

      vec3 base = mix(deepNight, mix(midTeal, warmSea, uWarmth), smoothstep(42.0, 2.0, dist));

      // Organic multi-directional harbor wave reflections
      float r1 = sin(vWorld.x * 0.75 + vWorld.z * 1.45 + uTime * 1.65);
      float r2 = sin(vWorld.x * -1.35 + vWorld.z * 0.85 - uTime * 1.35);
      float r3 = sin(vWorld.x * 2.25 + vWorld.z * 2.95 + uTime * 2.15 + r1 * 1.1);
      float ripple = (r1 + r2 + r3) * 0.333;
      float glint = pow(max(0.0, ripple), 3.0) * smoothstep(34.0, 2.5, dist);
      float reflBand = exp(-pow(vWorld.x * 0.22, 2.0)) * smoothstep(26.0, 1.0, dist);
      vec3 specCol = mix(vec3(0.32, 0.92, 0.96), vec3(1.0, 0.84, 0.46), uWarmth * 0.65 + 0.22);
      base += specCol * glint * 0.36;
      base += specCol * reflBand * (0.08 + 0.10 * max(0.0, ripple));
      base += vec3(0.12, 0.52, 0.66) * max(0.0, vWave) * 0.48;

      // Expanding click shockwave ring
      if (uShock > 0.0 && uShock < 1.0) {
        float rad = uShock * 36.0;
        float ring = exp(-pow((dist - rad) * 0.65, 2.0)) * (1.0 - uShock);
        base += vec3(0.45, 0.96, 0.98) * ring * 1.6;
        base += vec3(1.0, 0.85, 0.45) * ring * 0.65;
      }

      float alpha = smoothstep(78.0, 28.0, dist);
      gl_FragColor = vec4(base, 0.94 * alpha + 0.06);
    }
  `
});
const oceanMesh = new THREE.Mesh(new THREE.PlaneGeometry(160, 160, 96, 96), oceanMat);
oceanMesh.rotation.x = -Math.PI / 2;
oceanMesh.position.y = -0.15;
scene.add(oceanMesh);

// ============================================================================
// Volumetric Light Beams (Inspired by 1_music_center.jpg night searchlights)
// ============================================================================
const beamGroup = new THREE.Group();
scene.add(beamGroup);
const beamMat = new THREE.MeshBasicMaterial({
  color: 0x62e8f5,
  transparent: true,
  opacity: 0.11,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  side: THREE.DoubleSide
});
const beams = [];
for (let i = 0; i < 8; i++) {
  const geo = new THREE.ConeGeometry(1.1 + (i % 3) * 0.45, 19, 14, 1, true);
  geo.translate(0, 9.5, 0);
  const mesh = new THREE.Mesh(geo, beamMat.clone());
  mesh.position.set(-2.6 + i * 0.95, -0.1, -1.2 + (i % 2) * 0.8);
  mesh.rotation.z = -0.45 + i * 0.14;
  mesh.rotation.x = -0.12 + (i % 3) * 0.08;
  mesh.userData = { baseRz: mesh.rotation.z, speed: 0.5 + (i % 4) * 0.2, phase: i * 1.1 };
  beamGroup.add(mesh);
  beams.push(mesh);
}

// ============================================================================
// Soft Glowing Particle Texture (Igloo Mist + Sea Spray + Sparks)
// ============================================================================
function makeGlowTex() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.32, "rgba(180,245,255,0.75)");
  g.addColorStop(1, "rgba(0,40,80,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const PARTICLE_COUNT = 850;
const pPositions = new Float32Array(PARTICLE_COUNT * 3);
const pColors = new Float32Array(PARTICLE_COUNT * 3);
const pMeta = [];
const paletteCols = [
  new THREE.Color(0x52f0e8),
  new THREE.Color(0xffd875),
  new THREE.Color(0xdceff8),
  new THREE.Color(0x1cb8d4)
];
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const angle = rand() * Math.PI * 2;
  const rad = 1.2 + rand() * 14.5;
  const y = 0.2 + rand() * 9.0;
  pPositions[i * 3] = Math.cos(angle) * rad;
  pPositions[i * 3 + 1] = y;
  pPositions[i * 3 + 2] = Math.sin(angle) * rad;
  const col = paletteCols[Math.floor(rand() * paletteCols.length)];
  pColors[i * 3] = col.r; pColors[i * 3 + 1] = col.g; pColors[i * 3 + 2] = col.b;
  pMeta.push({
    angle, rad, y,
    speed: 0.25 + rand() * 0.75,
    burstSpeed: 4 + rand() * 11,
    burstElev: (rand() - 0.3) * 6,
    islandIdx: i % 5
  });
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
const pMat = new THREE.PointsMaterial({
  size: 0.34,
  map: makeGlowTex(),
  vertexColors: true,
  transparent: true,
  opacity: 0.85,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});
const particleSystem = new THREE.Points(pGeo, pMat);
scene.add(particleSystem);

// ============================================================================
// HERO 1: Kaohsiung Music Center (高雄流行音樂中心 音浪塔 + 海音館)
// ============================================================================
const musicCenterGroup = new THREE.Group();
scene.add(musicCenterGroup);

const mcModules = []; // Every hexagonal cell & hall prism that explodes on click

const hexGlassMat = new THREE.MeshStandardMaterial({
  color: 0x165e7e,
  emissive: 0x0b3a54,
  emissiveIntensity: 0.85,
  metalness: 0.35,
  roughness: 0.18,
  transparent: true,
  opacity: 0.78
});
const hexGoldMat = new THREE.MeshStandardMaterial({
  color: 0x247c96,
  emissive: 0xd4962c,
  emissiveIntensity: 0.55,
  metalness: 0.45,
  roughness: 0.22,
  transparent: true,
  opacity: 0.84
});
const hexEdgeCyan = new THREE.LineBasicMaterial({ color: 0x72f8f5, transparent: true, opacity: 0.95 });
const hexEdgeGold = new THREE.LineBasicMaterial({ color: 0xffdf88, transparent: true, opacity: 0.92 });

// Create one hexagonal honeycomb prism module with internal triangular lattice
function createHexModule(radius, depth, isAccent) {
  const g = new THREE.Group();
  const geo = new THREE.CylinderGeometry(radius, radius, depth, 6, 1);
  geo.rotateX(Math.PI / 2);
  geo.rotateZ(Math.PI / 6);
  const body = new THREE.Mesh(geo, isAccent ? hexGoldMat : hexGlassMat);
  g.add(body);

  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 12), isAccent ? hexEdgeGold : hexEdgeCyan);
  g.add(edges);

  // Characteristic triangular honeycomb spokes on front & back faces
  const spokePts = [];
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 + Math.PI / 6;
    const vx = Math.cos(a) * radius * 0.96;
    const vy = Math.sin(a) * radius * 0.96;
    spokePts.push(new THREE.Vector3(0, 0, depth * 0.505), new THREE.Vector3(vx, vy, depth * 0.505));
    spokePts.push(new THREE.Vector3(0, 0, -depth * 0.505), new THREE.Vector3(vx, vy, -depth * 0.505));
  }
  const spokeGeo = new THREE.BufferGeometry().setFromPoints(spokePts);
  g.add(new THREE.LineSegments(spokeGeo, isAccent ? hexEdgeGold : hexEdgeCyan));
  return g;
}

// Asymmetric coral-reef honeycomb layout matching 1_music_center.jpg (High Tower 音浪塔)
const R = 0.66;
const dx = R * Math.sqrt(3) * 0.98;
const dy = R * 1.5 * 0.98;
const hexCoords = [
  // Row 0 (base)
  [-2.6, 0.65, 0.1, 1.45, false], [-1.46, 0.65, 0.25, 1.65, false], [-0.32, 0.65, 0.0, 1.5, true],
  // Row 1
  [-2.03, 0.65 + dy, 0.18, 1.55, false], [-0.89, 0.65 + dy, 0.35, 1.75, true], [0.25, 0.65 + dy, 0.1, 1.45, false],
  // Row 2
  [-2.6, 0.65 + dy * 2, -0.1, 1.35, false], [-1.46, 0.65 + dy * 2, 0.32, 1.85, false], [-0.32, 0.65 + dy * 2, 0.42, 1.9, false], [0.82, 0.65 + dy * 2, 0.05, 1.35, false],
  // Row 3 (central recessed glowing alcove left open at [-0.89, row3]!)
  [-2.03, 0.65 + dy * 3, 0.22, 1.7, true], [0.25, 0.65 + dy * 3, 0.28, 1.75, false], [1.39, 0.65 + dy * 3, -0.15, 1.25, false],
  // Row 4
  [-1.46, 0.65 + dy * 4, 0.30, 1.85, false], [-0.32, 0.65 + dy * 4, 0.36, 1.85, true], [0.82, 0.65 + dy * 4, 0.12, 1.4, false],
  // Row 5 (crown)
  [-0.89, 0.65 + dy * 5, 0.25, 1.7, true], [0.25, 0.65 + dy * 5, 0.18, 1.55, false],
  // Row 6 (peak)
  [-0.32, 0.65 + dy * 6, 0.15, 1.45, false],
  // Rear depth layer for sculptural 3D volume
  [-1.46, 0.65 + dy * 1.5, -0.95, 1.4, false], [-0.32, 0.65 + dy * 2.5, -1.0, 1.45, false],
  [-0.89, 0.65 + dy * 3.8, -0.9, 1.35, true], [0.25, 0.65 + dy * 4.2, -0.85, 1.3, false],
  [-2.03, 0.65 + dy * 2.3, -0.88, 1.3, false]
];

hexCoords.forEach(([x, y, z, depth, accent], idx) => {
  const m = createHexModule(R, depth, accent);
  m.position.set(x - 0.6, y, z);
  const dir = new THREE.Vector3(x - 0.5, y - 2.2, z + (rand() - 0.5) * 1.8).normalize();
  m.userData = {
    homePos: m.position.clone(),
    homeRot: m.rotation.clone(),
    dir,
    speed: 7.5 + rand() * 8.5,
    rotVel: new THREE.Vector3((rand() - 0.5) * 4.5, (rand() - 0.5) * 4.5, (rand() - 0.5) * 4.5),
    delay: (idx % 7) * 0.045,
    targetTetra: idx % 42
  };
  musicCenterGroup.add(m);
  mcModules.push(m);
});

// Glowing central recessed honeycomb core light
const coreCrystal = new THREE.Mesh(
  new THREE.CylinderGeometry(0.45, 0.45, 0.5, 6),
  new THREE.MeshBasicMaterial({ color: 0xffe49e, transparent: true, opacity: 0.9 })
);
coreCrystal.rotation.x = Math.PI / 2;
coreCrystal.rotation.z = Math.PI / 6;
coreCrystal.position.set(-1.49, 0.65 + dy * 3, -0.15);
coreCrystal.userData = {
  homePos: coreCrystal.position.clone(),
  homeRot: coreCrystal.rotation.clone(),
  dir: new THREE.Vector3(0, 0.8, 1).normalize(),
  speed: 11,
  rotVel: new THREE.Vector3(2, 3, 2),
  delay: 0.02,
  targetTetra: 0
};
musicCenterGroup.add(coreCrystal);
mcModules.push(coreCrystal);

// Lower faceted Live Hall (海音館) & waterfront wave podium to the right
const hallConfigs = [
  { pos: [1.4, 0.85, 0.3], size: [2.1, 1.55, 2.2], ry: 0.12, accent: false },
  { pos: [3.1, 0.95, 0.15], size: [2.0, 1.65, 2.0], ry: -0.15, accent: true },
  { pos: [4.65, 0.72, -0.1], size: [1.85, 1.3, 1.85], ry: 0.18, accent: false },
  { pos: [1.8, 1.75, 0.0], size: [3.2, 0.32, 2.1], ry: 0.04, accent: true },
  { pos: [3.8, 1.65, -0.15], size: [2.8, 0.28, 1.9], ry: -0.08, accent: false },
  { pos: [-1.4, 0.12, 0.2], size: [4.6, 0.28, 3.0], ry: 0.0, accent: false },
  { pos: [2.8, 0.10, 0.1], size: [5.4, 0.24, 2.9], ry: -0.04, accent: false }
];
hallConfigs.forEach((cfg, idx) => {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(...cfg.size);
  g.add(new THREE.Mesh(geo, cfg.accent ? hexGoldMat : hexGlassMat));
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), cfg.accent ? hexEdgeGold : hexEdgeCyan));
  g.position.set(...cfg.pos);
  g.rotation.y = cfg.ry;
  const dir = new THREE.Vector3(cfg.pos[0], cfg.pos[1] + 1.2, cfg.pos[2] + (rand() - 0.5) * 2).normalize();
  g.userData = {
    homePos: g.position.clone(),
    homeRot: g.rotation.clone(),
    dir,
    speed: 6.5 + rand() * 7.5,
    rotVel: new THREE.Vector3((rand() - 0.5) * 3.8, (rand() - 0.5) * 3.8, (rand() - 0.5) * 3.8),
    delay: 0.06 + idx * 0.03,
    targetTetra: (24 + idx) % 42
  };
  musicCenterGroup.add(g);
  mcModules.push(g);
});

// ============================================================================
// HERO 2: True 4-Legged 3D Harbor Tetrapods (四腳立體海邊消波塊)
// ============================================================================
const TETRA_DIRS = [
  new THREE.Vector3(0, 1, 0),
  new THREE.Vector3(Math.sqrt(8 / 9), -1 / 3, 0),
  new THREE.Vector3(-Math.sqrt(2 / 9), -1 / 3, Math.sqrt(2 / 3)),
  new THREE.Vector3(-Math.sqrt(2 / 9), -1 / 3, -Math.sqrt(2 / 3))
];

const tetraConcreteMat = new THREE.MeshStandardMaterial({
  color: 0xcfe0ec,
  emissive: 0x0b354b,
  emissiveIntensity: 0.45,
  metalness: 0.28,
  roughness: 0.36
});
const tetraGoldMat = new THREE.MeshStandardMaterial({
  color: 0xe6decb,
  emissive: 0x5c3e10,
  emissiveIntensity: 0.38,
  metalness: 0.34,
  roughness: 0.32
});
const tetraEdgeCyan = new THREE.LineBasicMaterial({ color: 0x52f0e8, transparent: true, opacity: 0.72 });
const tetraEdgeGold = new THREE.LineBasicMaterial({ color: 0xffd875, transparent: true, opacity: 0.68 });

// Shared sub-geometries for crisp, fast 4-legged tetrapod construction
const legGeo = new THREE.CylinderGeometry(0.24, 0.46, 1.08, 12, 1);
const capGeo = new THREE.SphereGeometry(0.24, 10, 8);
const hubGeo = new THREE.IcosahedronGeometry(0.50, 1);
const legEdgeGeo = new THREE.EdgesGeometry(legGeo, 28);
const upAxis = new THREE.Vector3(0, 1, 0);

function createTetrapod(isWarm) {
  const g = new THREE.Group();
  const mat = isWarm ? tetraGoldMat : tetraConcreteMat;
  const eMat = isWarm ? tetraEdgeGold : tetraEdgeCyan;

  g.add(new THREE.Mesh(hubGeo, mat));

  for (const dir of TETRA_DIRS) {
    const q = new THREE.Quaternion().setFromUnitVectors(upAxis, dir);
    const leg = new THREE.Mesh(legGeo, mat);
    leg.quaternion.copy(q);
    leg.position.copy(dir).multiplyScalar(0.58);
    g.add(leg);

    const edges = new THREE.LineSegments(legEdgeGeo, eMat);
    edges.quaternion.copy(q);
    edges.position.copy(leg.position);
    g.add(edges);

    const cap = new THREE.Mesh(capGeo, mat);
    cap.position.copy(dir).multiplyScalar(1.11);
    g.add(cap);
  }
  return g;
}

// Five Kaohsiung Island anchor positions
const ISLAND_ANCHORS = [
  { name: "打狗時光島", pos: new THREE.Vector3(-5.6, 0, -2.0), color: 0xc85a28, r: 2.05 },
  { name: "港都美食島", pos: new THREE.Vector3(-3.8, 0, 3.0),  color: 0xf5b841, r: 1.95 },
  { name: "現代建築島", pos: new THREE.Vector3(0.0,  0, -3.6), color: 0x2fa87c, r: 2.25 },
  { name: "當代港灣島", pos: new THREE.Vector3(5.2,  0, -1.2), color: 0x12b8d4, r: 2.15 },
  { name: "高雄節慶島", pos: new THREE.Vector3(3.6,  0, 3.2),  color: 0x2988e2, r: 2.00 }
];

const tetrapodGroup = new THREE.Group();
scene.add(tetrapodGroup);
const tetrapods = [];
const TETRA_COUNT = 42;

for (let i = 0; i < TETRA_COUNT; i++) {
  const isHero = i < 7;
  const isWarm = i % 3 === 0;
  const tp = createTetrapod(isWarm);
  const islandIdx = i % 5;
  const anchor = ISLAND_ANCHORS[islandIdx];
  const ringAngle = (Math.floor(i / 5) / 8.5) * Math.PI * 2 + islandIdx * 0.7;
  const coastPos = new THREE.Vector3(
    anchor.pos.x + Math.cos(ringAngle) * (anchor.r + 0.12),
    0.04,
    anchor.pos.z + Math.sin(ringAngle) * (anchor.r + 0.12)
  );

  // Swirling vortex coordinates during Stage 2
  const vortexAngle = (i / TETRA_COUNT) * Math.PI * 2 + (isHero ? 0.35 : rand() * 0.6);
  const vortexRadius = isHero ? 2.6 + (i % 3) * 1.35 : 4.5 + rand() * 7.8;
  const vortexY = isHero ? 1.4 + (i % 4) * 0.95 : 0.6 + rand() * 5.6;

  // Birth point near exploding Music Center
  const srcMod = mcModules[i % mcModules.length];
  const birthPos = srcMod.userData.homePos.clone().addScaledVector(srcMod.userData.dir, 5.2);

  tp.userData = {
    isHero,
    islandIdx,
    birthPos,
    vortexAngle,
    vortexRadius,
    vortexY,
    vortexSpeed: isHero ? 0.55 + i * 0.05 : 0.35 + rand() * 0.55,
    coastPos,
    baseScale: isHero ? 1.05 + (i % 3) * 0.22 : 0.55 + rand() * 0.42,
    rotAxis: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(),
    rotSpeed: 0.7 + rand() * 1.6,
    phase: rand() * Math.PI * 2
  };
  tp.visible = false;
  tetrapodGroup.add(tp);
  tetrapods.push(tp);
}

// ============================================================================
// Lusion-Style Glowing Ocean Current Ribbons
// ============================================================================
const ribbonGroup = new THREE.Group();
scene.add(ribbonGroup);
const ribbons = [];
for (let i = 0; i < 10; i++) {
  const pts = [];
  const baseAng = (i / 10) * Math.PI * 2;
  const isGold = i % 2 === 0;
  for (let s = 0; s <= 32; s++) {
    const f = s / 32;
    const ang = baseAng + f * Math.PI * 2.4;
    const rad = 1.5 + Math.sin(f * Math.PI) * (5.2 + (i % 3) * 1.8);
    const y = 0.6 + Math.sin(f * Math.PI * 2 + i) * 2.4 + f * 2.2;
    pts.push(new THREE.Vector3(Math.cos(ang) * rad, y, Math.sin(ang) * rad));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, 64, 0.055, 6, false);
  const mat = new THREE.MeshBasicMaterial({
    color: isGold ? 0xffd875 : 0x2ce6f0,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(geo, mat);
  ribbonGroup.add(mesh);
  ribbons.push({ mesh, mat, baseAng, speed: 0.45 + (i % 4) * 0.14 });
}

// ============================================================================
// HERO 3: Five Kaohsiung Architecture Islands (Q-version rounded style)
// ============================================================================
const islandsGroup = new THREE.Group();
scene.add(islandsGroup);
const islandObjs = [];
let ferrisWheel = null;
let lighthouseBeacon = null;

function makeMaterial(color, roughness = 0.45, metalness = 0.1, emissive = 0x000000, emInt = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive, emissiveIntensity: emInt });
}

function addQTree(parent, x, y, z, scale = 1, col = 0x2fa87c) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.25, 6), makeMaterial(0x7c5333, 0.8));
  trunk.position.y = 0.12;
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), makeMaterial(col, 0.65));
  crown.position.y = 0.34;
  crown.scale.set(1.0, 0.9, 1.0);
  g.add(trunk, crown);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  parent.add(g);
}

function buildIslandBase(radius, accentColor) {
  const g = new THREE.Group();
  // Submerged coastal rock foundation
  const rock = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.98, radius * 1.12, 0.45, 24),
    makeMaterial(0x526a7a, 0.75)
  );
  rock.position.y = -0.18;
  g.add(rock);

  // Warm sandy rim / promenade
  const sand = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.92, radius * 0.99, 0.28, 24),
    makeMaterial(0xeae0c8, 0.65)
  );
  sand.position.y = 0.12;
  g.add(sand);

  // Lush rounded top terrace
  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.84, radius * 0.91, 0.24, 24),
    makeMaterial(0x3ca374, 0.6)
  );
  top.position.y = 0.32;
  g.add(top);

  // Luminous harbor ring at waterline
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 1.08, 0.045, 8, 36),
    new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.75 })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.02;
  g.add(ring);

  return g;
}

ISLAND_ANCHORS.forEach((cfg, idx) => {
  const g = new THREE.Group();
  g.position.copy(cfg.pos);
  const base = buildIslandBase(cfg.r, cfg.color);
  g.add(base);

  const yTop = 0.44;

  if (idx === 0) {
    // 1. 打狗時光島: Red-brick British Consulate + White Cijin Lighthouse + Dragon-Tiger Twin Pagodas
    const consulate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 0.82), makeMaterial(0xc85a28, 0.55));
    consulate.position.set(-0.35, yTop + 0.31, -0.15);
    g.add(consulate);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.86, 0.32, 4), makeMaterial(0x8e3a19, 0.6));
    roof.rotation.y = Math.PI / 4;
    roof.position.set(-0.35, yTop + 0.78, -0.15);
    g.add(roof);

    // White octagonal Cijin Lighthouse
    const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.35, 8), makeMaterial(0xf5f2ea, 0.35));
    lh.position.set(0.75, yTop + 0.68, -0.35);
    g.add(lh);
    const lhCap = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.24, 8), makeMaterial(0x1f364d, 0.4));
    lhCap.position.set(0.75, yTop + 1.48, -0.35);
    g.add(lhCap);
    lighthouseBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffe484 })
    );
    lighthouseBeacon.position.set(0.75, yTop + 1.30, -0.35);
    g.add(lighthouseBeacon);

    // Twin Dragon-Tiger Pagodas (gold & jade tiers)
    [-0.18, 0.48].forEach((px) => {
      for (let tier = 0; tier < 3; tier++) {
        const s = 0.26 - tier * 0.045;
        const body = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.75, s * 0.85, 0.24, 8), makeMaterial(0xf2d16b, 0.4));
        body.position.set(px, yTop + 0.14 + tier * 0.28, 0.72);
        const eave = new THREE.Mesh(new THREE.ConeGeometry(s * 1.15, 0.12, 8), makeMaterial(0x1f7a63, 0.45));
        eave.position.set(px, yTop + 0.28 + tier * 0.28, 0.72);
        g.add(body, eave);
      }
    });
    addQTree(g, -1.05, yTop, 0.55, 1.0, 0x2fa87c);
    addQTree(g, 0.95, yTop, 0.45, 0.85, 0x3eb88a);
  } else if (idx === 1) {
    // 2. 港都美食島: Night Market Arch + Seafood Pavilion + Amber Lanterns + Ferry Boat
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.05, 8), makeMaterial(0xc85a28, 0.5));
    const p2 = p1.clone();
    p1.position.set(-0.55, yTop + 0.52, 0.1);
    p2.position.set(0.55, yTop + 0.52, 0.1);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.24, 0.24), makeMaterial(0xf5b841, 0.35, 0.2, 0xd98a2b, 0.45));
    beam.position.set(0, yTop + 1.05, 0.1);
    g.add(p1, p2, beam);

    // Warm glowing lanterns
    [-0.45, 0, 0.45].forEach((lx) => {
      const ltn = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xffd875 })
      );
      ltn.position.set(lx, yTop + 0.84, 0.1);
      g.add(ltn);
    });

    // Seafood market hall
    const hall = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.52, 0.75), makeMaterial(0xf2ede2, 0.45));
    hall.position.set(-0.15, yTop + 0.26, -0.65);
    const hRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.18, 12, 1, false, 0, Math.PI), makeMaterial(0x1289a8, 0.4));
    hRoof.rotation.z = Math.PI / 2;
    hRoof.position.set(-0.15, yTop + 0.52, -0.65);
    g.add(hall, hRoof);

    // Cute Cijin Ferry at the pier
    const hull = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 0.32), makeMaterial(0xf2ede2, 0.35));
    hull.position.set(0.95, 0.10, 0.95);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.24), makeMaterial(0x12b8d4, 0.3));
    cabin.position.set(0.95, 0.26, 0.95);
    g.add(hull, cabin);

    addQTree(g, -0.95, yTop, -0.35, 0.9, 0x45ba85);
    addQTree(g, 0.88, yTop, -0.3, 0.85, 0x2fa87c);
  } else if (idx === 2) {
    // 3. 現代建築島: Iconic 85 Sky Tower ("高" shape) + Weiwuying Wave Canopy + Main Library Cube
    const t85Mat = makeMaterial(0x6ec3d6, 0.25, 0.5, 0x0c425e, 0.35);
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.2, 0.44), t85Mat);
    legL.position.set(-0.34, yTop + 0.6, -0.2);
    const legR = legL.clone();
    legR.position.set(0.34, yTop + 0.6, -0.2);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.35, 0.44), t85Mat);
    upper.position.set(0, yTop + 1.55, -0.2);
    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.36), t85Mat);
    crown.position.set(0, yTop + 2.42, -0.2);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 0.65, 6), makeMaterial(0xffd875, 0.2, 0.8, 0xffd875, 0.6));
    spire.position.set(0, yTop + 2.95, -0.2);
    g.add(legL, legR, upper, crown, spire);

    // Weiwuying National Kaohsiung Center for the Arts (sweeping white curved banyan canopy)
    const wwy = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, 0.36, 16), makeMaterial(0xf2ede2, 0.3));
    wwy.scale.set(1.45, 0.72, 0.92);
    wwy.position.set(-0.62, yTop + 0.24, 0.78);
    g.add(wwy);

    // Kaohsiung Main Public Library (glass & green-terrace cube)
    const lib = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.58, 0.72), makeMaterial(0x98e0e8, 0.2, 0.3, 0x165e7e, 0.35));
    lib.position.set(0.88, yTop + 0.30, 0.52);
    const libGreen = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.10, 0.76), makeMaterial(0x2fa87c, 0.6));
    libGreen.position.set(0.88, yTop + 0.62, 0.52);
    g.add(lib, libGreen);

    addQTree(g, -1.25, yTop, -0.1, 0.95, 0x2fa87c);
    addQTree(g, 1.15, yTop, -0.45, 0.9, 0x45ba85);
  } else if (idx === 3) {
    // 4. 當代港灣島: Mini Music Center Hex Tower + Port Terminal Whale Tower + Exhibition Wave Hall
    const miniHexMat = makeMaterial(0x2ce6f0, 0.22, 0.45, 0x1288a8, 0.55);
    [[-0.55, 0.35], [-0.28, 0.78], [-0.55, 1.15], [-0.15, 1.35]].forEach(([hx, hy]) => {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.42, 6), miniHexMat);
      h.rotation.x = Math.PI / 2;
      h.position.set(hx, yTop + hy, -0.15);
      g.add(h);
    });

    // Kaohsiung Port Cruise Terminal (silver curved whale tower)
    const whale = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.15, 0.42), makeMaterial(0xdce7ef, 0.25, 0.65));
    whale.position.set(0.68, yTop + 0.56, -0.25);
    whale.rotation.z = -0.18;
    g.add(whale);

    // Kaohsiung Exhibition Center (white wave hall)
    const exh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1.35, 12, 1, false, 0, Math.PI), makeMaterial(0xf5f2ea, 0.35));
    exh.rotation.z = Math.PI / 2;
    exh.position.set(0.25, yTop + 0.14, 0.75);
    g.add(exh);

    addQTree(g, -1.0, yTop, 0.55, 0.85, 0x2fa87c);
  } else {
    // 5. 高雄節慶島: Dream Mall Ferris Wheel + Festival Arch + Golden Celebration Ring
    const baseMall = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.48, 0.85), makeMaterial(0x2988e2, 0.35, 0.2, 0x0e4682, 0.3));
    baseMall.position.set(0.1, yTop + 0.24, -0.15);
    g.add(baseMall);

    // Rotating Ferris Wheel
    ferrisWheel = new THREE.Group();
    ferrisWheel.position.set(0.1, yTop + 1.18, -0.15);
    const wheelRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.045, 10, 28),
      makeMaterial(0xffd875, 0.25, 0.6, 0xf5b841, 0.85)
    );
    ferrisWheel.add(wheelRim);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.32, 4), makeMaterial(0xeef7fb, 0.3));
      spoke.rotation.z = a;
      ferrisWheel.add(spoke);
      const pod = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), makeMaterial(k % 2 === 0 ? 0x2ce6f0 : 0xffd875, 0.3, 0.2, k % 2 === 0 ? 0x12b8d4 : 0xf5b841, 0.5));
      pod.position.set(Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0);
      ferrisWheel.add(pod);
    }
    g.add(ferrisWheel);

    // Support A-frame for Ferris wheel
    const legA = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.82, 6), makeMaterial(0xdce7ef, 0.4));
    legA.position.set(-0.18, yTop + 0.78, -0.15);
    legA.rotation.z = -0.26;
    const legB = legA.clone();
    legB.position.set(0.38, yTop + 0.78, -0.15);
    legB.rotation.z = 0.26;
    g.add(legA, legB);

    // Floating celebratory golden halo
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.03, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd875, transparent: true, opacity: 0.7 })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.set(0.1, yTop + 2.05, -0.15);
    g.add(halo);

    addQTree(g, -0.88, yTop, 0.55, 0.9, 0x3eb88a);
    addQTree(g, 0.92, yTop, 0.52, 0.85, 0x2fa87c);
  }

  g.scale.setScalar(0.001);
  g.position.y = -2.8;
  g.visible = false;
  islandsGroup.add(g);
  islandObjs.push({ group: g, cfg, idx });
});

// ============================================================================
// SIX LUMINOUS KAOHSIUNG BRIDGES (approved 2026-12-22)
// 1.大港橋 2.前鎮之星 3.高屏溪斜張橋 4.翠華自行車景觀天橋 5.下淡水溪鐵橋 6.輕軌愛河橋
// ============================================================================
const bridgesGroup = new THREE.Group();
scene.add(bridgesGroup);
const bridgeObjs = [];

const BRIDGE_DEFS = [
  { name: "大港橋",             from: 1, to: 3, height: 1.05, color: 0xf2ede2, style: "shell" },
  { name: "前鎮之星",           from: 3, to: 4, height: 1.05, color: 0xffd875, style: "arch" },
  { name: "高屏溪斜張橋",       from: 2, to: 3, height: 1.35, color: 0xffd875, style: "cable" },
  { name: "翠華自行車景觀天橋", from: 0, to: 4, height: 0.88, color: 0x2ce6f0, style: "arch" },
  { name: "下淡水溪鐵橋",       from: 0, to: 2, height: 0.72, color: 0xdce7ef, style: "truss" },
  { name: "輕軌愛河橋",         from: 2, to: 4, height: 0.95, color: 0x52f0e8, style: "arch" }
];

BRIDGE_DEFS.forEach((b, idx) => {
  const g = new THREE.Group();
  const a = ISLAND_ANCHORS[b.from].pos;
  const c = ISLAND_ANCHORS[b.to].pos;
  const dir = new THREE.Vector3().subVectors(c, a).normalize();
  const start = a.clone().addScaledVector(dir, ISLAND_ANCHORS[b.from].r * 0.82);
  const end = c.clone().addScaledVector(dir, -ISLAND_ANCHORS[b.to].r * 0.82);
  start.y = 0.25; end.y = 0.25;
  const mid = start.clone().lerp(end, 0.5);
  mid.y = b.height;

  // S-curve offset for Love River Heart Bridge
  const perp = new THREE.Vector3(-dir.z, 0, dir.x);
  const curvePts = b.style === "curve"
    ? [start, start.clone().lerp(end, 0.33).addScaledVector(perp, 0.55).setY(b.height * 0.9), start.clone().lerp(end, 0.66).addScaledVector(perp, -0.55).setY(b.height * 0.9), end]
    : [start, mid, end];

  const curve = new THREE.CatmullRomCurve3(curvePts);
  const deckMat = makeMaterial(b.color, 0.25, 0.45, b.color, 0.55);
  const deck = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.085, 8, false), deckMat);
  g.add(deck);

  // Architectural signature detail per bridge
  if (b.style === "cable") {
    // Tall angled single pylon of Gaoping River Cable-Stayed Bridge
    const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 2.35, 8), makeMaterial(0xf5f2ea, 0.3, 0.4, 0xffd875, 0.35));
    pylon.position.set(mid.x, 1.25, mid.z);
    pylon.rotation.z = 0.16;
    g.add(pylon);
    const tip = new THREE.Vector3(mid.x - 0.18, 2.35, mid.z);
    const cablePts = [];
    for (let k = 1; k <= 5; k++) {
      const p = curve.getPoint(k / 6);
      cablePts.push(tip, p);
    }
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(cablePts), new THREE.LineBasicMaterial({ color: 0xffe49e })));
  } else if (b.style === "shell") {
    // Dagang Bridge white shell mast
    const mast = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.35, 4), makeMaterial(0xffffff, 0.25, 0.3, 0x52f0e8, 0.4));
    mast.position.set(mid.x, mid.y + 0.55, mid.z);
    g.add(mast);
  } else if (b.style === "twin" || b.style === "arch") {
    const archCurve = new THREE.CatmullRomCurve3([start, mid.clone().setY(b.height + 0.65), end]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(archCurve, 24, 0.04, 6, false), deckMat));
  }

  g.scale.set(1, 0.001, 1);
  g.visible = false;
  bridgesGroup.add(g);
  bridgeObjs.push({ group: g, idx });
});

// ============================================================================
// CINEMATIC WEBAUDIO SYNTH (Igloo Inc. + Lusion Deep Sub-Bass & Brass Swell)
// ============================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.started = false;
  }
  start() {
    if (this.started) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume();
      this.started = true;
      this.scheduleScore();
    } catch (e) { /* ignore autoplay restrictions in headless */ }
  }
  scheduleScore() {
    const ctx = this.ctx;
    const t0 = ctx.currentTime + 0.02;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.85, t0);
    master.connect(ctx.destination);

    // 1. Massive Sub-Drop Impact at t = 0.0s (Click)
    const dropOsc = ctx.createOscillator();
    const dropGain = ctx.createGain();
    dropOsc.type = "sine";
    dropOsc.frequency.setValueAtTime(118, t0);
    dropOsc.frequency.exponentialRampToValueAtTime(34, t0 + 1.35);
    dropGain.gain.setValueAtTime(0.9, t0);
    dropGain.gain.exponentialRampToValueAtTime(0.001, t0 + 2.4);
    dropOsc.connect(dropGain).connect(master);
    dropOsc.start(t0); dropOsc.stop(t0 + 2.5);

    // Crystalline shatter chimes at t = 0.0s
    [587.3, 880, 1174.7, 1318.5, 1760].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, t0 + i * 0.045);
      g.gain.setValueAtTime(0.11, t0 + i * 0.045);
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + 1.6 + i * 0.12);
      o.connect(g).connect(master);
      o.start(t0 + i * 0.045); o.stop(t0 + 2.1);
    });

    // 2. Continuous Sub-Bass Pulse (D1=36.7Hz -> Bb0 -> C1 -> D1)
    const bassNotes = [
      [0.0, 4.5, 36.71],
      [4.5, 7.5, 43.65],
      [7.5, 10.5, 49.00],
      [10.5, 13.0, 58.27],
      [13.0, 15.5, 65.41],
      [15.5, 18.4, 73.42]
    ];
    bassNotes.forEach(([s, e, f]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t0 + s);
      g.gain.setValueAtTime(0.001, t0 + s);
      g.gain.linearRampToValueAtTime(0.32, t0 + s + 0.35);
      g.gain.setValueAtTime(0.28, t0 + e - 0.3);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + e);
      o.connect(g).connect(master);
      o.start(t0 + s); o.stop(t0 + e + 0.05);
    });

    // 3. Rhythmic Cinematic Percussion Hits during Stage 2 (Tetrapod Surge: 4.5s - 10.5s)
    for (let bt = 4.5; bt <= 10.2; bt += 0.75) {
      const k = ctx.createOscillator();
      const kg = ctx.createGain();
      k.type = "sine";
      k.frequency.setValueAtTime(92, t0 + bt);
      k.frequency.exponentialRampToValueAtTime(36, t0 + bt + 0.22);
      kg.gain.setValueAtTime(0.5, t0 + bt);
      kg.gain.exponentialRampToValueAtTime(0.001, t0 + bt + 0.42);
      k.connect(kg).connect(master);
      k.start(t0 + bt); k.stop(t0 + bt + 0.45);
    }

    // 4. Wide Detuned Brass/Pad Chords (Stage 3 & Finale)
    const chords = [
      { s: 1.0,  e: 6.0,  notes: [146.8, 220.0, 261.6, 329.6], vol: 0.065 }, // Dm9
      { s: 5.5,  e: 11.0, notes: [174.6, 220.0, 261.6, 349.2], vol: 0.075 }, // Fmaj7
      { s: 10.5, e: 15.8, notes: [116.5, 174.6, 220.0, 293.7, 349.2], vol: 0.085 }, // Bbmaj7
      { s: 15.0, e: 18.8, notes: [146.8, 220.0, 293.7, 370.0, 440.0, 587.3], vol: 0.095 } // Dmaj9 triumphant
    ];
    chords.forEach((ch) => {
      ch.notes.forEach((freq) => {
        const o = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(freq, t0 + ch.s);
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(380, t0 + ch.s);
        flt.frequency.exponentialRampToValueAtTime(1950, t0 + (ch.s + ch.e) * 0.5);
        flt.frequency.exponentialRampToValueAtTime(620, t0 + ch.e);
        g.gain.setValueAtTime(0.0005, t0 + ch.s);
        g.gain.linearRampToValueAtTime(ch.vol, t0 + ch.s + 1.0);
        g.gain.exponentialRampToValueAtTime(0.0008, t0 + ch.e);
        o.connect(flt).connect(g).connect(master);
        o.start(t0 + ch.s); o.stop(t0 + ch.e + 0.05);
      });
    });

    // 5. Harbor Bell Finale Toll at 15.6s
    [293.66, 587.33, 880.0, 1174.66].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(freq, t0 + 15.6);
      g.gain.setValueAtTime(0.10 / (i + 1), t0 + 15.6);
      g.gain.exponentialRampToValueAtTime(0.0005, t0 + 18.8);
      o.connect(g).connect(master);
      o.start(t0 + 15.6); o.stop(t0 + 19.0);
    });
  }
}
const sound = new SoundEngine();

// ============================================================================
// CORE DETERMINISTIC TIMELINE UPDATE: updateScene(t)
// t < 0: Standby (building gently breathing; t in [-0.4, 0) shows tap ripple)
// t in [0.0, 4.5]: Stage 1 — Music Center Click Deconstruction & Light Ribbons
// t in [4.5, 10.5]: Stage 2 — Morph & Flight Through 42 3D Harbor Tetrapods
// t in [10.5, 15.5]: Stage 3 — Tetrapods Converge -> 5 Islands & 7 Bridges Rise
// t in [15.5, 18.0]: Stage 4 — Panoramic Finale Reveal
// ============================================================================
const tmpPos = new THREE.Vector3();
const tmpLook = new THREE.Vector3();

function updateScene(t) {
  const isPortrait = camera.aspect < 0.85;
  const simTime = t < 0 ? t + 10.0 : t + 10.0;

  // 1. Sky & Ocean uniforms
  const warmth = smoothstep(11.2, 16.2, t);
  skyMat.uniforms.uWarmth.value = warmth;
  skyMat.uniforms.uTime.value = simTime;
  oceanMat.uniforms.uTime.value = simTime;
  oceanMat.uniforms.uWarmth.value = warmth;
  oceanMat.uniforms.uShock.value = t >= 0 && t < 3.0 ? t / 3.0 : -1.0;

  // Fog & exposure transition
  scene.fog.color.setHex(0x041326).lerp(new THREE.Color(0x0d3652), warmth);
  scene.fog.density = lerp(0.015, 0.0075, warmth);

  // 2. Volumetric searchlights (bright in standby, fade as building explodes)
  const beamVis = 1.0 - smoothstep(0.2, 3.2, t);
  beamGroup.visible = beamVis > 0.01;
  beams.forEach((b) => {
    b.material.opacity = 0.12 * beamVis;
    b.rotation.z = b.userData.baseRz + Math.sin(simTime * b.userData.speed + b.userData.phase) * 0.09;
  });

  // 3. Stage 1: Kaohsiung Music Center (Standby breathing -> Explosive Deconstruction)
  const mcFade = 1.0 - smoothstep(4.2, 5.4, t);
  musicCenterGroup.visible = mcFade > 0.01;
  if (musicCenterGroup.visible) {
    const hoverY = t < 0 ? Math.sin(simTime * 1.4) * 0.12 : 0;
    musicCenterGroup.position.y = hoverY;
    mcModules.forEach((m) => {
      const u = m.userData;
      if (t <= 0) {
        m.position.copy(u.homePos);
        m.rotation.copy(u.homeRot);
        m.scale.setScalar(1.0);
      } else {
        const localT = Math.max(0, t - u.delay);
        const explode = easeOutCubic(localT / 3.6);
        const swirlAng = localT * 0.85;
        const dist = explode * u.speed;
        const px = u.homePos.x + u.dir.x * dist;
        const py = u.homePos.y + u.dir.y * dist + Math.sin(localT * 1.8) * 0.7;
        const pz = u.homePos.z + u.dir.z * dist;
        const cosA = Math.cos(swirlAng), sinA = Math.sin(swirlAng);
        m.position.set(px * cosA - pz * sinA, Math.max(0.25, py), px * sinA + pz * cosA);
        m.rotation.set(
          u.homeRot.x + u.rotVel.x * localT,
          u.homeRot.y + u.rotVel.y * localT,
          u.homeRot.z + u.rotVel.z * localT
        );
        m.scale.setScalar(Math.max(0.001, mcFade * (1.0 - explode * 0.18)));
      }
    });
  }

  // 4. Lusion Glowing Ocean Current Ribbons (Stages 1 -> 3)
  const ribFadeIn = smoothstep(0.05, 0.9, t);
  const ribFadeOut = 1.0 - smoothstep(12.2, 14.8, t);
  const ribAlpha = ribFadeIn * ribFadeOut;
  ribbonGroup.visible = ribAlpha > 0.01;
  ribbons.forEach((r, idx) => {
    r.mat.opacity = ribAlpha * 0.68;
    r.mesh.rotation.y = r.baseAng + t * r.speed;
    const sc = lerp(0.35, 1.25, smoothstep(0.0, 5.5, t)) * lerp(1.0, 0.65, smoothstep(10.0, 14.0, t));
    r.mesh.scale.setScalar(sc);
  });

  // 5. Stage 2 & 3: 42 True 3D Harbor Tetrapods (Morph -> Vortex Flight -> Island Breakwaters)
  const tetraAppear = smoothstep(3.8, 5.3, t);
  tetrapodGroup.visible = tetraAppear > 0.005;
  if (tetrapodGroup.visible) {
    const vortexMix = smoothstep(4.5, 6.4, t);
    const converge = easeInOutCubic((t - 10.4) / 3.4);

    tetrapods.forEach((tp) => {
      const u = tp.userData;
      tp.visible = true;

      // Swirling ocean vortex position
      const ang = u.vortexAngle + (t - 4.5) * u.vortexSpeed;
      const rad = u.vortexRadius * (1.0 - 0.14 * Math.sin((t - 4.5) * 0.9 + u.phase));
      const vx = Math.cos(ang) * rad;
      const vy = u.vortexY + Math.sin(t * 1.6 + u.phase) * 0.65;
      const vz = Math.sin(ang) * rad;

      // Smoothly move from Music Center explosion -> Vortex -> Island coastal breakwater
      const p1x = lerp(u.birthPos.x, vx, vortexMix);
      const p1y = lerp(u.birthPos.y, vy, vortexMix);
      const p1z = lerp(u.birthPos.z, vz, vortexMix);

      // Helical dive into coastal breakwater during Stage 3
      const spiralLift = Math.sin(converge * Math.PI) * 3.2;
      tp.position.set(
        lerp(p1x, u.coastPos.x, converge),
        lerp(p1y, u.coastPos.y, converge) + spiralLift,
        lerp(p1z, u.coastPos.z, converge)
      );

      // Tumble dramatically in Stage 2, settle upright on shoreline in Stage 3
      const spinAmt = (1.0 - converge) * (t - 3.8) * u.rotSpeed;
      tp.rotation.set(
        u.rotAxis.x * spinAmt,
        u.rotAxis.y * spinAmt + u.phase,
        u.rotAxis.z * spinAmt
      );

      const finalCoastScale = 0.23;
      const s = lerp(u.baseScale, finalCoastScale, converge) * easeOutBack(tetraAppear);
      tp.scale.setScalar(Math.max(0.001, s));
    });
  }

  // 6. Stage 3 & 4: Five Kaohsiung Islands & Seven Bridges
  const islandsActive = t > 11.4;
  islandsGroup.visible = islandsActive;
  if (islandsActive) {
    islandObjs.forEach(({ group, idx }) => {
      const localT = (t - (11.6 + idx * 0.34)) / 1.75;
      const p = easeOutBack(localT);
      if (localT > 0) {
        group.visible = true;
        group.scale.setScalar(Math.max(0.001, p));
        group.position.y = lerp(-2.4, 0.0, easeOutCubic(localT));
      } else {
        group.visible = false;
      }
    });
    if (ferrisWheel) ferrisWheel.rotation.z = simTime * 0.55;
    if (lighthouseBeacon) {
      const pulse = 0.85 + 0.35 * Math.sin(simTime * 4.5);
      lighthouseBeacon.scale.setScalar(pulse);
    }
  }

  const bridgesActive = t > 13.0;
  bridgesGroup.visible = bridgesActive;
  if (bridgesActive) {
    bridgeObjs.forEach(({ group, idx }) => {
      const localT = (t - (13.1 + idx * 0.24)) / 1.25;
      if (localT > 0) {
        group.visible = true;
        const p = easeOutCubic(localT);
        group.scale.set(1, Math.max(0.001, p), 1);
      } else {
        group.visible = false;
      }
    });
  }

  // 7. Particles update
  const posArr = pGeo.attributes.position.array;
  const explodeT = t > 0 ? smoothstep(0.0, 2.5, t) : 0;
  const convergeP = smoothstep(10.5, 14.5, t);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const m = pMeta[i];
    const ang = m.angle + simTime * m.speed * (t > 0 && t < 11 ? 0.65 : 0.14);
    let r = m.rad + explodeT * m.burstSpeed * (1.0 - smoothstep(3.5, 10.5, t) * 0.55);
    let y = m.y + Math.sin(simTime * 0.9 + m.angle) * 0.55 + explodeT * m.burstElev * (1.0 - convergeP);
    let x = Math.cos(ang) * r;
    let z = Math.sin(ang) * r;
    if (convergeP > 0.01) {
      const anc = ISLAND_ANCHORS[m.islandIdx].pos;
      const orbR = 1.6 + (i % 7) * 0.45;
      const tx = anc.x + Math.cos(ang * 1.3) * orbR;
      const tz = anc.z + Math.sin(ang * 1.3) * orbR;
      const ty = 0.6 + (i % 5) * 0.85;
      x = lerp(x, tx, convergeP);
      y = lerp(y, ty, convergeP);
      z = lerp(z, tz, convergeP);
    }
    posArr[i * 3] = x;
    posArr[i * 3 + 1] = Math.max(0.15, y);
    posArr[i * 3 + 2] = z;
  }
  pGeo.attributes.position.needsUpdate = true;

  // 8. Cinematic Camera Choreography (Auto-adapted for Desktop 16:9 & Mobile Portrait 9:16)
  const zScale = isPortrait ? 1.56 : 1.0;

  if (t <= 0) {
    // Standby: reverent slow orbit around Kaohsiung Music Center
    const a = Math.sin(simTime * 0.35) * 0.22;
    const dist = 12.6 * zScale;
    tmpPos.set(Math.sin(a) * dist + 0.6, 3.3 + Math.sin(simTime * 0.6) * 0.18, Math.cos(a) * dist);
    tmpLook.set(0.3, 2.35, 0.0);
  } else if (t <= 4.5) {
    // Stage 1: Dynamic orbital rush as Music Center explodes
    const p = easeInOutCubic(t / 4.5);
    const a = lerp(0.15, 1.35, p);
    const dist = lerp(12.6, 9.8, p) * zScale;
    tmpPos.set(Math.sin(a) * dist, lerp(3.3, 5.2, p), Math.cos(a) * dist);
    tmpLook.set(0, lerp(2.35, 2.8, p), 0);
  } else if (t <= 10.5) {
    // Stage 2: Fly-through the swirling 3D Tetrapods field!
    const p = (t - 4.5) / 6.0;
    const a = lerp(1.35, 3.85, easeInOutCubic(p));
    const dist = (9.8 - Math.sin(p * Math.PI) * 3.8) * (isPortrait ? 1.38 : 1.0);
    tmpPos.set(Math.sin(a) * dist, lerp(5.2, 4.2, p) + Math.sin(p * Math.PI * 2) * 0.9, Math.cos(a) * dist);
    tmpLook.set(Math.cos(a) * 1.4, 2.1, Math.sin(a) * 1.4);
  } else if (t <= 15.5) {
    // Stage 3: Pull back & elevate to watch Tetrapods converge into 5 Islands & 7 Bridges
    const p = easeInOutCubic((t - 10.5) / 5.0);
    const startA = 3.85;
    const a = lerp(startA, Math.PI * 2.0, p); // sweep cleanly to front panoramic view (angle = 0 / 2pi)
    const endDist = isPortrait ? 27.0 : 15.2;
    const endY = isPortrait ? 17.8 : 9.4;
    const dist = lerp(9.8 * (isPortrait ? 1.38 : 1.0), endDist, p);
    tmpPos.set(Math.sin(a) * dist, lerp(4.2, endY, p), Math.cos(a) * dist);
    tmpLook.set(0, lerp(2.1, 0.55, p), lerp(0, 0.25, p));
  } else {
    // Stage 4: Grand Panoramic Harbor Reveal with subtle floating drift
    const p = clamp01((t - 15.5) / 2.5);
    const endDist = isPortrait ? 27.0 : 15.2;
    const endY = isPortrait ? 17.8 : 9.4;
    const drift = Math.sin(p * Math.PI * 0.5) * 0.08;
    tmpPos.set(Math.sin(drift) * endDist, endY + p * 0.5, Math.cos(drift) * endDist);
    tmpLook.set(0, 0.55, 0.25);
  }

  camera.position.copy(tmpPos);
  camera.lookAt(tmpLook);

  // 9. UI Overlays synchronized deterministically with t
  // Click flash
  if (t >= 0 && t < 0.75) {
    flashEl.style.opacity = String((1.0 - t / 0.75) * 0.72);
  } else {
    flashEl.style.opacity = "0";
  }

  // Standby prompt & tap ripple (100% deterministic)
  if (t < 0) {
    tapPrompt.style.display = "flex";
    tapPrompt.style.opacity = "1";
    tapPrompt.style.pointerEvents = "auto";
    skipBtn.style.display = "block";
    if (t > -0.45) {
      const rp = (t + 0.45) / 0.45;
      tapRipple.style.opacity = String(Math.sin(rp * Math.PI) * 0.95);
      tapRipple.style.transform = `scale(${0.45 + rp * 1.15})`;
    } else {
      tapRipple.style.opacity = "0";
    }
  } else {
    const promptFade = 1.0 - smoothstep(0.0, 0.30, t);
    tapPrompt.style.opacity = String(promptFade);
    tapPrompt.style.pointerEvents = "none";
    tapPrompt.style.display = promptFade > 0.01 ? "flex" : "none";
    tapRipple.style.opacity = "0";
    skipBtn.style.display = "block";
  }

  // Stage Captions (Stages 1, 2, 3)
  let capAlpha = 0, zh = "", en = "";
  if (t >= 0.35 && t < 4.35) {
    zh = "高雄流行音樂中心解構";
    en = "01 · KAOHSIUNG MUSIC CENTER";
    capAlpha = smoothstep(0.35, 0.85, t) * (1.0 - smoothstep(3.8, 4.35, t));
  } else if (t >= 4.75 && t < 10.25) {
    zh = "港灣消波塊奔湧展開";
    en = "02 · HARBOR TETRAPODS SURGE";
    capAlpha = smoothstep(4.75, 5.35, t) * (1.0 - smoothstep(9.6, 10.25, t));
  } else if (t >= 10.75 && t < 14.95) {
    zh = "五座建築島與六橋成形";
    en = "03 · FIVE ISLANDS & SIX BRIDGES";
    capAlpha = smoothstep(10.75, 11.35, t) * (1.0 - smoothstep(14.3, 14.95, t));
  }
  stageCap.style.opacity = String(capAlpha);
  if (zh) {
    stageZh.textContent = zh;
    stageEn.textContent = en;
  }

  // Finale Title & 5-Island Legend (Stage 4)
  const finAlpha = smoothstep(15.2, 16.3, t);
  finaleTitle.style.opacity = String(finAlpha);
  finaleTitle.style.transform = `translateX(-50%) translateY(${(1 - finAlpha) * -12}px)`;
  islandLegend.style.opacity = String(finAlpha);
  islandLegend.style.transform = `translateX(-50%) translateY(${(1 - finAlpha) * 10}px)`;

  renderer.render(scene, camera);
}

// ============================================================================
// REAL-TIME INTERACTIVE LOOP & SEAMLESS MAIN-ISLAND HANDOFF
// ============================================================================
let state = "standby"; // "standby" | "playing" | "done" | "manual" | "hidden"
let standbyStart = performance.now();
let playStart = 0;
let rafId = 0;
const introWrap = document.getElementById("intro3d");
const enterBtn = document.getElementById("introEnter");

function finishAndEnter() {
  state = "hidden";
  if (introWrap) {
    introWrap.classList.add("fade-out");
    setTimeout(() => {
      introWrap.style.display = "none";
      if (typeof window.__onIntroComplete === "function") window.__onIntroComplete();
    }, 380);
  } else if (typeof window.__onIntroComplete === "function") {
    window.__onIntroComplete();
  }
}

function startIntro() {
  if (state !== "standby") return;
  state = "playing";
  playStart = performance.now();
  try { sound.start(); } catch (_) {}
}

function skipIntro() {
  try {
    if (sound.ctx && sound.ctx.state === "running") {
      sound.master && sound.master.gain.setTargetAtTime(0.0001, sound.ctx.currentTime, 0.08);
    }
  } catch (_) {}
  finishAndEnter();
}

function replayIntro() {
  if (introWrap) {
    introWrap.style.display = "block";
    introWrap.classList.remove("fade-out");
  }
  if (replayBtn) replayBtn.style.display = "none";
  if (enterBtn) enterBtn.style.display = "none";
  state = "standby";
  standbyStart = performance.now();
  sound.started = false;
  resize();
}

canvas.addEventListener("click", startIntro);
if (tapPrompt) tapPrompt.addEventListener("click", startIntro);
if (skipBtn) skipBtn.addEventListener("click", (e) => { e.stopPropagation(); skipIntro(); });
if (replayBtn) replayBtn.addEventListener("click", (e) => { e.stopPropagation(); replayIntro(); });
if (enterBtn) enterBtn.addEventListener("click", (e) => { e.stopPropagation(); finishAndEnter(); });

function tick(now) {
  rafId = requestAnimationFrame(tick);
  if (state === "manual" || state === "hidden") return;
  if (state === "standby") {
    const dt = (now - standbyStart) / 1000;
    updateScene(-10.0 + (dt % 60));
  } else if (state === "playing") {
    const t = (now - playStart) / 1000;
    if (t >= DURATION) {
      updateScene(DURATION);
      state = "done";
      if (enterBtn) enterBtn.style.display = "inline-flex";
      if (replayBtn) replayBtn.style.display = "inline-flex";
      // Auto-enter main island after 2.4s if user hasn't clicked replay
      setTimeout(() => { if (state === "done") finishAndEnter(); }, 2400);
    } else {
      updateScene(t);
    }
  }
}
rafId = requestAnimationFrame(tick);

window.__replayIntro = replayIntro;
window.__skipIntro = skipIntro;
window.__intro = {
  ready: true,
  duration: DURATION,
  setManual() { state = "manual"; },
  renderAt(t) {
    state = "manual";
    if (introWrap) { introWrap.style.display = "block"; introWrap.classList.remove("fade-out"); }
    updateScene(t);
  },
  enterMain: finishAndEnter
};
