// 現代建築島（modern-01 ~ modern-20）20 棟精細 3D 上色模型
export function buildModernSite(g, site, THREE, kit, PAL) {
  const { add, box, cyl, cone, sph, tor, prism, plinth, jpRoof, arcadeRow, windowRow, tree, steps } = kit;

  switch (site.id) {
    case "modern-01": { // 高雄武德殿（唐破風玄關＋入母屋黑瓦紅磚武道館）
      plinth(g, 1.52, 1.12, PAL.coralStone);
      steps(g, 0.44, 3, 0.1, 0.36, 0.04, 0.055, PAL.washedStone);
      // Red brick & timber martial arts hall
      box(g, 1.24, 0.56, 0.68, PAL.brick, 0, 0.38, -0.04);
      windowRow(g, 4, 0.96, 0.14, 0.28, 0.42, 0.31, PAL.amberGlow, PAL.woodDark);
      // Grand Irimoya Japanese tiled roof
      jpRoof(g, 1.34, 0.78, 0.34, PAL.slateTile, 0.66, -0.04);
      // Iconic curved Karahafu (唐破風) entrance porch!
      box(g, 0.42, 0.42, 0.22, PAL.woodDark, 0, 0.31, 0.36);
      tor(g, 0.22, 0.055, PAL.slateTile, 0, 0.54, 0.42, { arc: Math.PI });
      box(g, 0.18, 0.08, 0.05, PAL.gold, 0, 0.58, 0.46);
      return true;
    }
    case "modern-02": { // 原愛國婦人會館（紅磚拱門洋樓＋對稱雙翼＋黑瓦斜頂）
      plinth(g, 1.5, 1.08, PAL.sand);
      box(g, 1.3, 0.78, 0.64, PAL.brick, 0, 0.49, -0.02);
      arcadeRow(g, 3, 0.72, 0.36, 0.1, 0.31, PAL.brickLight, PAL.cream);
      windowRow(g, 5, 1.06, 0.12, 0.2, 0.68, 0.31, PAL.glassDark, PAL.ivory);
      box(g, 1.34, 0.06, 0.68, PAL.ivory, 0, 0.89, -0.02);
      jpRoof(g, 1.32, 0.68, 0.26, PAL.slateTile, 0.92, -0.02);
      return true;
    }
    case "modern-03": { // 舊打狗驛（舊高雄港車站：日式木造車站＋雨棚月台＋鐵軌）
      plinth(g, 1.54, 1.1, PAL.sand);
      // Long cream-and-wood station building
      box(g, 1.32, 0.48, 0.5, PAL.cream, 0, 0.34, -0.1);
      box(g, 1.34, 0.16, 0.52, PAL.wood, 0, 0.18, -0.1);
      jpRoof(g, 1.38, 0.58, 0.26, PAL.slateTile, 0.58, -0.1);
      // Projecting entrance canopy
      box(g, 0.44, 0.06, 0.28, PAL.slateLight, 0, 0.44, 0.26, { rx: 0.16 });
      cyl(g, 0.025, 0.025, 0.34, PAL.woodDark, -0.18, 0.27, 0.34, { seg: 6 });
      cyl(g, 0.025, 0.025, 0.34, PAL.woodDark, 0.18, 0.27, 0.34, { seg: 6 });
      // Rail track in front
      box(g, 1.44, 0.03, 0.14, PAL.stoneDark, 0, 0.11, 0.44);
      return true;
    }
    case "modern-04": { // 高雄舊車站（帝冠式和洋折衷站體：米黃大樓＋四角攢尖琉璃瓦大屋頂）
      plinth(g, 1.54, 1.12, PAL.coralStone);
      // Symmetrical pale ochre-cream concrete base
      box(g, 1.38, 0.58, 0.72, "#E3D6B8", 0, 0.39, -0.02);
      // Front drop-off porte-cochere (車寄)
      box(g, 0.68, 0.36, 0.28, "#EDE2C8", 0, 0.28, 0.42);
      box(g, 0.46, 0.26, 0.3, PAL.charcoal, 0, 0.23, 0.42);
      // Iconic Imperial Crown (帝冠式) steep green-slate pyramidal roof
      cone(g, 0.76, 0.62, PAL.jadeTile, 0, 0.99, -0.02, { seg: 4, ry: Math.PI / 4 });
      box(g, 0.38, 0.12, 0.38, PAL.gold, 0, 1.24, -0.02);
      sph(g, 0.06, PAL.goldBright, 0, 1.36, -0.02);
      return true;
    }
    case "modern-05": { // 逍遙園（大谷光瑞別邸：和洋折衷綠白市松格牆＋斜瓦頂）
      plinth(g, 1.5, 1.08, "#82A874");
      // Iconic green-and-white checkered facade (市松模様) + wood beams
      box(g, 1.28, 0.64, 0.64, PAL.ivory, 0, 0.42, -0.02);
      for (let i = -3; i <= 3; i++) {
        box(g, 0.14, 0.18, 0.04, i % 2 === 0 ? PAL.jadeTile : PAL.ivory, i * 0.17, 0.54, 0.31);
        box(g, 0.14, 0.18, 0.04, i % 2 !== 0 ? PAL.jadeTile : PAL.ivory, i * 0.17, 0.34, 0.31);
      }
      jpRoof(g, 1.36, 0.72, 0.28, PAL.slateTile, 0.74, -0.02);
      tree(g, -0.58, 0.36, 0.1, 0.9, PAL.greenBright);
      tree(g, 0.58, 0.36, 0.1, 0.85, PAL.green);
      return true;
    }
    case "modern-06": { // 玫瑰聖母聖殿主教座堂（哥德復興尖塔＋尖拱玫瑰窗＋奶油白立面）
      plinth(g, 1.44, 1.12, PAL.coralStone);
      // Nave body
      box(g, 1.06, 0.78, 0.8, PAL.cream, 0, 0.49, -0.06);
      prism(g, 1.08, 0.34, 0.82, PAL.terracotta, 0, 0.88, -0.06, { ry: Math.PI / 2 });
      // Central tall Gothic bell spire + flanking pinnacles
      box(g, 0.4, 1.22, 0.32, PAL.ivory, 0, 0.71, 0.28);
      cone(g, 0.22, 0.62, PAL.slateLight, 0, 1.62, 0.28, { seg: 8 });
      // Cross on top
      box(g, 0.03, 0.2, 0.03, PAL.gold, 0, 2.0, 0.28);
      box(g, 0.12, 0.03, 0.03, PAL.gold, 0, 2.04, 0.28);
      for (const sx of [-0.4, 0.4]) {
        box(g, 0.18, 0.96, 0.26, PAL.ivory, sx, 0.58, 0.26);
        cone(g, 0.12, 0.34, PAL.slateLight, sx, 1.22, 0.26, { seg: 6 });
      }
      // Circular rose window & pointed arch portal
      cyl(g, 0.11, 0.11, 0.05, PAL.gold, 0, 0.84, 0.44, { rx: Math.PI / 2, seg: 12 });
      box(g, 0.18, 0.32, 0.05, PAL.woodDark, 0, 0.26, 0.44);
      return true;
    }
    case "modern-07": { // 高雄中學紅樓（雙層長排紅磚拱廊校舍＋白線腳＋斜瓦頂）
      plinth(g, 1.54, 1.06, PAL.sand);
      box(g, 1.42, 0.84, 0.6, PAL.brick, 0, 0.52, -0.02);
      arcadeRow(g, 5, 1.38, 0.36, 0.1, 0.29, PAL.brickLight, PAL.charcoal);
      arcadeRow(g, 5, 1.38, 0.36, 0.5, 0.29, PAL.brickLight, PAL.cream);
      box(g, 1.46, 0.06, 0.64, PAL.ivory, 0, 0.94, -0.02);
      jpRoof(g, 1.44, 0.64, 0.28, PAL.terracotta, 0.97, -0.02);
      return true;
    }
    case "modern-08": { // 高雄港港史館（紅磚拱廊海關建築＋入口圓拱門廊）
      plinth(g, 1.48, 1.06, PAL.coralStone);
      box(g, 1.28, 0.78, 0.64, PAL.brick, 0, 0.49, -0.02);
      arcadeRow(g, 4, 1.24, 0.36, 0.1, 0.31, PAL.brickLight, PAL.cream);
      windowRow(g, 4, 0.98, 0.14, 0.22, 0.68, 0.31, PAL.glassDark, PAL.ivory);
      // Central gabled entrance pediment
      box(g, 0.42, 0.86, 0.16, PAL.brickLight, 0, 0.53, 0.32);
      prism(g, 0.46, 0.22, 0.2, PAL.ivory, 0, 0.96, 0.32, { ry: Math.PI / 2 });
      jpRoof(g, 1.3, 0.68, 0.26, PAL.slateTile, 0.88, -0.02);
      return true;
    }
    case "modern-09": { // 棧貳庫 KW2（港邊連棟山形鋼構玻璃倉庫＋白色旋轉木馬意象）
      plinth(g, 1.54, 1.08, PAL.washedStone);
      // Twin gable waterfront warehouses with brick walls & big glass doors
      for (const sx of [-0.36, 0.36]) {
        box(g, 0.68, 0.48, 0.72, PAL.brick, sx, 0.34, -0.04);
        box(g, 0.5, 0.34, 0.05, PAL.glassLight, sx, 0.28, 0.33);
        prism(g, 0.72, 0.26, 0.76, PAL.steelDark, sx, 0.58, -0.04, { ry: Math.PI / 2 });
      }
      // Iconic white harbor carousel (旋轉木馬) outside KW2!
      cyl(g, 0.18, 0.2, 0.22, PAL.ivory, 0, 0.21, 0.42, { seg: 12 });
      cone(g, 0.22, 0.16, PAL.goldBright, 0, 0.4, 0.42, { seg: 12 });
      return true;
    }
    case "modern-10": { // 打狗水道淨水池（草坡覆土圓筒形石砌蓄水池＋拱形入口）
      plinth(g, 1.48, 1.1, "#72A368");
      // Grass-covered cylindrical reservoir mound
      cyl(g, 0.6, 0.64, 0.42, PAL.green, 0, 0.31, -0.06, { seg: 20 });
      cyl(g, 0.56, 0.6, 0.08, PAL.greenBright, 0, 0.55, -0.06, { seg: 20 });
      // Stone neoclassical water-gate portal protruding at front
      box(g, 0.44, 0.46, 0.22, PAL.washedStone, 0, 0.33, 0.44);
      box(g, 0.22, 0.28, 0.26, PAL.charcoal, 0, 0.24, 0.44);
      tor(g, 0.11, 0.03, PAL.coralStone, 0, 0.37, 0.55, { arc: Math.PI });
      // Air vents on top of reservoir
      for (const sx of [-0.24, 0, 0.24]) {
        cyl(g, 0.04, 0.04, 0.16, PAL.steel, sx, 0.64, -0.06, { seg: 8 });
      }
      return true;
    }
    case "modern-11": { // 中都唐榮磚窯廠（雙座超高紅磚煙囪＋八卦窯圓弧磚頂）
      plinth(g, 1.54, 1.12, PAL.coralStone);
      // Iconic Hoffmann kiln (八卦窯) long rounded brick body
      box(g, 1.04, 0.42, 0.56, PAL.brick, -0.14, 0.31, 0.08);
      jpRoof(g, 1.1, 0.62, 0.24, PAL.woodDark, 0.52, 0.08, -0.14);
      arcadeRow(g, 4, 0.96, 0.26, 0.1, 0.37, PAL.brickDark, PAL.charcoal);
      // Iconic TWIN tall red-brick chimneys!
      cyl(g, 0.08, 0.14, 1.72, PAL.brick, 0.46, 0.96, -0.18, { seg: 12 });
      cyl(g, 0.075, 0.13, 1.56, PAL.brickLight, 0.16, 0.88, -0.34, { seg: 12 });
      return true;
    }
    case "modern-12": { // 原淺野水泥台灣工場（三座高聳紅磚石灰窯＋紅磚倉庫）
      plinth(g, 1.52, 1.1, PAL.washedStone);
      // Signature 3 conical/cylindrical red-brick lime kilns!
      for (let i = -1; i <= 1; i++) {
        cyl(g, 0.16, 0.22, 0.92, PAL.brick, i * 0.42, 0.56, -0.12, { seg: 12 });
        cyl(g, 0.18, 0.18, 0.08, PAL.charcoal, i * 0.42, 1.04, -0.12, { seg: 12 });
        box(g, 0.14, 0.2, 0.08, PAL.charcoal, i * 0.42, 0.2, 0.08);
      }
      // Red brick warehouse front wing
      box(g, 1.18, 0.32, 0.28, PAL.brickLight, 0, 0.26, 0.32);
      return true;
    }
    case "modern-13": { // 原日本海軍鳳山無線電信所（大碉堡厚重灰石圓頂＋十字電塔）
      plinth(g, 1.52, 1.1, "#7B9E6D");
      // Massive reinforced-concrete bunker (大碉堡)
      box(g, 1.24, 0.56, 0.78, PAL.washedStone, 0, 0.38, 0);
      cyl(g, 0.38, 0.38, 1.24, PAL.stoneDark, 0, 0.64, 0, { rz: Math.PI / 2, seg: 14 });
      box(g, 0.28, 0.34, 0.08, PAL.charcoal, 0, 0.27, 0.4);
      // Historic tall radio mast tower beside bunker
      cyl(g, 0.025, 0.07, 1.38, PAL.steelDark, 0.52, 0.79, -0.22, { seg: 6 });
      box(g, 0.3, 0.03, 0.03, PAL.steel, 0.52, 1.26, -0.22);
      return true;
    }
    case "modern-14": { // 左營海軍中山堂（寬闊現代玻璃帷幕立面＋水平挑簷＋電影堂階梯）
      plinth(g, 1.52, 1.08, PAL.washedStone);
      steps(g, 1.1, 3, 0.1, 0.32, 0.04, 0.055, PAL.steelLight);
      box(g, 1.36, 0.84, 0.68, PAL.cream, 0, 0.52, -0.06);
      // Wide modernist glass lobby facade
      box(g, 1.12, 0.54, 0.06, PAL.glass, 0, 0.48, 0.29);
      for (let i = -3; i <= 3; i++) {
        box(g, 0.03, 0.54, 0.08, PAL.steelLight, i * 0.18, 0.48, 0.3);
      }
      // Deep horizontal cantilevered modernist marquee
      box(g, 1.42, 0.1, 0.38, PAL.navy, 0, 0.86, 0.34);
      return true;
    }
    case "modern-15": { // 臺灣銀行高雄分行（古典對稱巨柱列＋花崗石洗石子立面）
      plinth(g, 1.52, 1.08, PAL.washedStone);
      steps(g, 1.0, 3, 0.1, 0.34, 0.04, 0.055, PAL.coralStone);
      box(g, 1.36, 0.94, 0.68, "#DDD6C7", 0, 0.57, -0.04);
      // Monumental classical colonnade (6 fluted columns)
      for (let i = 0; i < 6; i++) {
        const sx = -0.55 + i * 0.22;
        cyl(g, 0.048, 0.054, 0.78, PAL.ivory, sx, 0.52, 0.32, { seg: 10 });
      }
      // Classical entablature & stepped parapet
      box(g, 1.42, 0.14, 0.76, PAL.coralStone, 0, 1.02, -0.02);
      box(g, 0.82, 0.12, 0.14, PAL.washedStone, 0, 1.14, 0.3);
      return true;
    }
    case "modern-16": { // 竹仔門電廠（巴洛克山牆＋連續高大拱窗＋水力輸水管）
      plinth(g, 1.52, 1.08, PAL.coralStone);
      box(g, 1.3, 0.86, 0.66, "#D8CEBA", 0, 0.53, -0.02);
      // Tall baroque arched power-plant windows
      for (const sx of [-0.42, -0.14, 0.14, 0.42]) {
        box(g, 0.16, 0.44, 0.05, PAL.glassDark, sx, 0.48, 0.32);
        tor(g, 0.08, 0.028, PAL.ivory, sx, 0.7, 0.33, { arc: Math.PI });
      }
      // Ornate curved baroque gable + steep roof
      prism(g, 1.34, 0.3, 0.7, PAL.terracotta, 0, 0.96, -0.02);
      cyl(g, 0.22, 0.22, 0.08, PAL.cream, 0, 1.08, 0.32, { rx: Math.PI / 2, seg: 12 });
      // Hydroelectric penstock pipe on side
      cyl(g, 0.08, 0.08, 0.7, PAL.teal, 0.64, 0.38, -0.1, { rz: 0.45, seg: 10 });
      return true;
    }
    case "modern-17": { // 旗山車站（糖鐵藍白維多利亞木造車站＋經典八角尖塔！）
      plinth(g, 1.5, 1.06, PAL.sand);
      // Iconic pale powder-blue & white Victorian timber station body!
      box(g, 1.18, 0.48, 0.54, "#8ABCE0", 0.12, 0.34, 0);
      jpRoof(g, 1.22, 0.6, 0.28, PAL.slateTile, 0.58, 0, 0.12);
      // Signature OCTAGONAL pointy tower on the left corner!
      cyl(g, 0.24, 0.25, 0.74, "#A7D1EC", -0.44, 0.47, 0.12, { seg: 8 });
      cone(g, 0.3, 0.56, PAL.slateTile, -0.44, 1.12, 0.12, { seg: 8 });
      sph(g, 0.045, PAL.ivory, -0.44, 1.42, 0.12);
      // White half-timber trim
      box(g, 0.96, 0.05, 0.58, PAL.ivory, 0.12, 0.56, 0);
      return true;
    }
    case "modern-18": { // 旗山農會（轉角圓弧柱廊＋米黃洗石子巴洛克街角建築）
      plinth(g, 1.48, 1.08, PAL.washedStone);
      // Rounded corner bay + 2 angled wings
      cyl(g, 0.34, 0.34, 0.88, "#E6D8B8", 0, 0.54, 0.12, { seg: 14 });
      cyl(g, 0.37, 0.37, 0.1, PAL.coralStone, 0, 1.0, 0.12, { seg: 14 });
      box(g, 0.56, 0.82, 0.36, "#DDD0B2", -0.42, 0.51, -0.1, { ry: 0.4 });
      box(g, 0.56, 0.82, 0.36, "#DDD0B2", 0.42, 0.51, -0.1, { ry: -0.4 });
      // Classical pilasters around corner
      for (let i = -2; i <= 2; i++) {
        const a = i * 0.45;
        cyl(g, 0.032, 0.036, 0.78, PAL.ivory, Math.sin(a) * 0.35, 0.5, 0.12 + Math.cos(a) * 0.35, { seg: 8 });
      }
      return true;
    }
    case "modern-19": { // 岡山水塔（高聳八角柱架空大圓柱蓄水塔＋圓頂）
      plinth(g, 1.32, 1.08, "#82A874");
      // 8 elevated concrete stilts supporting the high water tank
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        cyl(g, 0.042, 0.052, 0.96, PAL.washedStone, Math.cos(a) * 0.32, 0.58, Math.sin(a) * 0.32, { seg: 8 });
      }
      // Ring bracing beams
      tor(g, 0.32, 0.035, PAL.washedStone, 0, 0.54, 0, { rx: Math.PI / 2 });
      tor(g, 0.32, 0.035, PAL.washedStone, 0, 0.98, 0, { rx: Math.PI / 2 });
      // Cylindrical elevated water tank + conical roof + cupola
      cyl(g, 0.42, 0.42, 0.56, PAL.cream, 0, 1.34, 0, { seg: 16 });
      cone(g, 0.46, 0.28, PAL.terracotta, 0, 1.76, 0, { seg: 16 });
      cyl(g, 0.1, 0.1, 0.16, PAL.ivory, 0, 1.94, 0, { seg: 10 });
      return true;
    }
    case "modern-20": { // 三信家商波浪教室（陳仁和經典連續波浪曲線薄殼屋頂！）
      plinth(g, 1.54, 1.08, PAL.sand);
      // Lower classroom box with louvered windows
      box(g, 1.38, 0.56, 0.68, PAL.ivory, 0, 0.38, 0);
      windowRow(g, 6, 1.16, 0.12, 0.26, 0.42, 0.35, PAL.glassDark, PAL.steel);
      // Signature continuous WAVE thin-shell concrete roof (4 rhythmic waves!)
      for (let i = 0; i < 4; i++) {
        const sx = -0.52 + i * 0.345;
        cyl(g, 0.19, 0.19, 0.74, PAL.steelLight, sx, 0.68, 0, { rx: Math.PI / 2, seg: 14 });
        // Contrast blue-teal underside accent
        cyl(g, 0.15, 0.15, 0.76, PAL.teal, sx, 0.65, 0, { rx: Math.PI / 2, seg: 12 });
      }
      return true;
    }
  }
  return false;
}
