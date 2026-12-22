// 模組化高雄造型橋樑系統 — 2026-12-22 立勛「實景＋輪廓線」審核定案 6 座
// 1.大港橋(contour_01) 2.前鎮之星(contour_03) 3.高屏溪斜張橋(contour_04)
// 4.翠華自行車景觀天橋(contour_06) 5.下淡水溪鐵橋(contour_08) 6.輕軌愛河橋(contour_11)
// 透過 buildBridge(styleKey, ...) 以局部座標（沿橋方向 s、橫向 w、高度 y）建模，造型可替換。

export const BRIDGE_BUILDERS = {};

export function bridgePoint(b, islands, t, sCurve = 0) {
  const A = islands[b.a], B = islands[b.b];
  const dx = B.cx - A.cx, dz = B.cz - A.cz;
  const len = Math.hypot(dx, dz) || 1;
  const px = -dz / len, pz = dx / len;
  const lat = sCurve ? Math.sin(t * Math.PI * 2) * sCurve : 0;
  return { x: A.cx + dx * t + px * lat, y: 1.48 + Math.sin(t * Math.PI) * 1.15, z: A.cz + dz * t + pz * lat };
}

function frame(b, islands) {
  const A = islands[b.a], B = islands[b.b];
  const dx = B.cx - A.cx, dz = B.cz - A.cz;
  const L = Math.hypot(dx, dz) || 1;
  const ux = dx / L, uz = dz / L;       // along
  const wx = -uz, wz = ux;              // lateral
  const P = (s, w = 0, y = 0) => ({ x: A.cx + ux * s + wx * w, y, z: A.cz + uz * s + wz * w });
  return { A, B, L, ux, uz, wx, wz, P, ang: Math.atan2(uz, ux), s0: A.rx * 0.55, s1: L - B.rx * 0.55 };
}

function H(THREE, helpers) {
  const { box, cyl, tor, sph, add } = helpers;
  const V = p => new THREE.Vector3(p.x, p.y, p.z);
  function beam(g, p1, p2, r, color, seg = 8) {
    const a = V(p1), c = V(p2);
    const d = new THREE.Vector3().subVectors(c, a);
    const len = d.length();
    if (len < 0.001) return null;
    const m = cyl(g, r, r, len, color, (a.x + c.x) / 2, (a.y + c.y) / 2, (a.z + c.z) / 2, { seg });
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return m;
  }
  function tube(g, pts, r, color, seg = 8) {
    const curve = new THREE.CatmullRomCurve3(pts.map(V));
    return add(g, new THREE.TubeGeometry(curve, Math.max(12, pts.length * 3), r, seg, false), color);
  }
  // box aligned with bridge axis, optional pitch (rotation about lateral axis)
  function abox(g, len, h, w, color, p, ang, pitch = 0) {
    const m = box(g, len, h, w, color, p.x, p.y, p.z);
    m.rotation.order = "YZX";
    m.rotation.y = -ang;
    m.rotation.z = pitch;
    return m;
  }
  return { box, cyl, tor, sph, add, beam, tube, abox };
}

// Deck made of short segments following a height profile
function deckRun(g, F, h, prof, width, color, edge, N = 26) {
  const span = F.s1 - F.s0;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, tm = (i + 0.5) / N;
    const y0 = prof(t0), y1 = prof(t1);
    const s = F.s0 + tm * span;
    const pitch = Math.atan2(y1 - y0, span / N);
    h.abox(g, span / N + 0.08, 0.16, width, color, F.P(s, 0, prof(tm)), F.ang, pitch);
    if (edge) h.abox(g, span / N + 0.08, 0.05, width * 0.72, edge, F.P(s, 0, prof(tm) + 0.1), F.ang, pitch);
  }
}
const S = (F, t) => F.s0 + t * (F.s1 - F.s0);
const smooth = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

// ---------------------------------------------------------------------------
// 1. 大港橋：白色貝殼流線＋高聳單塔（下段格狀桁架）＋放射斜張鋼索
// ---------------------------------------------------------------------------
BRIDGE_BUILDERS.dagangShell = (g, b, islands, THREE, helpers) => {
  const F = frame(b, islands), h = H(THREE, helpers);
  const prof = t => 1.45 + Math.sin(t * Math.PI) * 0.25 + Math.exp(-Math.pow((t - 0.6) / 0.13, 2)) * 0.75;
  deckRun(g, F, h, prof, 1.45, "#F8FAFC", "#D6E6EF", 30);
  // White shell canopy arching over the deck around the tower
  const shellPts = [];
  for (let i = 0; i <= 16; i++) {
    const t = 0.44 + (i / 16) * 0.36;
    shellPts.push(F.P(S(F, t), 0.62, prof(t) + 0.18 + Math.sin((i / 16) * Math.PI) * 0.62));
  }
  h.tube(g, shellPts, 0.11, "#FFFFFF", 10);
  const shellPts2 = shellPts.map(p => ({ ...p }));
  h.tube(g, shellPts2.map((p, i) => { const q = F.P(S(F, 0.44 + (i / 16) * 0.36), -0.62, p.y); return q; }), 0.11, "#FFFFFF", 10);
  // Tall single mast with lattice lower section
  const tp = 0.6, sT = S(F, tp), yDeck = prof(tp);
  const mastBase = yDeck - 1.2, mastTop = yDeck + 4.6, latticeTop = yDeck + 2.6;
  for (const w of [-0.16, 0.16]) h.beam(g, F.P(sT, w, mastBase), F.P(sT, w, latticeTop), 0.06, "#FFFFFF");
  const steps = 6;
  for (let k = 0; k < steps; k++) {
    const ya = mastBase + 0.9 + (k / steps) * (latticeTop - mastBase - 0.9);
    const yb = mastBase + 0.9 + ((k + 1) / steps) * (latticeTop - mastBase - 0.9);
    h.beam(g, F.P(sT, -0.16, ya), F.P(sT, 0.16, yb), 0.03, "#E3EDF3");
    h.beam(g, F.P(sT, 0.16, ya), F.P(sT, -0.16, yb), 0.03, "#E3EDF3");
  }
  h.beam(g, F.P(sT, 0, latticeTop - 0.1), F.P(sT, 0, mastTop), 0.075, "#FFFFFF");
  // Radiating stay cables from mast to deck (both directions, both deck edges)
  const cables = [[0.08, 0.9], [0.2, 0.78], [0.33, 0.66], [0.45, 0.55], [0.74, 0.62], [0.84, 0.76], [0.94, 0.9]];
  cables.forEach(([t, f]) => {
    const yA = yDeck + 1.2 + f * 3.0;
    for (const w of [-0.66, 0.66]) h.beam(g, F.P(sT, 0, yA), F.P(S(F, t), w, prof(t) + 0.12), 0.022, "#CFE3EC", 6);
  });
};

// ---------------------------------------------------------------------------
// 2. 前鎮之星：三叉白色弧形空中迴廊＋橢圓飛碟棚＋彎曲白色支柱
// ---------------------------------------------------------------------------
BRIDGE_BUILDERS.qianzhenUfo = (g, b, islands, THREE, helpers) => {
  const F = frame(b, islands), h = H(THREE, helpers);
  const span = F.s1 - F.s0;
  const prof = t => 1.55 + Math.sin(t * Math.PI) * 1.25 - Math.sin(t * Math.PI * 2) * 0.12;
  deckRun(g, F, h, prof, 1.25, "#FBFBF8", null, 30);
  deckRun(g, F, h, t => prof(t) + 0.1, 0.42, "#C85A28", null, 30);
  // white railings
  for (const w of [-0.6, 0.6]) {
    const pts = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(F.P(S(F, t), w, prof(t) + 0.42)); }
    h.tube(g, pts, 0.035, "#FFFFFF", 6);
  }
  // UFO elliptical canopy hovering over the crest
  const sc = S(F, 0.52), yc = prof(0.52);
  const disc = h.cyl(g, 1.75, 1.55, 0.14, "#F4F6F2", sc && F.P(sc, 0, yc + 1.75).x, yc + 1.75, F.P(sc, 0, 0).z, { seg: 28 });
  disc.scale.set(1.0, 1, 0.72);
  disc.rotation.y = -F.ang;
  const rim = h.tor(g, 1.7, 0.07, "#FFFFFF", F.P(sc, 0, yc + 1.75).x, yc + 1.75, F.P(sc, 0, 0).z, { rx: Math.PI / 2 });
  rim.scale.set(1.0, 0.72, 1); rim.rotation.z = -F.ang;
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const px = Math.cos(a) * 1.05, pz = Math.sin(a) * 0.72;
    const wxp = Math.cos(F.ang) * px - Math.sin(F.ang) * pz, wzp = Math.sin(F.ang) * px + Math.cos(F.ang) * pz;
    const c = F.P(sc, 0, 0);
    h.beam(g, { x: c.x + wxp * 0.55, y: yc + 0.2, z: c.z + wzp * 0.55 }, { x: c.x + wxp, y: yc + 1.7, z: c.z + wzp }, 0.035, "#FFFFFF", 6);
  }
  // Three-fork curved white supports under the crest (三叉)
  const forks = [[-0.22, -0.9], [0.0, 0.0], [0.22, 0.9]];
  forks.forEach(([dt, wOut]) => {
    const top = F.P(S(F, 0.52 + dt * 0.4), 0, prof(0.52 + dt * 0.4) - 0.1);
    const pts = [top,
      F.P(S(F, 0.52 + dt), wOut * 0.35, 1.2),
      F.P(S(F, 0.5 + dt * 1.6), wOut * 0.8, 0.1)];
    h.tube(g, pts, 0.12, "#FFFFFF", 10);
  });
  // side branch arms curving down (arc corridor)
  for (const sd of [-1, 1]) {
    const pts = [F.P(S(F, 0.52), sd * 0.6, prof(0.52) - 0.05), F.P(S(F, 0.52 + sd * 0.2), sd * 1.25, 1.25), F.P(S(F, 0.52 + sd * 0.32), sd * 1.55, 0.2)];
    h.tube(g, pts, 0.09, "#FFFFFF", 8);
  }
};

// ---------------------------------------------------------------------------
// 3. 高屏溪斜張橋：高聳倒 Y 單塔＋大片不對稱斜張鋼索
// ---------------------------------------------------------------------------
BRIDGE_BUILDERS.gaopingInvertedY = (g, b, islands, THREE, helpers) => {
  const F = frame(b, islands), h = H(THREE, helpers);
  const prof = () => 1.7;
  deckRun(g, F, h, prof, 1.55, "#ECEAE4", null, 28);
  // piers under deck
  for (const t of [0.12, 0.86]) { const p = F.P(S(F, t), 0, 0); h.cyl(g, 0.22, 0.28, 1.7, "#D9D6CE", p.x, 0.8, p.z, { seg: 10 }); }
  const tT = 0.27, sT = S(F, tT);
  const yJ = 3.55, yTop = 6.3;
  // inverted Y: two legs splaying laterally, joining into one tall mast
  for (const w of [-1.15, 1.15]) h.beam(g, F.P(sT, w, -0.1), F.P(sT, 0.0, yJ), 0.15, "#F4F3EF", 10);
  h.beam(g, F.P(sT, 0, yJ - 0.1), F.P(sT, 0, yTop), 0.13, "#F7F6F3", 10);
  // long side cables (fan) toward t → 1
  for (let k = 1; k <= 8; k++) {
    const t = tT + 0.07 + (k - 1) * 0.078;
    const yA = yJ + 0.15 + (k - 1) * 0.31;
    for (const w of [-0.72, 0.72]) h.beam(g, F.P(sT, 0, yA), F.P(S(F, Math.min(0.97, t)), w, 1.8), 0.02, "#DCE6EA", 5);
  }
  // short back-stay side
  for (let k = 1; k <= 3; k++) {
    const t = tT - k * 0.075;
    const yA = yJ + 0.3 + (k - 1) * 0.55;
    for (const w of [-0.72, 0.72]) h.beam(g, F.P(sT, 0, yA), F.P(S(F, Math.max(0.02, t)), w, 1.8), 0.02, "#DCE6EA", 5);
  }
};

// ---------------------------------------------------------------------------
// 4. 翠華自行車景觀天橋：俐落斜塔＋圓盤平台＋彎弧引道
// ---------------------------------------------------------------------------
BRIDGE_BUILDERS.cuihuaTiltMast = (g, b, islands, THREE, helpers) => {
  const F = frame(b, islands), h = H(THREE, helpers);
  const span = F.s1 - F.s0;
  const prof = t => 1.45 + Math.sin(t * Math.PI) * 0.95 + Math.sin(t * Math.PI * 2) * 0.22; // 彎弧引道
  deckRun(g, F, h, prof, 1.2, "#F7F7F4", "#3EA678", 30);
  for (const w of [-0.58, 0.58]) {
    const pts = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(F.P(S(F, t), w, prof(t) + 0.4)); }
    h.tube(g, pts, 0.035, "#FFFFFF", 6);
    for (let i = 1; i < 10; i++) { const t = i / 10; h.beam(g, F.P(S(F, t), w, prof(t) + 0.08), F.P(S(F, t), w, prof(t) + 0.4), 0.02, "#E6ECEF", 5); }
  }
  // Y supports under deck
  for (const t of [0.3, 0.7]) {
    const p = F.P(S(F, t), 0, 0);
    h.cyl(g, 0.12, 0.16, prof(t) * 0.55, "#F1F1EE", p.x, prof(t) * 0.27, p.z, { seg: 8 });
    for (const w of [-0.45, 0.45]) h.beam(g, F.P(S(F, t), 0, prof(t) * 0.5), F.P(S(F, t), w, prof(t) - 0.08), 0.07, "#F1F1EE");
  }
  // disc platform beside the deck + long slender mast leaning steeply
  const tD = 0.5, sD = S(F, tD), yD = prof(tD) + 1.05, wD = 1.35;
  const c = F.P(sD, wD, yD);
  const disc = h.cyl(g, 1.05, 1.1, 0.16, "#FFFFFF", c.x, yD, c.z, { seg: 24 });
  disc.scale.set(1, 1, 0.8);
  h.cyl(g, 0.1, 0.12, yD, "#EDEDEA", c.x, yD / 2, c.z, { seg: 8 });
  const tip = F.P(sD - span * 0.2, wD + 0.35, yD + 5.2);
  h.beam(g, F.P(sD, wD, yD), tip, 0.07, "#FFFFFF", 8);
  for (const t of [0.2, 0.36, 0.66, 0.82]) {
    h.beam(g, { x: tip.x * 0.25 + c.x * 0.75, y: yD + 3.9, z: tip.z * 0.25 + c.z * 0.75 }, F.P(S(F, t), 0.5, prof(t) + 0.1), 0.018, "#D6E3EA", 5);
  }
};

// ---------------------------------------------------------------------------
// 5. 下淡水溪鐵橋：紅磚橋墩＋連續圓弧花樑鋼桁架
// ---------------------------------------------------------------------------
BRIDGE_BUILDERS.xiadanShuangxiTruss = (g, b, islands, THREE, helpers) => {
  const F = frame(b, islands), h = H(THREE, helpers);
  const prof = () => 1.62;
  deckRun(g, F, h, prof, 1.3, "#5E7A70", null, 24);
  const spans = 3;
  const steel = "#DDE6E2";
  for (let k = 0; k <= spans; k++) {
    const t = k / spans;
    const p = F.P(S(F, t), 0, 0);
    // red-brick pier
    h.box(g, 0.62, 1.62, 1.35, "#A4503A", p.x, 0.81, p.z).rotation.y = -F.ang;
    h.box(g, 0.74, 0.16, 1.48, "#8C4030", p.x, 1.58, p.z).rotation.y = -F.ang;
  }
  for (let k = 0; k < spans; k++) {
    const ta = k / spans, tb = (k + 1) / spans;
    for (const w of [-0.62, 0.62]) {
      const top = [], bot = [];
      const M = 12;
      for (let i = 0; i <= M; i++) {
        const t = ta + (i / M) * (tb - ta);
        const arch = Math.sin((i / M) * Math.PI);
        top.push(F.P(S(F, t), w, 1.72 + arch * 1.25));
        bot.push(F.P(S(F, t), w, 1.72));
      }
      h.tube(g, top, 0.065, steel, 6);
      h.tube(g, bot, 0.055, steel, 6);
      // Warren triangular web (花樑)
      for (let i = 0; i < M; i++) {
        h.beam(g, i % 2 === 0 ? bot[i] : top[i], i % 2 === 0 ? top[i + 1] : bot[i + 1], 0.028, steel, 5);
      }
    }
    // top cross bracing
    for (let i = 2; i < 11; i += 2) {
      const t = ta + (i / 12) * (tb - ta);
      const y = 1.72 + Math.sin((i / 12) * Math.PI) * 1.25;
      h.beam(g, F.P(S(F, t), -0.62, y), F.P(S(F, t), 0.62, y), 0.025, steel, 5);
    }
  }
};

// ---------------------------------------------------------------------------
// 6. 輕軌愛河橋：現代弧拱光影橋（連續雙弧拱＋燈光線條），上方配 Q 版輕軌
// ---------------------------------------------------------------------------
BRIDGE_BUILDERS.lrtLoveRiverArch = (g, b, islands, THREE, helpers) => {
  const F = frame(b, islands), h = H(THREE, helpers);
  const prof = () => 1.72;
  deckRun(g, F, h, prof, 1.5, "#F1F3F4", "#9FB7C4", 26);
  const spans = 2;
  for (let k = 0; k <= spans; k++) {
    const p = F.P(S(F, k / spans), 0, 0);
    h.box(g, 0.5, 1.72, 1.5, "#E3E6E8", p.x, 0.86, p.z).rotation.y = -F.ang;
  }
  for (let k = 0; k < spans; k++) {
    const ta = k / spans, tb = (k + 1) / spans;
    for (const w of [-1.0, 1.0]) {
      for (const [lift, r, col] of [[0.0, 0.14, "#FFFFFF"], [0.26, 0.045, "#8FD8F0"]]) {
        const pts = [];
        for (let i = 0; i <= 14; i++) {
          const u = i / 14;
          const t = ta + 0.04 + u * (tb - ta - 0.08);
          pts.push(F.P(S(F, t), w, 0.15 + lift + Math.sin(u * Math.PI) * 1.45));
        }
        h.tube(g, pts, r, col, 8);
      }
    }
    // light ribs between arches
    for (let i = 1; i < 6; i++) {
      const u = i / 6;
      const t = ta + 0.04 + u * (tb - ta - 0.08);
      const y = 0.15 + Math.sin(u * Math.PI) * 1.45;
      h.beam(g, F.P(S(F, t), -0.8, y + 0.1), F.P(S(F, t), 0.8, y + 0.1), 0.025, "#BFE9F6", 5);
    }
  }
  // parapet light band
  for (const w of [-0.76, 0.76]) h.abox(g, F.s1 - F.s0, 0.3, 0.06, "#DDECF2", F.P((F.s0 + F.s1) / 2, w, 1.95), F.ang);
  // Q-version Kaohsiung light rail on top (綠白輕軌)
  const lr = new THREE.Group();
  g.add(lr);
  for (let c = 0; c < 3; c++) {
    const off = c * 0.92 - 0.92;
    h.box(lr, 0.86, 0.36, 0.5, "#FFFFFF", off, 0.27, 0);
    h.box(lr, 0.88, 0.1, 0.52, "#2EA87C", off, 0.1, 0);
    h.box(lr, 0.66, 0.14, 0.53, "#244766", off, 0.32, 0);
  }
  const mid = F.P(S(F, 0.5), 0, 1.82);
  lr.position.set(mid.x, mid.y, mid.z);
  lr.rotation.y = -F.ang;
  lr.userData.lrt = true;
  g.userData.lrt = lr;
};

const LABEL_Y = { dagangShell: 7.2, qianzhenUfo: 5.0, gaopingInvertedY: 7.3, cuihuaTiltMast: 8.2, xiadanShuangxiTruss: 4.0, lrtLoveRiverArch: 3.4 };

export function buildBridge(styleKey, bridgeDef, islands, THREE, helpers) {
  const g = new THREE.Group();
  const fn = BRIDGE_BUILDERS[styleKey] || BRIDGE_BUILDERS.dagangShell;
  fn(g, bridgeDef, islands, THREE, helpers);
  const F = frame(bridgeDef, islands);
  const lab = helpers.labelSprite(bridgeDef.zh, bridgeDef.en, 0.8, "#FFFFFF", "#17304A");
  lab.position.set(F.P(S(F, 0.5), 0, 0).x, LABEL_Y[styleKey] ?? 3.2, F.P(S(F, 0.5), 0, 0).z);
  g.add(lab);
  g.traverse(o => { if (o.isMesh || o.isSprite) o.userData = { ...o.userData, type: "bridge", bridge: bridgeDef }; });
  return g;
}

if (typeof window !== "undefined") {
  window.__KH_BRIDGE_BUILDERS = BRIDGE_BUILDERS;
}
