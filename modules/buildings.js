// 高雄建築島 103 棟精細 3D 上色建築模組（五島全數客製化造型與實景材質配色，嚴格零粉紅）
import { buildHistorySite } from "./bld_history.js";
import { buildDiningSite } from "./bld_dining.js";
import { buildModernSite } from "./bld_modern.js";
import { buildContemporarySite } from "./bld_contemporary.js";
import { buildFestivalSite } from "./bld_festival.js";

export const CUSTOM_OUTLINES = {};
export function registerBuildingOutline(siteId, builder) {
  CUSTOM_OUTLINES[siteId] = builder;
}
if (typeof window !== "undefined") {
  window.__KH_BUILDING_OUTLINES = CUSTOM_OUTLINES;
  window.registerBuildingOutline = registerBuildingOutline;
}

// 高雄實景建築材質色盤（朗克洛色彩地理學，嚴格零粉紅）
export const PAL = {
  brick: "#B64F31",
  brickDark: "#8F3B23",
  brickLight: "#CC6642",
  terracotta: "#C45430",
  vermilion: "#B8351E",
  vermilionDark: "#8F2715",
  gold: "#E4A62E",
  goldBright: "#F3C754",
  ochre: "#D18E28",
  cream: "#F8F3E6",
  ivory: "#FCF9F2",
  sand: "#E7D8BA",
  coralStone: "#DDD0B6",
  washedStone: "#C7C2B6",
  stoneDark: "#8C887E",
  slateTile: "#3B4C54",
  slateLight: "#516570",
  jadeTile: "#2A8463",
  jadeLight: "#3EA37D",
  wood: "#7B4F2B",
  woodDark: "#53341B",
  woodLight: "#A67546",
  glass: "#3995B0",
  glassLight: "#76C7DD",
  glassDark: "#1F5D78",
  steel: "#DCE6EE",
  steelLight: "#F1F6FA",
  steelDark: "#96AAB9",
  navy: "#1D3D5C",
  azure: "#236FB2",
  teal: "#168FA3",
  green: "#328E60",
  greenBright: "#4CB076",
  tangerine: "#DF6F20",
  amberGlow: "#FFE28A",
  charcoal: "#2F3840",
  indigo: "#3F4982",
};

// 共用精細建築組件工具（曲線飛簷、連續拱廊、窗列、騎樓雨遮、招牌、石階、樹木）
export function makeKit(THREE, h) {
  const { add, box, cyl, cone, sph, tor, prism } = h;

  const plinth = (g, w = 1.32, d = 1.08, c = PAL.coralStone, ht = 0.1) =>
    box(g, w, ht, d, c, 0, ht / 2, 0);

  // 閩南／傳統燕尾曲線屋頂（以 ExtrudeGeometry 做出微翹屋脊與飛簷）
  function curvedRoof(g, w, d, roofH, color, y, ridgeColor = PAL.gold, zOff = 0, xOff = 0) {
    const grp = new THREE.Group();
    grp.position.set(xOff, y, zOff);
    // Main curved eaves silhouette along X
    const shape = new THREE.Shape();
    const hw = w / 2;
    shape.moveTo(-hw - 0.1, 0.04);
    shape.quadraticCurveTo(-hw * 0.5, -0.02, 0, roofH * 0.92);
    shape.quadraticCurveTo(hw * 0.5, -0.02, hw + 0.1, 0.04);
    shape.lineTo(hw, -0.03);
    shape.lineTo(-hw, -0.03);
    shape.closePath();
    // Sloped hip roof body
    prism(grp, w + 0.08, roofH, d + 0.12, color, 0, 0, 0);
    // Upward swallowtail ridge beam (燕尾脊)
    const ridgePts = [
      new THREE.Vector3(-hw - 0.14, roofH + 0.11, 0),
      new THREE.Vector3(-hw * 0.55, roofH + 0.02, 0),
      new THREE.Vector3(0, roofH + 0.01, 0),
      new THREE.Vector3(hw * 0.55, roofH + 0.02, 0),
      new THREE.Vector3(hw + 0.14, roofH + 0.11, 0),
    ];
    const ridgeCurve = new THREE.CatmullRomCurve3(ridgePts);
    const ridgeGeo = new THREE.TubeGeometry(ridgeCurve, 16, 0.036, 6, false);
    add(grp, ridgeGeo, ridgeColor, 0, 0, 0);
    // Corner upturned eaves tips
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        box(grp, 0.08, 0.04, 0.08, ridgeColor, sx * (hw + 0.05), 0.03, sz * (d / 2 + 0.05), { rz: sx * 0.35 });
      }
    }
    g.add(grp);
    return grp;
  }

  // 日式入母屋／切妻斜屋頂
  function jpRoof(g, w, d, roofH, color, y, zOff = 0, xOff = 0) {
    const grp = new THREE.Group();
    grp.position.set(xOff, y, zOff);
    prism(grp, w + 0.14, roofH, d + 0.16, color, 0, 0, 0);
    // Ridge beam (棟瓦)
    box(grp, w + 0.18, 0.055, 0.075, PAL.slateLight, 0, roofH + 0.02, 0);
    // Gable end ornaments (鬼瓦)
    box(grp, 0.05, 0.09, 0.09, PAL.ivory, -w / 2 - 0.08, roofH + 0.04, 0);
    box(grp, 0.05, 0.09, 0.09, PAL.ivory, w / 2 + 0.08, roofH + 0.04, 0);
    g.add(grp);
    return grp;
  }

  // 連續半圓拱廊（紅磚洋樓、領事館、雄中紅樓、街屋）
  function arcadeRow(g, count, totalW, archH, y, z, color, recessColor = PAL.charcoal) {
    const step = totalW / count;
    const pillarW = step * 0.24;
    for (let i = 0; i <= count; i++) {
      const x = -totalW / 2 + i * step;
      box(g, pillarW, archH, 0.09, color, x, y + archH / 2, z);
    }
    for (let i = 0; i < count; i++) {
      const cx = -totalW / 2 + (i + 0.5) * step;
      box(g, step - pillarW, archH * 0.78, 0.04, recessColor, cx, y + archH * 0.39, z - 0.03);
      tor(g, (step - pillarW) * 0.48, 0.032, color, cx, y + archH * 0.68, z + 0.01, { arc: Math.PI });
    }
    box(g, totalW + 0.08, 0.06, 0.12, color, 0, y + archH + 0.02, z);
  }

  // 建築立面窗列
  function windowRow(g, count, spanW, winW, winH, y, z, color = PAL.glassDark, frameColor = null) {
    const step = count > 1 ? spanW / (count - 1) : 0;
    for (let i = 0; i < count; i++) {
      const x = count > 1 ? -spanW / 2 + i * step : 0;
      if (frameColor) box(g, winW + 0.03, winH + 0.03, 0.03, frameColor, x, y, z - 0.005);
      box(g, winW, winH, 0.035, color, x, y, z);
    }
  }

  // 騎樓柱列與遮雨棚（美食島老店、街屋）
  function shopFront(g, w, h1, d, wallC, signC, awningC, awningStripeC = PAL.ivory) {
    // Ground floor recessed storefront with warm glow
    box(g, w * 0.88, h1 * 0.85, d * 0.76, PAL.amberGlow, 0, 0.1 + h1 * 0.42, -0.05);
    // Arcade columns
    for (const sx of [-w / 2 + 0.06, -w * 0.16, w * 0.16, w / 2 - 0.06]) {
      box(g, 0.075, h1, 0.08, wallC, sx, 0.1 + h1 / 2, d / 2 - 0.04);
    }
    // Slanted awning with stripes
    const awY = 0.1 + h1 * 0.76;
    const awZ = d / 2 + 0.11;
    const stripes = 5;
    const sw = (w * 0.96) / stripes;
    for (let i = 0; i < stripes; i++) {
      const sx = -w * 0.48 + (i + 0.5) * sw;
      box(g, sw + 0.005, 0.04, 0.24, i % 2 === 0 ? awningC : awningStripeC, sx, awY, awZ, { rx: 0.36 });
    }
    // Prominent signboard
    box(g, w * 0.86, 0.16, 0.06, signC, 0, 0.1 + h1 + 0.06, d / 2 + 0.03);
    box(g, w * 0.62, 0.05, 0.068, PAL.ivory, 0, 0.1 + h1 + 0.06, d / 2 + 0.035);
  }

  // 小樹／植栽點綴
  function tree(g, x, z, y = 0.1, scale = 1, leafC = PAL.green) {
    cyl(g, 0.028 * scale, 0.04 * scale, 0.18 * scale, PAL.wood, x, y + 0.09 * scale, z, { seg: 6 });
    sph(g, 0.12 * scale, leafC, x, y + 0.22 * scale, z);
  }

  // 階梯
  function steps(g, w, count, yStart, zStart, stepH = 0.045, stepD = 0.07, color = PAL.coralStone) {
    for (let i = 0; i < count; i++) {
      box(g, w, stepH, stepD * (count - i), color, 0, yStart + stepH * (i + 0.5), zStart + stepD * (count - i) / 2);
    }
  }

  return {
    add, box, cyl, cone, sph, tor, prism,
    plinth, curvedRoof, jpRoof, arcadeRow, windowRow, shopFront, tree, steps,
  };
}

export function buildBuilding(site, THREE, h) {
  const g = new THREE.Group();
  const custom = CUSTOM_OUTLINES[site.id];
  if (typeof custom === "function") {
    custom(g, site, THREE, h);
    return g;
  }

  const kit = makeKit(THREE, h);
  let built = false;
  switch (site.island) {
    case "history": built = buildHistorySite(g, site, THREE, kit, PAL); break;
    case "dining": built = buildDiningSite(g, site, THREE, kit, PAL); break;
    case "modern": built = buildModernSite(g, site, THREE, kit, PAL); break;
    case "contemporary": built = buildContemporarySite(g, site, THREE, kit, PAL); break;
    case "festival": built = buildFestivalSite(g, site, THREE, kit, PAL); break;
  }

  if (!built) {
    kit.plinth(g, 1.2, 1.0);
    kit.box(g, 0.9, 0.75, 0.7, PAL.cream, 0, 0.48, 0);
    kit.jpRoof(g, 0.94, 0.74, 0.25, PAL.brick, 0.85);
  }
  return g;
}
