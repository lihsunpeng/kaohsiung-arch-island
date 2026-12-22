// 港都美食島（dining-01 ~ dining-21）21 棟精細 3D 上色模型
export function buildDiningSite(g, site, THREE, kit, PAL) {
  const { add, box, cyl, cone, sph, tor, prism, plinth, shopFront, windowRow, tree } = kit;

  switch (site.id) {
    case "dining-01": { // 六合夜市（發光扇形拱門牌樓＋兩側美食攤棚）
      plinth(g, 1.54, 1.12, PAL.washedStone);
      // Iconic fan-shaped luminous Liuhe Night Market entrance arch!
      cyl(g, 0.07, 0.08, 1.05, PAL.azure, -0.58, 0.62, 0.24, { seg: 10 });
      cyl(g, 0.07, 0.08, 1.05, PAL.azure, 0.58, 0.62, 0.24, { seg: 10 });
      tor(g, 0.58, 0.075, PAL.goldBright, 0, 0.84, 0.24, { arc: Math.PI });
      box(g, 1.02, 0.24, 0.1, PAL.vermilion, 0, 1.14, 0.24);
      box(g, 0.78, 0.1, 0.12, PAL.amberGlow, 0, 1.14, 0.25);
      // Bustling glowing food stalls lining the street behind
      for (const sx of [-0.42, 0.42]) {
        for (const sz of [-0.14, -0.42]) {
          box(g, 0.38, 0.26, 0.22, PAL.amberGlow, sx, 0.23, sz);
          box(g, 0.42, 0.06, 0.26, sx < 0 ? PAL.tangerine : PAL.teal, sx, 0.38, sz);
        }
      }
      return true;
    }
    case "dining-02": { // 瑞豐夜市（圓形發光地標塔＋暖黃燈串攤棚群）
      plinth(g, 1.54, 1.12, PAL.washedStone);
      // Ruifeng signature circular pylon tower + glowing golden sign
      cyl(g, 0.14, 0.18, 1.16, PAL.navy, 0, 0.68, 0.18, { seg: 12 });
      tor(g, 0.26, 0.05, PAL.goldBright, 0, 1.12, 0.18, { rx: Math.PI / 2 });
      sph(g, 0.16, PAL.tangerine, 0, 1.32, 0.18);
      // Vibrant grid of covered market stalls
      const stallColors = [PAL.tangerine, PAL.azure, PAL.gold, PAL.green];
      let idx = 0;
      for (const sx of [-0.46, 0.46]) {
        for (const sz of [0.16, -0.26]) {
          box(g, 0.42, 0.28, 0.32, PAL.amberGlow, sx, 0.24, sz);
          prism(g, 0.46, 0.14, 0.36, stallColors[idx++ % 4], sx, 0.38, sz);
        }
      }
      return true;
    }
    case "dining-03": { // 雋 GEN（米其林一星：深灰石牆玄關＋暖金框門）
      plinth(g, 1.4, 1.04, PAL.charcoal);
      box(g, 1.24, 0.88, 0.72, "#3C4248", 0, 0.54, 0);
      // Warm stone cladding accent & backlit golden entrance portal
      box(g, 0.56, 0.68, 0.08, "#5A554C", -0.26, 0.48, 0.36);
      box(g, 0.34, 0.54, 0.08, PAL.amberGlow, 0.26, 0.37, 0.36);
      box(g, 0.4, 0.06, 0.12, PAL.gold, 0.26, 0.66, 0.38);
      // Michelin gold star emblem on facade
      sph(g, 0.06, PAL.goldBright, -0.26, 0.68, 0.42);
      return true;
    }
    case "dining-04": { // HAILI（米其林一星：現代溫潤灰白牆面＋木門招牌）
      plinth(g, 1.38, 1.02, PAL.washedStone);
      box(g, 1.2, 0.86, 0.68, "#E6E2D8", 0, 0.53, 0);
      // Minimalist wooden door & warm vertical brass sign
      box(g, 0.32, 0.54, 0.06, PAL.wood, 0.18, 0.37, 0.35);
      box(g, 0.48, 0.26, 0.05, PAL.ivory, -0.26, 0.56, 0.35);
      box(g, 0.34, 0.06, 0.06, PAL.charcoal, -0.26, 0.56, 0.36);
      box(g, 1.24, 0.07, 0.72, PAL.stoneDark, 0, 0.98, 0);
      return true;
    }
    case "dining-05": { // 承 Sho（米其林一星：日式木格柵＋暖白燈籠＋深瓦簷）
      plinth(g, 1.4, 1.04, PAL.stoneDark);
      box(g, 1.22, 0.82, 0.68, PAL.woodDark, 0, 0.51, 0);
      // Fine Japanese vertical cedar lattice (木格柵)
      for (let i = -5; i <= 5; i++) {
        box(g, 0.04, 0.66, 0.06, PAL.woodLight, i * 0.1, 0.46, 0.35);
      }
      // Warm glowing noren entrance
      box(g, 0.3, 0.42, 0.07, PAL.amberGlow, 0, 0.31, 0.36);
      box(g, 0.32, 0.16, 0.08, PAL.navy, 0, 0.44, 0.38);
      // Overhanging dark Japanese eaves
      box(g, 1.32, 0.08, 0.84, PAL.slateTile, 0, 0.94, 0.04, { rx: 0.08 });
      return true;
    }
    case "dining-06": { // 方蒔 The Front House（米其林一星：俐落灰白現代獨棟＋落地窗＋植栽）
      plinth(g, 1.42, 1.04, PAL.washedStone);
      box(g, 1.24, 0.92, 0.68, PAL.steelLight, 0, 0.56, 0);
      // Large floor-to-ceiling warm restaurant window
      box(g, 0.78, 0.54, 0.06, PAL.amberGlow, -0.14, 0.42, 0.35);
      box(g, 0.24, 0.54, 0.06, PAL.wood, 0.42, 0.42, 0.35);
      // Sleek dark architectural frame
      box(g, 1.28, 0.12, 0.74, PAL.charcoal, 0, 1.04, 0);
      tree(g, -0.56, 0.42, 0.1, 0.75, PAL.green);
      return true;
    }
    case "dining-07": { // Nibbon（米其林一星：法日溫潤米白弧門＋木飾立面）
      plinth(g, 1.4, 1.04, PAL.coralStone);
      box(g, 1.2, 0.88, 0.68, PAL.cream, 0, 0.54, 0);
      // Warm arched doorway & brass trim
      box(g, 0.36, 0.46, 0.06, PAL.woodLight, 0, 0.33, 0.35);
      tor(g, 0.18, 0.035, PAL.gold, 0, 0.54, 0.36, { arc: Math.PI });
      windowRow(g, 2, 0.78, 0.2, 0.26, 0.48, 0.35, PAL.amberGlow, PAL.wood);
      box(g, 1.26, 0.08, 0.74, PAL.wood, 0, 1.0, 0);
      return true;
    }
    case "dining-08": { // Hābu（米其林一星：沉穩霧黑質感立面＋暖金門燈）
      plinth(g, 1.4, 1.04, PAL.charcoal);
      box(g, 1.22, 0.9, 0.68, "#262D34", 0, 0.55, 0);
      box(g, 0.46, 0.62, 0.07, PAL.woodDark, 0, 0.41, 0.35);
      box(g, 0.12, 0.52, 0.08, PAL.amberGlow, -0.26, 0.42, 0.36);
      box(g, 0.12, 0.52, 0.08, PAL.amberGlow, 0.26, 0.42, 0.36);
      box(g, 0.56, 0.09, 0.08, PAL.gold, 0, 0.82, 0.36);
      return true;
    }
    case "dining-09": { // 北港蔡三代筒仔米糕（紅底白字老招牌＋傳統騎樓街屋）
      plinth(g, 1.4, 1.02, PAL.washedStone);
      box(g, 1.18, 0.94, 0.66, PAL.cream, 0, 0.57, -0.02);
      shopFront(g, 1.18, 0.42, 0.66, PAL.sand, PAL.vermilion, PAL.vermilion, PAL.ivory);
      windowRow(g, 3, 0.78, 0.16, 0.2, 0.82, 0.32, PAL.glassDark, PAL.washedStone);
      return true;
    }
    case "dining-10": { // 侯記鴨肉飯（黃紅亮眼招牌騎樓小吃店）
      plinth(g, 1.4, 1.02, PAL.washedStone);
      box(g, 1.16, 0.88, 0.64, "#EFE6D2", 0, 0.54, -0.02);
      shopFront(g, 1.16, 0.42, 0.64, PAL.cream, PAL.gold, PAL.tangerine, PAL.ivory);
      windowRow(g, 2, 0.58, 0.2, 0.2, 0.78, 0.31, PAL.glassDark);
      return true;
    }
    case "dining-11": { // 春蘭割包（亮橘招牌＋木質櫃台騎樓店面）
      plinth(g, 1.38, 1.02, PAL.washedStone);
      box(g, 1.14, 0.86, 0.64, PAL.ivory, 0, 0.53, -0.02);
      shopFront(g, 1.14, 0.42, 0.64, PAL.cream, PAL.tangerine, PAL.gold, PAL.ivory);
      windowRow(g, 3, 0.74, 0.14, 0.18, 0.78, 0.31, PAL.glass);
      return true;
    }
    case "dining-12": { // 菜粽李（經典綠白條紋遮雨棚＋鹽埕老店）
      plinth(g, 1.4, 1.02, PAL.washedStone);
      box(g, 1.16, 0.88, 0.64, PAL.cream, 0, 0.54, -0.02);
      shopFront(g, 1.16, 0.42, 0.64, PAL.sand, PAL.green, PAL.green, PAL.ivory);
      windowRow(g, 3, 0.76, 0.14, 0.18, 0.78, 0.31, PAL.glassDark);
      return true;
    }
    case "dining-13": { // 昭明海產家庭料理（海洋藍招牌＋透天海產店）
      plinth(g, 1.4, 1.02, PAL.washedStone);
      box(g, 1.18, 0.94, 0.66, PAL.steelLight, 0, 0.57, -0.02);
      shopFront(g, 1.18, 0.44, 0.66, PAL.steel, PAL.azure, PAL.teal, PAL.ivory);
      windowRow(g, 3, 0.78, 0.16, 0.2, 0.82, 0.32, PAL.glassDark);
      return true;
    }
    case "dining-14": { // 牛老大涮牛肉（雙層深木紋格飾＋紅金招牌大店面）
      plinth(g, 1.46, 1.06, PAL.washedStone);
      box(g, 1.3, 1.02, 0.68, PAL.wood, 0, 0.61, -0.02);
      shopFront(g, 1.3, 0.44, 0.68, PAL.woodDark, PAL.vermilion, PAL.vermilionDark, PAL.goldBright);
      windowRow(g, 4, 0.92, 0.16, 0.22, 0.86, 0.33, PAL.amberGlow, PAL.woodDark);
      return true;
    }
    case "dining-15": { // 秀明豬心冬粉（轉角老街屋＋暖橘紅招牌）
      plinth(g, 1.4, 1.04, PAL.washedStone);
      box(g, 1.16, 0.9, 0.66, PAL.sand, 0, 0.55, -0.02);
      shopFront(g, 1.16, 0.42, 0.66, PAL.coralStone, PAL.vermilion, PAL.ochre, PAL.ivory);
      // Corner vertical hanging sign
      box(g, 0.1, 0.56, 0.18, PAL.gold, 0.62, 0.7, 0.18);
      return true;
    }
    case "dining-16": { // 新國際西餐廳（古典白色柱廊＋典雅深藍雨遮老派西餐廳）
      plinth(g, 1.46, 1.06, PAL.coralStone);
      box(g, 1.28, 0.96, 0.68, PAL.ivory, 0, 0.58, -0.02);
      // Classical white columns across facade
      for (const sx of [-0.52, -0.18, 0.18, 0.52]) {
        cyl(g, 0.048, 0.055, 0.86, PAL.steelLight, sx, 0.53, 0.35, { seg: 10 });
      }
      box(g, 1.34, 0.12, 0.76, PAL.cream, 0, 1.02, -0.02);
      box(g, 0.96, 0.36, 0.06, PAL.amberGlow, 0, 0.32, 0.33);
      box(g, 1.02, 0.14, 0.16, PAL.navy, 0, 0.54, 0.38);
      return true;
    }
    case "dining-17": { // 新統一傳統牛排（酒紅磚紅經典門面＋金色招牌）
      plinth(g, 1.44, 1.04, PAL.stoneDark);
      box(g, 1.24, 0.92, 0.68, PAL.vermilionDark, 0, 0.56, -0.02);
      box(g, 0.82, 0.42, 0.06, PAL.amberGlow, 0, 0.34, 0.33);
      box(g, 1.04, 0.18, 0.08, PAL.gold, 0, 0.72, 0.34);
      box(g, 1.28, 0.09, 0.72, PAL.cream, 0, 1.03, -0.02);
      return true;
    }
    case "dining-18": { // 鴨肉珍（鹽埕老街屋＋二樓圓拱窗＋紅黃店招）
      plinth(g, 1.42, 1.04, PAL.washedStone);
      box(g, 1.22, 0.96, 0.66, PAL.cream, 0, 0.58, -0.02);
      shopFront(g, 1.22, 0.42, 0.66, PAL.sand, PAL.vermilion, PAL.gold, PAL.ivory);
      // 2F arched windows
      for (const sx of [-0.34, 0, 0.34]) {
        box(g, 0.16, 0.22, 0.05, PAL.glassDark, sx, 0.8, 0.32);
        tor(g, 0.08, 0.025, PAL.brick, sx, 0.9, 0.33, { arc: Math.PI });
      }
      return true;
    }
    case "dining-19": { // 老正興菜館（典雅中式酒樓紅金門樓＋瓦簷）
      plinth(g, 1.44, 1.04, PAL.coralStone);
      box(g, 1.24, 0.92, 0.66, PAL.cream, 0, 0.56, -0.02);
      shopFront(g, 1.24, 0.44, 0.66, PAL.vermilion, PAL.vermilionDark, PAL.gold, PAL.vermilion);
      prism(g, 1.3, 0.22, 0.72, PAL.jadeTile, 0, 1.02, -0.02);
      return true;
    }
    case "dining-20": { // 金溫州餛飩大王（鹽埕巷弄金黃大招牌老店）
      plinth(g, 1.4, 1.02, PAL.washedStone);
      box(g, 1.18, 0.9, 0.64, "#F2E7D0", 0, 0.55, -0.02);
      shopFront(g, 1.18, 0.42, 0.64, PAL.cream, PAL.goldBright, PAL.vermilion, PAL.ivory);
      windowRow(g, 3, 0.78, 0.15, 0.18, 0.8, 0.31, PAL.glassDark);
      return true;
    }
    case "dining-21": { // 不二緻果（百年糕餅旗艦店：典雅磚紅金邊圓拱櫥窗）
      plinth(g, 1.44, 1.04, PAL.coralStone);
      box(g, 1.24, 0.94, 0.66, PAL.ivory, 0, 0.57, -0.02);
      shopFront(g, 1.24, 0.44, 0.66, PAL.terracotta, PAL.ochre, PAL.terracotta, PAL.cream);
      windowRow(g, 3, 0.82, 0.18, 0.22, 0.82, 0.32, PAL.amberGlow, PAL.gold);
      box(g, 1.28, 0.08, 0.7, PAL.gold, 0, 1.05, -0.02);
      return true;
    }
  }
  return false;
}
