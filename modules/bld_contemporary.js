// 當代港灣島（contemporary-01 ~ contemporary-20）20 棟精細 3D 上色模型
export function buildContemporarySite(g, site, THREE, kit, PAL) {
  const { add, box, cyl, cone, sph, tor, prism, plinth, windowRow, tree, steps } = kit;

  switch (site.id) {
    case "contemporary-01": { // 高雄市立美術館（純白現代量體＋雕塑公園綠地＋弧形中庭）
      plinth(g, 1.52, 1.1, "#72A86E");
      box(g, 1.32, 0.52, 0.74, PAL.ivory, 0, 0.36, -0.04);
      cyl(g, 0.36, 0.36, 0.66, PAL.steelLight, 0, 0.43, 0.08, { seg: 16 });
      box(g, 0.72, 0.34, 0.08, PAL.glass, 0, 0.32, 0.38);
      box(g, 1.38, 0.08, 0.8, PAL.steel, 0, 0.65, -0.04);
      tree(g, -0.56, 0.38, 0.1, 0.9, PAL.greenBright);
      tree(g, 0.56, 0.38, 0.1, 0.9, PAL.green);
      return true;
    }
    case "contemporary-02": { // 高雄85大樓（經典「高」字雙塔凹槽輪廓＋藍綠玻璃帷幕＋尖塔！）
      plinth(g, 1.46, 1.12, PAL.washedStone);
      // Lower podium
      box(g, 1.24, 0.26, 0.76, PAL.steel, 0, 0.23, 0);
      // Iconic twin legs of the "高" silhouette!
      box(g, 0.34, 1.48, 0.56, PAL.glass, -0.32, 1.04, 0);
      box(g, 0.34, 1.48, 0.56, PAL.glass, 0.32, 1.04, 0);
      // Central upper crown uniting the twin legs
      box(g, 1.02, 0.96, 0.58, PAL.teal, 0, 2.08, 0);
      // Stepped metallic pyramid crown + tall antenna mast
      box(g, 0.64, 0.32, 0.44, PAL.glassLight, 0, 2.68, 0);
      cone(g, 0.22, 0.54, PAL.steelLight, 0, 3.08, 0, { seg: 4, ry: Math.PI / 4 });
      cyl(g, 0.02, 0.03, 0.42, PAL.steel, 0, 3.45, 0, { seg: 6 });
      // Subtle curtain wall horizontal mullions
      for (const y of [0.85, 1.35, 1.85, 2.3]) {
        box(g, y > 1.6 ? 1.04 : 0.36, 0.03, 0.6, PAL.steelLight, y > 1.6 ? 0 : -0.32, y, 0);
        if (y <= 1.6) box(g, 0.36, 0.03, 0.6, PAL.steelLight, 0.32, y, 0);
      }
      return true;
    }
    case "contemporary-03": { // 龍虎塔（蓮池潭九曲橋＋七層彩繪雙塔＋龍口虎口意象！）
      plinth(g, 1.54, 1.12, PAL.teal);
      // Twin 7-story colorful octagonal pagodas
      for (const sx of [-0.4, 0.4]) {
        const tierColors = [PAL.gold, PAL.vermilion, PAL.jadeTile, PAL.goldBright, PAL.vermilion];
        for (let t = 0; t < 5; t++) {
          const r = 0.25 - t * 0.03;
          const y = 0.24 + t * 0.28;
          cyl(g, r, r + 0.015, 0.2, t % 2 === 0 ? PAL.goldBright : PAL.ivory, sx, y, -0.1, { seg: 8 });
          cone(g, r + 0.08, 0.14, tierColors[t], sx, y + 0.15, -0.1, { seg: 8 });
        }
        sph(g, 0.05, PAL.gold, sx, 1.66, -0.1);
      }
      // Dragon (jade green) & Tiger (golden orange) entrance mouths + zigzag bridge
      sph(g, 0.18, PAL.jadeTile, -0.36, 0.26, 0.26);
      sph(g, 0.18, PAL.tangerine, 0.36, 0.26, 0.26);
      box(g, 0.96, 0.06, 0.14, PAL.ivory, 0, 0.14, 0.44);
      return true;
    }
    case "contemporary-04": { // 美麗島站（高松伸四座貝殼玻璃祈禱入口＋光之穹頂彩環）
      plinth(g, 1.52, 1.12, PAL.washedStone);
      // Central colorful Dome of Light skylight disk (zero pink: azure, gold, emerald, vermilion)
      cyl(g, 0.36, 0.36, 0.08, PAL.azure, 0, 0.14, 0, { seg: 16 });
      tor(g, 0.28, 0.04, PAL.goldBright, 0, 0.18, 0, { rx: Math.PI / 2 });
      tor(g, 0.16, 0.035, PAL.vermilion, 0, 0.19, 0, { rx: Math.PI / 2 });
      // 4 iconic praying-hands angled glass shell entrances!
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const m = cone(g, 0.26, 0.68, PAL.glassLight, Math.cos(a) * 0.46, 0.38, Math.sin(a) * 0.42, { seg: 4, o: 0.9 });
        m.rotation.z = -Math.cos(a) * 0.42;
        m.rotation.x = Math.sin(a) * 0.42;
      }
      return true;
    }
    case "contemporary-05": { // 國家體育場（伊東豊雄白色螺旋馬鞍環形鋼構＋綠草球場！）
      plinth(g, 1.56, 1.2, PAL.coralStone);
      // Lush green stadium pitch
      const pitch = cyl(g, 0.46, 0.46, 0.08, PAL.greenBright, 0, 0.14, 0, { seg: 20 });
      pitch.scale.set(1.18, 1, 0.88);
      // Iconic C-shaped dragon-tail solar-panel white steel saddle roof!
      const ring = tor(g, 0.56, 0.17, PAL.steelLight, 0, 0.38, 0, { rx: Math.PI / 2, arc: Math.PI * 1.65 });
      ring.rotation.z = 0.45;
      ring.scale.set(1.14, 0.92, 0.72);
      // Solar-panel dark-blue ribbed stripes on top of white spiral
      const solar = tor(g, 0.56, 0.07, PAL.navy, 0, 0.49, 0, { rx: Math.PI / 2, arc: Math.PI * 1.58 });
      solar.rotation.z = 0.48;
      solar.scale.set(1.14, 0.92, 0.45);
      return true;
    }
    case "contemporary-06": { // 駁二藝術特區（紅磚雙棟大義／大勇倉庫＋繽紛公仔與鋼雕）
      plinth(g, 1.54, 1.1, PAL.washedStone);
      for (const sx of [-0.38, 0.38]) {
        box(g, 0.64, 0.52, 0.68, PAL.brick, sx, 0.36, -0.06);
        prism(g, 0.68, 0.24, 0.72, PAL.slateTile, sx, 0.62, -0.06, { ry: Math.PI / 2 });
        box(g, 0.28, 0.32, 0.05, PAL.charcoal, sx, 0.26, 0.29);
      }
      // Iconic Pier-2 colorful painted worker statues in plaza
      cyl(g, 0.08, 0.09, 0.3, PAL.goldBright, -0.14, 0.25, 0.4, { seg: 10 });
      cyl(g, 0.08, 0.09, 0.3, PAL.azure, 0.14, 0.25, 0.4, { seg: 10 });
      return true;
    }
    case "contemporary-07": { // 大東文化藝術中心（11 座白色薄膜熱氣球漏斗半戶外天幕！）
      plinth(g, 1.54, 1.12, PAL.sand);
      // Warm glazed cultural hall behind
      box(g, 1.32, 0.56, 0.44, PAL.glass, 0, 0.38, -0.26);
      // Signature inverted hot-air-balloon translucent membrane funnels!
      for (const [sx, sz] of [[-0.46, 0.16], [0, 0.22], [0.46, 0.16], [-0.23, -0.02], [0.23, -0.02]]) {
        cyl(g, 0.22, 0.07, 0.78, PAL.ivory, sx, 0.52, sz, { seg: 12 });
        tor(g, 0.21, 0.025, PAL.steel, sx, 0.9, sz, { rx: Math.PI / 2 });
      }
      return true;
    }
    case "contemporary-08": { // 紅毛港文化園區（經典高字塔旋轉餐廳＋紅磚閩南聚落意象）
      plinth(g, 1.5, 1.08, PAL.teal);
      // Iconic "高" signal tower rotating restaurant
      box(g, 0.46, 0.78, 0.46, PAL.ivory, -0.22, 0.49, 0);
      cyl(g, 0.34, 0.34, 0.26, PAL.glass, -0.22, 1.02, 0, { seg: 14 });
      cone(g, 0.38, 0.2, PAL.vermilion, -0.22, 1.24, 0, { seg: 14 });
      // Red-brick historic village gable beside it
      box(g, 0.52, 0.36, 0.48, PAL.brick, 0.38, 0.28, 0.1);
      prism(g, 0.56, 0.2, 0.52, PAL.terracotta, 0.38, 0.46, 0.1);
      return true;
    }
    case "contemporary-09": { // 高雄展覽館（銀白雙波浪流線金屬屋頂＋港邊大跨距展館）
      plinth(g, 1.56, 1.12, PAL.washedStone);
      box(g, 1.4, 0.42, 0.78, PAL.glassLight, 0, 0.31, 0);
      // Twin sweeping silver-white wave roof shells!
      for (const sx of [-0.36, 0.36]) {
        const wv = cyl(g, 0.4, 0.4, 0.84, PAL.steelLight, sx, 0.54, 0, { rx: Math.PI / 2, seg: 16 });
        wv.scale.set(1.02, 1, 0.62);
      }
      box(g, 1.44, 0.06, 0.86, PAL.steelDark, 0, 0.52, 0);
      return true;
    }
    case "contemporary-10": { // 高雄市立圖書館總館（全球首座懸吊式綠建築方盒＋空中花園）
      plinth(g, 1.5, 1.1, PAL.coralStone);
      // Open ground plaza supported by 4 corner structural cores
      for (const sx of [-0.52, 0.52]) {
        for (const sz of [-0.34, 0.34]) {
          box(g, 0.18, 1.12, 0.18, PAL.steelLight, sx, 0.66, sz);
        }
      }
      // Suspended glass-and-greenery box volume floating above open ground!
      box(g, 1.26, 0.78, 0.82, PAL.glass, 0, 0.82, 0);
      // Green balcony bands & rooftop garden
      for (const y of [0.56, 0.84, 1.12]) {
        box(g, 1.32, 0.06, 0.88, PAL.steelLight, 0, y, 0);
      }
      box(g, 1.2, 0.08, 0.76, PAL.greenBright, 0, 1.24, 0);
      tree(g, -0.3, 0, 1.24, 0.75, PAL.green);
      tree(g, 0.3, 0, 1.24, 0.75, PAL.greenBright);
      return true;
    }
    case "contemporary-11": { // 崗山之眼（40公尺白色小提琴琴頭斜張塔柱＋高空懸吊天空廊道！）
      plinth(g, 1.52, 1.12, "#6FA668");
      // Curved elevated skywalk deck
      const deck = tor(g, 0.52, 0.075, PAL.steelLight, 0, 0.68, 0.06, { rx: Math.PI / 2, arc: Math.PI * 1.15 });
      deck.rotation.z = -0.15;
      // Tall white violin-head inclined pylon + golden cable stays!
      cyl(g, 0.065, 0.11, 1.62, PAL.ivory, 0, 0.9, -0.18, { rx: 0.18, seg: 10 });
      tor(g, 0.12, 0.03, PAL.gold, 0, 1.68, -0.02, { seg: 12 });
      for (let i = -3; i <= 3; i++) {
        const a = i * 0.42;
        const p1 = new THREE.Vector3(0, 1.54, -0.06);
        const p2 = new THREE.Vector3(Math.sin(a) * 0.52, 0.7, 0.06 + Math.cos(a) * 0.48);
        const curve = new THREE.LineCurve3(p1, p2);
        add(g, new THREE.TubeGeometry(curve, 2, 0.012, 4, false), PAL.steel, 0, 0, 0);
      }
      return true;
    }
    case "contemporary-12": { // 衛武營國家藝術文化中心（Mecanoo 白色流線榕樹有機波浪大屋頂！）
      plinth(g, 1.56, 1.16, "#78B06E");
      // Organic banyan-tree sculptural white roof resting on curved arches
      const roof = sph(g, 0.68, PAL.steelLight, 0, 0.58, 0);
      roof.scale.set(1.16, 0.42, 0.86);
      // Undulating side wing waves + shaded banyan plaza voids underneath
      const wingL = sph(g, 0.44, PAL.ivory, -0.44, 0.44, 0.06);
      wingL.scale.set(0.95, 0.55, 0.9);
      const wingR = sph(g, 0.44, PAL.ivory, 0.44, 0.48, -0.04);
      wingR.scale.set(0.95, 0.6, 0.9);
      // Warm glowing interior banyan plaza cavity
      box(g, 0.76, 0.3, 0.56, PAL.amberGlow, 0, 0.25, 0.12);
      return true;
    }
    case "contemporary-13": { // 高雄流行音樂中心（六角蜂巢音浪雙塔＋海音館＋珊瑚礁群！）
      plinth(g, 1.56, 1.14, PAL.teal);
      // Iconic hexagonal High-Tower & Low-Tower (高低音浪塔)
      cyl(g, 0.36, 0.42, 1.62, PAL.steelLight, -0.34, 0.91, -0.06, { seg: 6 });
      cyl(g, 0.32, 0.36, 1.12, PAL.glassLight, 0.28, 0.66, 0.06, { seg: 6 });
      // Stepped honeycomb roof accents + low coral reef plaza
      cyl(g, 0.24, 0.3, 0.28, PAL.teal, -0.34, 1.8, -0.06, { seg: 6 });
      box(g, 1.28, 0.24, 0.68, PAL.ivory, 0, 0.22, 0.12);
      return true;
    }
    case "contemporary-14": { // 內惟藝術中心（純白不規則幾何山丘綿延屋頂＋綠帶）
      plinth(g, 1.54, 1.1, "#74AD6E");
      // Iconic cluster of white geometric mountain-peak roofs mimicking Shoushan!
      cone(g, 0.42, 0.52, PAL.ivory, -0.44, 0.36, 0, { seg: 4, ry: 0.4 });
      cone(g, 0.5, 0.66, PAL.steelLight, 0.02, 0.43, -0.04, { seg: 4, ry: 0.75 });
      cone(g, 0.4, 0.48, PAL.ivory, 0.46, 0.34, 0.04, { seg: 4, ry: 0.2 });
      box(g, 1.26, 0.18, 0.56, PAL.glass, 0, 0.19, 0.12);
      return true;
    }
    case "contemporary-15": { // 高雄港旅運中心（3D 白色銀亮海鯨流線懸挑造型！）
      plinth(g, 1.56, 1.12, PAL.teal);
      // Dynamic cantilevered silver-white whale-head cruise terminal
      box(g, 1.18, 0.46, 0.58, PAL.steelLight, -0.1, 0.42, 0, { rz: 0.16 });
      const whale = sph(g, 0.5, PAL.steel, 0.28, 0.68, 0);
      whale.scale.set(1.26, 0.56, 0.68);
      whale.rotation.z = 0.2;
      // Blue harbor curtain glass belly
      box(g, 1.16, 0.22, 0.62, PAL.glass, 0.04, 0.44, 0, { rz: 0.14 });
      // Tapered waterfront support piers
      cyl(g, 0.07, 0.1, 0.36, PAL.steelDark, -0.42, 0.22, 0, { seg: 8 });
      cyl(g, 0.07, 0.1, 0.36, PAL.steelDark, 0.12, 0.26, 0, { seg: 8 });
      return true;
    }
    case "contemporary-16": { // 高雄車站雲朵天棚（Mecanoo 白色巨型多孔雲朵有機天棚！）
      plinth(g, 1.56, 1.14, PAL.sand);
      // Organic white cloud canopy floating on slender sculpted pillars
      box(g, 1.44, 0.14, 0.92, PAL.ivory, 0, 0.72, 0);
      // Iconic oval cloud ceiling pods (雲朵燈籠造型)
      for (const [sx, sz] of [[-0.44, -0.2], [0, -0.16], [0.44, -0.2], [-0.24, 0.2], [0.24, 0.2]]) {
        const pod = sph(g, 0.2, PAL.steelLight, sx, 0.8, sz);
        pod.scale.set(1.2, 0.48, 0.92);
      }
      // Sculpted tapering columns + green sunken station plaza
      for (const sx of [-0.54, 0, 0.54]) {
        cyl(g, 0.14, 0.06, 0.62, PAL.steel, sx, 0.41, 0, { seg: 10 });
      }
      box(g, 1.32, 0.05, 0.78, PAL.greenBright, 0, 0.12, 0);
      return true;
    }
    case "contemporary-17": { // 高雄承億酒店（高空懸挑透明無邊際泳池現代高塔！）
      plinth(g, 1.44, 1.08, PAL.washedStone);
      box(g, 0.94, 1.72, 0.66, PAL.glassDark, -0.06, 0.96, 0);
      for (let y = 0.4; y <= 1.65; y += 0.25) {
        box(g, 0.98, 0.04, 0.7, PAL.steelLight, -0.06, y, 0);
      }
      // Iconic cantilevered sky infinity pool jutting out at upper floor!
      box(g, 0.56, 0.18, 0.34, PAL.glassLight, 0.44, 1.56, 0.14);
      box(g, 0.52, 0.08, 0.28, "#35C4E0", 0.44, 1.62, 0.14);
      return true;
    }
    case "contemporary-18": { // 哈瑪星台灣鐵道館（紅磚蓬萊倉庫＋戶外復古蒸氣小火車頭）
      plinth(g, 1.54, 1.1, PAL.sand);
      box(g, 1.24, 0.52, 0.58, PAL.brick, 0, 0.36, -0.14);
      prism(g, 1.28, 0.24, 0.62, PAL.slateTile, 0, 0.62, -0.14);
      // Cute vintage black-and-gold steam locomotive in front!
      cyl(g, 0.11, 0.11, 0.48, PAL.charcoal, -0.1, 0.24, 0.36, { rz: Math.PI / 2, seg: 10 });
      box(g, 0.22, 0.28, 0.22, PAL.vermilion, 0.22, 0.28, 0.36);
      cyl(g, 0.04, 0.05, 0.18, PAL.gold, -0.26, 0.38, 0.36, { seg: 8 });
      return true;
    }
    case "contemporary-19": { // 高雄市音樂館（愛河畔圓弧白色演奏廳＋玻璃大廳＋音符雕塑）
      plinth(g, 1.5, 1.08, PAL.coralStone);
      box(g, 1.26, 0.58, 0.68, PAL.ivory, 0, 0.39, -0.04);
      cyl(g, 0.42, 0.42, 0.72, PAL.steelLight, 0, 0.46, 0.08, { seg: 16 });
      cyl(g, 0.44, 0.44, 0.1, PAL.azure, 0, 0.84, 0.08, { seg: 16 });
      box(g, 0.64, 0.36, 0.06, PAL.amberGlow, 0, 0.3, 0.48);
      return true;
    }
    case "contemporary-20": { // 駁二蓬萊倉庫群（三連棟港濱紅磚倉庫＋大港岸線）
      plinth(g, 1.56, 1.1, PAL.washedStone);
      for (const sx of [-0.46, 0, 0.46]) {
        box(g, 0.42, 0.48, 0.68, PAL.brick, sx, 0.34, -0.06);
        prism(g, 0.46, 0.22, 0.72, PAL.terracotta, sx, 0.58, -0.06, { ry: Math.PI / 2 });
        box(g, 0.18, 0.26, 0.04, PAL.amberGlow, sx, 0.24, 0.29);
      }
      box(g, 1.5, 0.05, 0.18, PAL.teal, 0, 0.12, 0.44);
      return true;
    }
  }
  return false;
}
