// 高雄節慶島（festival-01 ~ festival-20）20 棟 1–12 月節慶主題 3D 上色展亭（嚴格零粉紅）
export function buildFestivalSite(g, site, THREE, kit, PAL) {
  const { add, box, cyl, cone, sph, tor, prism, plinth, curvedRoof, tree } = kit;

  switch (site.id) {
    case "festival-01": { // 高雄燈會藝術節（1–2月：愛河發光金色主燈＋紅金迎賓牌樓）
      plinth(g, 1.5, 1.1, PAL.navy);
      cyl(g, 0.06, 0.07, 0.96, PAL.vermilion, -0.54, 0.58, 0.2, { seg: 8 });
      cyl(g, 0.06, 0.07, 0.96, PAL.vermilion, 0.54, 0.58, 0.2, { seg: 8 });
      tor(g, 0.54, 0.06, PAL.goldBright, 0, 0.88, 0.2, { arc: Math.PI });
      // Glowing golden main lantern centerpiece
      cyl(g, 0.26, 0.3, 0.2, PAL.vermilion, 0, 0.2, -0.06, { seg: 12 });
      sph(g, 0.32, PAL.goldBright, 0, 0.62, -0.06);
      tor(g, 0.38, 0.04, PAL.amberGlow, 0, 0.62, -0.06, { rx: Math.PI / 2 });
      return true;
    }
    case "festival-02": { // 美濃花海節（1–2月：金黃橘橙波斯菊花田＋客家油紙傘涼亭）
      plinth(g, 1.52, 1.12, PAL.greenBright);
      // Vibrant zero-pink cosmos flower rows (gold, tangerine, ivory, ochre)
      const flowerC = [PAL.goldBright, PAL.tangerine, PAL.ivory, PAL.ochre];
      for (let r = 0; r < 4; r++) {
        for (let c = -2; c <= 2; c++) {
          sph(g, 0.075, flowerC[(r + c + 4) % 4], c * 0.26, 0.17, 0.38 - r * 0.22);
        }
      }
      // Hakka oil-paper umbrella pavilion (美濃油紙傘)
      cyl(g, 0.04, 0.05, 0.72, PAL.wood, 0, 0.46, -0.1, { seg: 8 });
      cone(g, 0.48, 0.26, PAL.vermilion, 0, 0.88, -0.1, { seg: 12 });
      tor(g, 0.46, 0.03, PAL.goldBright, 0, 0.76, -0.1, { rx: Math.PI / 2 });
      return true;
    }
    case "festival-03": { // 高雄春天藝術節（2–7月：草地音樂會白色弧拱舞台＋高美館草坡）
      plinth(g, 1.52, 1.1, PAL.green);
      box(g, 1.18, 0.18, 0.64, PAL.woodLight, 0, 0.19, -0.1);
      // White acoustic shell stage arch
      tor(g, 0.56, 0.09, PAL.ivory, 0, 0.32, -0.12, { arc: Math.PI });
      tor(g, 0.48, 0.05, PAL.goldBright, 0, 0.32, -0.02, { arc: Math.PI });
      // Lawn picnic blankets in front
      box(g, 0.32, 0.03, 0.22, PAL.azure, -0.34, 0.12, 0.36);
      box(g, 0.32, 0.03, 0.22, PAL.gold, 0.34, 0.12, 0.36);
      return true;
    }
    case "festival-04": { // 大港開唱（3月：海港搖滾黑金大型 Truss 舞台＋音箱塔）
      plinth(g, 1.54, 1.12, PAL.charcoal);
      box(g, 1.32, 0.22, 0.72, PAL.navy, 0, 0.21, -0.04);
      // Steel truss gantry & bright concert lighting bar
      for (const sx of [-0.58, 0.58]) {
        box(g, 0.1, 0.92, 0.1, PAL.steelDark, sx, 0.76, -0.2);
        box(g, 0.22, 0.48, 0.22, PAL.charcoal, sx, 0.56, 0.12); // Speaker stacks
      }
      box(g, 1.32, 0.12, 0.14, PAL.tangerine, 0, 1.2, -0.2);
      box(g, 0.92, 0.54, 0.08, PAL.teal, 0, 0.72, -0.28);
      box(g, 0.68, 0.18, 0.1, PAL.goldBright, 0, 0.76, -0.24);
      return true;
    }
    case "festival-05": { // 高雄內門宋江陣（3–4月：紅金武陣牌樓＋大鼓演武場）
      plinth(g, 1.5, 1.1, PAL.sand);
      // Traditional martial-arts archway
      for (const sx of [-0.5, 0.5]) cyl(g, 0.055, 0.065, 0.88, PAL.vermilion, sx, 0.54, -0.1, { seg: 8 });
      curvedRoof(g, 1.22, 0.36, 0.24, PAL.vermilion, 0.96, PAL.goldBright, -0.1);
      // Giant ceremonial war drum in arena center
      cyl(g, 0.24, 0.24, 0.26, PAL.vermilionDark, 0, 0.34, 0.22, { rx: Math.PI / 2, seg: 14 });
      cyl(g, 0.21, 0.21, 0.28, PAL.ivory, 0, 0.34, 0.22, { rx: Math.PI / 2, seg: 14 });
      return true;
    }
    case "festival-06": { // 那瑪夏賞螢季暨水蜜桃（3–5月：森林星空賞螢木屋＋暖黃螢光球）
      plinth(g, 1.5, 1.1, "#2A5E48");
      // Cozy mountain wooden lodge
      box(g, 0.74, 0.44, 0.54, PAL.wood, 0, 0.32, -0.12);
      prism(g, 0.84, 0.3, 0.62, PAL.woodDark, 0, 0.54, -0.12);
      // Glowing fireflies floating around trees!
      tree(g, -0.52, 0.24, 0.1, 1.0, PAL.green);
      tree(g, 0.52, 0.24, 0.1, 1.0, PAL.green);
      for (const [fx, fy, fz] of [[-0.4, 0.52, 0.38], [0, 0.68, 0.34], [0.42, 0.48, 0.36], [-0.18, 0.4, 0.44], [0.22, 0.62, 0.28]]) {
        sph(g, 0.055, PAL.goldBright, fx, fy, fz);
      }
      return true;
    }
    case "festival-07": { // 六龜湯旅春遊季（3–5月：日式山林溫泉湯屋＋暖氣騰騰露天湯池）
      plinth(g, 1.5, 1.1, PAL.coralStone);
      box(g, 0.92, 0.46, 0.52, PAL.woodLight, -0.18, 0.33, -0.16);
      prism(g, 1.02, 0.26, 0.6, PAL.slateTile, -0.18, 0.56, -0.16);
      // Steaming turquoise hot-spring outdoor rock bath
      cyl(g, 0.36, 0.38, 0.14, PAL.stoneDark, 0.24, 0.17, 0.24, { seg: 14 });
      cyl(g, 0.3, 0.3, 0.16, PAL.glassLight, 0.24, 0.18, 0.24, { seg: 14 });
      sph(g, 0.1, PAL.ivory, 0.18, 0.4, 0.22, { o: 0.78 });
      sph(g, 0.08, PAL.ivory, 0.3, 0.52, 0.26, { o: 0.72 });
      return true;
    }
    case "festival-08": { // 高雄兒童節（4月：繽紛藍黃綠充氣城堡樂園，嚴格零粉紅！）
      plinth(g, 1.5, 1.1, PAL.greenBright);
      box(g, 1.1, 0.52, 0.72, PAL.azure, 0, 0.36, 0);
      for (const [sx, sz, c] of [[-0.5, -0.3, PAL.goldBright], [0.5, -0.3, PAL.tangerine], [-0.5, 0.3, PAL.teal], [0.5, 0.3, PAL.goldBright]]) {
        cyl(g, 0.15, 0.16, 0.76, c, sx, 0.48, sz, { seg: 12 });
        cone(g, 0.2, 0.28, PAL.vermilion, sx, 0.98, sz, { seg: 12 });
      }
      box(g, 0.36, 0.32, 0.06, PAL.ivory, 0, 0.26, 0.37);
      return true;
    }
    case "festival-09": { // 法國生活節在高雄（5月：法式藍白紅三色小木屋＋迷你艾菲爾鐵塔）
      plinth(g, 1.5, 1.1, PAL.sand);
      // Blue-white-vermilion French market booths
      box(g, 0.4, 0.44, 0.46, PAL.azure, -0.44, 0.32, 0.08);
      box(g, 0.4, 0.44, 0.46, PAL.ivory, 0, 0.32, 0.08);
      box(g, 0.4, 0.44, 0.46, PAL.vermilion, 0.44, 0.32, 0.08);
      // Mini golden Eiffel Tower centerpiece behind!
      cone(g, 0.28, 1.24, PAL.gold, 0, 0.72, -0.26, { seg: 4, ry: Math.PI / 4 });
      return true;
    }
    case "festival-10": { // 高雄端午嘉年華暨龍舟錦標賽（5–6月：愛河彩繪龍舟＋奪標彩棚）
      plinth(g, 1.54, 1.1, PAL.teal);
      // Colorful racing dragon boat!
      box(g, 1.28, 0.16, 0.26, PAL.vermilion, 0, 0.2, 0.12);
      box(g, 1.18, 0.06, 0.28, PAL.goldBright, 0, 0.28, 0.12);
      sph(g, 0.13, PAL.jadeTile, -0.66, 0.34, 0.12); // Dragon head
      cone(g, 0.09, 0.26, PAL.gold, 0.68, 0.36, 0.12, { rz: -0.4 }); // Dragon tail
      // Viewing pavilion on riverbank behind
      box(g, 0.96, 0.36, 0.36, PAL.cream, 0, 0.28, -0.32);
      prism(g, 1.04, 0.2, 0.42, PAL.azure, 0, 0.46, -0.32);
      return true;
    }
    case "festival-11": { // 高雄啤酒音樂節（7月：巨型金黃啤酒杯舞台＋白色泡沫頂）
      plinth(g, 1.5, 1.1, PAL.navy);
      box(g, 1.24, 0.18, 0.74, PAL.steelDark, 0, 0.19, 0);
      // Giant golden beer mug monument!
      cyl(g, 0.32, 0.28, 0.88, PAL.goldBright, 0, 0.68, -0.06, { seg: 14 });
      tor(g, 0.18, 0.05, PAL.steelLight, 0.34, 0.68, -0.06, { arc: Math.PI * 1.2, rz: -Math.PI / 2 });
      // Fluffy white foam crown
      for (const [fx, fy, fz] of [[-0.14, 1.16, -0.06], [0.14, 1.16, -0.06], [0, 1.22, -0.06], [0, 1.15, 0.12]]) {
        sph(g, 0.16, PAL.ivory, fx, fy, fz);
      }
      return true;
    }
    case "festival-12": { // 大港閱冰（8月：巨型芒果剉冰碗展亭＋消暑藍白雨棚）
      plinth(g, 1.5, 1.1, PAL.glassLight);
      // Giant blue-and-white shaved ice bowl
      cyl(g, 0.5, 0.32, 0.36, PAL.azure, 0, 0.28, 0, { seg: 16 });
      // Towering white ice mound + golden mango cubes!
      cone(g, 0.46, 0.62, PAL.ivory, 0, 0.76, 0, { seg: 16 });
      for (const [mx, my, mz] of [[-0.2, 0.58, 0.2], [0.2, 0.6, 0.18], [0, 0.76, 0.22], [-0.14, 0.8, -0.14], [0.16, 0.72, -0.16]]) {
        box(g, 0.12, 0.12, 0.12, PAL.goldBright, mx, my, mz);
      }
      sph(g, 0.11, PAL.tangerine, 0, 1.08, 0);
      return true;
    }
    case "festival-13": { // 高雄海洋派對（8月：白色帆船遊艇碼頭＋彩旗港灣舞台）
      plinth(g, 1.54, 1.12, PAL.azure);
      // Wooden yacht pier + sleek sailboat with tall billowing white & gold sails
      box(g, 1.38, 0.08, 0.34, PAL.woodLight, 0, 0.14, -0.34);
      box(g, 0.96, 0.18, 0.34, PAL.ivory, 0, 0.2, 0.18);
      cyl(g, 0.025, 0.03, 1.12, PAL.steel, 0, 0.84, 0.18, { seg: 8 });
      prism(g, 0.04, 0.88, 0.52, PAL.ivory, 0.02, 0.42, 0.18, { ry: Math.PI / 2 });
      cone(g, 0.26, 0.76, PAL.goldBright, -0.22, 0.76, 0.18, { seg: 3 });
      return true;
    }
    case "festival-14": { // 高雄海線潮旅行（8–10月：漁港藍白小燈塔＋彩色漁船市集）
      plinth(g, 1.52, 1.1, PAL.teal);
      // Blue-white coastal harbor lighthouse
      cyl(g, 0.16, 0.22, 1.08, PAL.ivory, -0.36, 0.64, -0.1, { seg: 12 });
      cyl(g, 0.19, 0.2, 0.22, PAL.azure, -0.36, 0.64, -0.1, { seg: 12 });
      cone(g, 0.22, 0.22, PAL.vermilion, -0.36, 1.28, -0.1, { seg: 12 });
      // Fishing boat & market booth
      box(g, 0.66, 0.2, 0.32, PAL.gold, 0.32, 0.2, 0.18);
      box(g, 0.38, 0.22, 0.26, PAL.ivory, 0.32, 0.4, 0.18);
      return true;
    }
    case "festival-15": { // 高雄奶茶節（9月：超萌巨型珍珠奶茶造型亭＋焦糖棕屋頂！）
      plinth(g, 1.48, 1.08, PAL.sand);
      // Giant boba milk tea cup pavilion!
      cyl(g, 0.38, 0.3, 0.86, "#E3BE88", 0, 0.53, 0, { seg: 16 });
      // Dark tapioca pearls (珍珠) around bottom
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        sph(g, 0.065, PAL.woodDark, Math.cos(a) * 0.29, 0.18, Math.sin(a) * 0.29);
      }
      // Cream lid + giant tilted straw!
      cyl(g, 0.42, 0.42, 0.08, PAL.ivory, 0, 0.98, 0, { seg: 16 });
      cyl(g, 0.06, 0.06, 0.62, PAL.teal, 0.12, 1.22, 0, { rz: -0.22, seg: 10 });
      return true;
    }
    case "festival-16": { // 高雄愛・月熱氣球（9–10月：月世界惡地山丘＋三顆彩色熱氣球升空！）
      plinth(g, 1.52, 1.12, "#C9B996");
      // Moon World badlands jagged clay ridges
      cone(g, 0.44, 0.46, "#B0A284", -0.38, 0.33, -0.14, { seg: 5 });
      cone(g, 0.38, 0.4, "#9E9174", 0.38, 0.3, -0.16, { seg: 5 });
      // 3 floating vibrant hot-air balloons (zero pink: azure, gold, tangerine, teal)
      for (const [bx, by, bz, c1, c2] of [
        [0, 1.22, 0.06, PAL.tangerine, PAL.goldBright],
        [-0.44, 1.02, 0.2, PAL.azure, PAL.ivory],
        [0.44, 1.08, 0.16, PAL.teal, PAL.gold],
      ]) {
        sph(g, 0.24, c1, bx, by, bz);
        tor(g, 0.23, 0.04, c2, bx, by, bz, { rx: Math.PI / 2 });
        box(g, 0.1, 0.1, 0.1, PAL.wood, bx, by - 0.34, bz);
      }
      return true;
    }
    case "festival-17": { // 高雄電影節（10月：復古電影放映廳＋巨型金色底片膠捲盤！）
      plinth(g, 1.5, 1.1, PAL.charcoal);
      box(g, 1.18, 0.68, 0.66, PAL.navy, 0, 0.44, 0);
      box(g, 0.94, 0.42, 0.06, PAL.amberGlow, 0, 0.46, 0.34);
      // Giant twin cinema film reels on roof!
      cyl(g, 0.24, 0.24, 0.12, PAL.goldBright, -0.28, 0.98, 0, { rx: Math.PI / 2, seg: 14 });
      cyl(g, 0.24, 0.24, 0.12, PAL.gold, 0.28, 0.98, 0, { rx: Math.PI / 2, seg: 14 });
      return true;
    }
    case "festival-18": { // 高雄萬聖節（10月：巨型微笑南瓜古堡＋靛紫尖塔，零粉紅！）
      plinth(g, 1.5, 1.1, PAL.indigo);
      // Spooky-cute castle towers
      box(g, 0.98, 0.62, 0.56, PAL.charcoal, 0, 0.41, -0.14);
      cone(g, 0.22, 0.46, PAL.indigo, -0.38, 0.94, -0.14, { seg: 8 });
      cone(g, 0.22, 0.46, PAL.indigo, 0.38, 0.94, -0.14, { seg: 8 });
      // Giant glowing orange pumpkin centerpiece!
      const pmp = sph(g, 0.34, PAL.tangerine, 0, 0.4, 0.22);
      pmp.scale.set(1.18, 0.88, 1.0);
      cyl(g, 0.04, 0.06, 0.16, PAL.green, 0, 0.72, 0.22, { seg: 6 });
      box(g, 0.1, 0.08, 0.06, PAL.goldBright, -0.12, 0.44, 0.54);
      box(g, 0.1, 0.08, 0.06, PAL.goldBright, 0.12, 0.44, 0.54);
      return true;
    }
    case "festival-19": { // 高雄岡山甘味祭（11月：金黃六角蜂巢蜂蜜屋＋岡山羊肉／豆瓣醬罐）
      plinth(g, 1.5, 1.08, PAL.sand);
      // Golden hexagonal honeycomb pavilion!
      cyl(g, 0.46, 0.48, 0.66, PAL.goldBright, 0, 0.43, -0.04, { seg: 6 });
      cone(g, 0.54, 0.32, PAL.ochre, 0, 0.92, -0.04, { seg: 6 });
      // Cute honey jar + bean-paste jar in front
      cyl(g, 0.16, 0.16, 0.26, PAL.tangerine, -0.38, 0.23, 0.32, { seg: 10 });
      cyl(g, 0.16, 0.16, 0.26, PAL.vermilion, 0.38, 0.23, 0.32, { seg: 10 });
      return true;
    }
    case "festival-20": { // 高雄聖誕生活節（12月：中央公園璀璨巨型聖誕樹＋金紅禮物盒群！）
      plinth(g, 1.52, 1.12, PAL.navy);
      // Tiered lush emerald Christmas tree
      cyl(g, 0.1, 0.12, 0.28, PAL.wood, 0, 0.24, 0, { seg: 8 });
      cone(g, 0.56, 0.56, PAL.green, 0, 0.62, 0, { seg: 12 });
      cone(g, 0.44, 0.52, PAL.greenBright, 0, 1.0, 0, { seg: 12 });
      cone(g, 0.3, 0.46, PAL.green, 0, 1.36, 0, { seg: 12 });
      sph(g, 0.11, PAL.goldBright, 0, 1.66, 0); // Golden star topper
      // Ornaments & gift boxes around base (gold, vermilion, azure — zero pink)
      for (const [gx, gz, c] of [[-0.42, 0.34, PAL.vermilion], [0.42, 0.34, PAL.goldBright], [0, 0.44, PAL.azure]]) {
        box(g, 0.22, 0.2, 0.22, c, gx, 0.2, gz);
        box(g, 0.24, 0.05, 0.24, PAL.ivory, gx, 0.28, gz);
      }
      return true;
    }
  }
  return false;
}
