// 打狗時光島（history-01 ~ history-22）22 棟精細 3D 上色模型
export function buildHistorySite(g, site, THREE, kit, PAL) {
  const { add, box, cyl, cone, sph, tor, prism, plinth, curvedRoof, jpRoof, arcadeRow, windowRow, tree, steps } = kit;

  switch (site.id) {
    case "history-01": { // 鳳山縣舊城（左營舊城・拱辰門）
      plinth(g, 1.5, 1.05, PAL.coralStone);
      // Thick coral-stone city wall & flanking wings
      box(g, 1.38, 0.56, 0.54, "#CFC3A8", 0, 0.38, 0);
      // Central arched stone gate opening
      box(g, 0.34, 0.34, 0.58, PAL.charcoal, 0, 0.27, 0);
      tor(g, 0.17, 0.045, "#B5A78A", 0, 0.42, 0.27, { arc: Math.PI });
      // Crenellations (城垛) along top of wall
      for (let i = -5; i <= 5; i++) {
        if (Math.abs(i) <= 2) continue;
        box(g, 0.08, 0.12, 0.08, "#DBD0B8", i * 0.125, 0.72, 0.23);
      }
      // Traditional gate pavilion (城門樓)
      box(g, 0.62, 0.34, 0.38, PAL.vermilion, 0, 0.83, 0);
      box(g, 0.24, 0.09, 0.04, PAL.gold, 0, 0.62, 0.29); // 拱辰門匾額
      curvedRoof(g, 0.76, 0.48, 0.24, PAL.brick, 1.0, PAL.gold);
      // Moat water strip in front
      box(g, 1.46, 0.04, 0.18, PAL.teal, 0, 0.11, 0.42);
      return true;
    }
    case "history-02": { // 鳳山舊城孔廟崇聖祠
      plinth(g, 1.4, 1.05, PAL.sand);
      // Red courtyard wall + central vermilion shrine
      box(g, 1.04, 0.46, 0.56, PAL.vermilion, 0, 0.33, -0.06);
      // Four vermilion front pillars
      for (const sx of [-0.42, -0.15, 0.15, 0.42]) {
        cyl(g, 0.032, 0.036, 0.46, PAL.vermilionDark, sx, 0.33, 0.24, { seg: 8 });
      }
      // Imperial yellow-ochre curved swallowtail roof
      curvedRoof(g, 1.14, 0.68, 0.28, PAL.gold, 0.56, PAL.vermilion, -0.04);
      // Semicircular Banyan/Panchi pond (泮池) in front
      cyl(g, 0.28, 0.28, 0.04, PAL.teal, 0, 0.11, 0.38, { seg: 16 });
      box(g, 0.14, 0.06, 0.26, PAL.coralStone, 0, 0.14, 0.38);
      return true;
    }
    case "history-03": { // 旗後砲台（威震天南八字門＋紅磚囍字牆）
      plinth(g, 1.5, 1.1, "#9E9682");
      // Sloped hill masonry base
      box(g, 1.38, 0.32, 0.88, PAL.brick, 0, 0.26, 0);
      // Iconic splayed 八字門 (angled red brick entrance walls)
      box(g, 0.44, 0.46, 0.12, PAL.brick, -0.44, 0.54, 0.22, { ry: 0.32 });
      box(g, 0.44, 0.46, 0.12, PAL.brick, 0.44, 0.54, 0.22, { ry: -0.32 });
      // Central gate arch + 威震天南 plaque
      box(g, 0.48, 0.54, 0.28, PAL.brick, 0, 0.58, 0.08);
      box(g, 0.24, 0.3, 0.32, PAL.charcoal, 0, 0.46, 0.08);
      tor(g, 0.12, 0.035, PAL.brickLight, 0, 0.58, 0.22, { arc: Math.PI });
      box(g, 0.26, 0.09, 0.04, PAL.cream, 0, 0.76, 0.23);
      // Double-happiness brick parapet & cannon emplacement behind
      for (let i = -4; i <= 4; i++) {
        box(g, 0.09, 0.1, 0.09, PAL.brickLight, i * 0.14, 0.47, -0.36);
      }
      cyl(g, 0.04, 0.055, 0.32, PAL.charcoal, -0.34, 0.52, -0.18, { rx: Math.PI / 2 - 0.15 });
      cyl(g, 0.04, 0.055, 0.32, PAL.charcoal, 0.34, 0.52, -0.18, { rx: Math.PI / 2 - 0.15 });
      return true;
    }
    case "history-04": { // 打狗英國領事館（雙層紅磚半圓連續拱廊洋樓）
      plinth(g, 1.48, 1.12, "#8EA376");
      // Stone hillside terrace
      box(g, 1.38, 0.18, 0.94, PAL.coralStone, 0, 0.19, 0);
      // Two-story red brick mansion
      box(g, 1.18, 0.86, 0.68, PAL.brick, 0, 0.71, -0.02);
      // Signature 2-story continuous semicircular red-brick arcades!
      arcadeRow(g, 5, 1.16, 0.38, 0.28, 0.35, PAL.brickLight, PAL.woodDark);
      arcadeRow(g, 5, 1.16, 0.36, 0.72, 0.35, PAL.brickLight, PAL.cream);
      // White stone cornice & balustrade
      box(g, 1.24, 0.06, 0.74, PAL.cream, 0, 1.15, -0.02);
      // Hip terracotta roof + chimneys
      jpRoof(g, 1.18, 0.7, 0.28, PAL.terracotta, 1.18, -0.02);
      box(g, 0.1, 0.22, 0.1, PAL.brick, -0.36, 1.45, -0.05);
      box(g, 0.1, 0.22, 0.1, PAL.brick, 0.36, 1.45, -0.05);
      steps(g, 0.38, 3, 0.1, 0.36, 0.05, 0.06, PAL.coralStone);
      return true;
    }
    case "history-05": { // 雄鎮北門（紅磚拱門關口＋雄鎮北門匾額＋兵房）
      plinth(g, 1.48, 1.06, PAL.coralStone);
      // Red brick fortress wall
      box(g, 1.36, 0.62, 0.44, PAL.brick, 0, 0.41, 0);
      // Arched gateway
      box(g, 0.34, 0.36, 0.48, PAL.charcoal, 0, 0.28, 0);
      tor(g, 0.17, 0.04, PAL.brickLight, 0, 0.44, 0.22, { arc: Math.PI });
      // White framed 雄鎮北門 plaque
      box(g, 0.36, 0.12, 0.045, PAL.ivory, 0, 0.62, 0.23);
      box(g, 0.3, 0.06, 0.05, PAL.charcoal, 0, 0.62, 0.235);
      // Brick stepped crenellations
      for (let i = -5; i <= 5; i++) {
        box(g, 0.09, 0.13, 0.1, PAL.brickLight, i * 0.12, 0.78, 0.17);
      }
      // Flanking barracks cottage on right
      box(g, 0.42, 0.28, 0.32, PAL.sand, 0.46, 0.24, -0.3);
      jpRoof(g, 0.44, 0.34, 0.14, PAL.brickDark, 0.38, -0.3, 0.46);
      return true;
    }
    case "history-06": { // 旗後天后宮（三開間雙燕尾飛脊彩繪媽祖廟）
      plinth(g, 1.48, 1.12, PAL.sand);
      steps(g, 0.56, 3, 0.1, 0.36, 0.04, 0.06, PAL.washedStone);
      // Main vermilion hall + side wings
      box(g, 1.16, 0.5, 0.58, PAL.vermilion, 0, 0.35, -0.05);
      // Dragon pillars (龍柱) at entrance
      for (const sx of [-0.38, -0.15, 0.15, 0.38]) {
        cyl(g, 0.038, 0.042, 0.5, PAL.gold, sx, 0.35, 0.27, { seg: 8 });
      }
      // 3-bay double-tier ornate swallowtail roof (三川殿重簷燕尾)
      curvedRoof(g, 1.24, 0.66, 0.26, PAL.terracotta, 0.6, PAL.gold, -0.04);
      curvedRoof(g, 0.72, 0.48, 0.24, PAL.vermilion, 0.88, PAL.goldBright, -0.04);
      // Courtyard golden incense burner (天公爐)
      cyl(g, 0.09, 0.07, 0.14, PAL.gold, 0, 0.18, 0.42, { seg: 10 });
      return true;
    }
    case "history-07": { // 旗後燈塔（純白八角燈塔＋黑頂紅框燈室＋白色官邸）
      plinth(g, 1.4, 1.05, "#789E6A");
      // White lighthouse keeper's office wing
      box(g, 0.66, 0.38, 0.54, PAL.ivory, -0.28, 0.29, 0);
      jpRoof(g, 0.68, 0.56, 0.16, PAL.terracotta, 0.48, 0, -0.28);
      windowRow(g, 2, 0.32, 0.1, 0.14, 0.3, 0.28, PAL.glassDark, PAL.ivory);
      // Iconic pure white octagonal tower
      cyl(g, 0.2, 0.26, 1.38, PAL.ivory, 0.28, 0.79, 0, { seg: 8 });
      // Observation gallery balcony
      cyl(g, 0.29, 0.27, 0.07, PAL.steelLight, 0.28, 1.5, 0, { seg: 12 });
      // Glass lantern room + black dome cap
      cyl(g, 0.16, 0.16, 0.24, PAL.amberGlow, 0.28, 1.65, 0, { seg: 10 });
      cone(g, 0.2, 0.2, PAL.charcoal, 0.28, 1.87, 0, { seg: 10 });
      sph(g, 0.045, PAL.gold, 0.28, 1.99, 0);
      return true;
    }
    case "history-08": { // 葉宗禮墓（圓弧龜殼墓丘＋雙層曲手石牆＋墓碑）
      plinth(g, 1.45, 1.1, "#7EA66E");
      // Green grass mound dome (墓龜)
      const mound = sph(g, 0.46, "#4D9458", 0, 0.24, -0.14);
      mound.scale.set(1.15, 0.65, 0.95);
      // Curved stone embrace arms (曲手)
      tor(g, 0.54, 0.055, PAL.coralStone, 0, 0.22, -0.1, { rx: Math.PI / 2, arc: Math.PI });
      box(g, 0.09, 0.22, 0.48, PAL.coralStone, -0.52, 0.21, 0.14);
      box(g, 0.09, 0.22, 0.48, PAL.coralStone, 0.52, 0.21, 0.14);
      // Stone headstone stele (墓碑) & altar table
      box(g, 0.26, 0.42, 0.08, PAL.washedStone, 0, 0.34, 0.12);
      box(g, 0.18, 0.3, 0.09, PAL.stoneDark, 0, 0.33, 0.125);
      box(g, 0.36, 0.1, 0.16, PAL.coralStone, 0, 0.15, 0.3);
      // Stone pillar finials (望柱)
      cyl(g, 0.038, 0.042, 0.3, PAL.washedStone, -0.52, 0.3, 0.38, { seg: 8 });
      cyl(g, 0.038, 0.042, 0.3, PAL.washedStone, 0.52, 0.3, 0.38, { seg: 8 });
      return true;
    }
    case "history-09": { // 打狗公學校（日治長廊校舍＋對稱斜屋頂＋中央玄關）
      plinth(g, 1.5, 1.02, PAL.sand);
      // Long horizontal timber/brick school wing
      box(g, 1.38, 0.52, 0.54, PAL.cream, 0, 0.36, -0.02);
      box(g, 1.4, 0.16, 0.56, PAL.brick, 0, 0.18, -0.02);
      windowRow(g, 6, 1.12, 0.11, 0.22, 0.42, 0.26, PAL.glassDark, PAL.wood);
      // Central entrance portico with triangular pediment
      box(g, 0.36, 0.58, 0.22, PAL.ivory, 0, 0.39, 0.3);
      prism(g, 0.42, 0.22, 0.26, PAL.slateTile, 0, 0.68, 0.3, { ry: Math.PI / 2 });
      // Long Japanese tiled hip roof
      jpRoof(g, 1.4, 0.58, 0.3, PAL.slateTile, 0.62, -0.02);
      tree(g, -0.62, 0.34, 0.1, 0.9);
      tree(g, 0.62, 0.34, 0.1, 0.9);
      return true;
    }
    case "history-10": { // 原平和町官舍群（雙棟日式木構黑瓦官舍＋緣側）
      plinth(g, 1.5, 1.08, PAL.sand);
      // Two side-by-side traditional Japanese wooden residences (雨淋板＋黑瓦)
      for (const sx of [-0.36, 0.36]) {
        box(g, 0.62, 0.36, 0.56, PAL.wood, sx, 0.28, -0.04);
        box(g, 0.64, 0.1, 0.6, PAL.woodDark, sx, 0.15, -0.04);
        // White shoji/engawa sliding doors
        box(g, 0.44, 0.22, 0.04, PAL.ivory, sx, 0.3, 0.25);
        box(g, 0.56, 0.06, 0.16, PAL.woodLight, sx, 0.15, 0.3);
        jpRoof(g, 0.66, 0.62, 0.24, PAL.slateTile, 0.46, -0.04, sx);
      }
      // Wooden fence in front
      box(g, 1.38, 0.14, 0.04, PAL.woodDark, 0, 0.17, 0.44);
      tree(g, 0, 0.36, 0.1, 0.85, PAL.greenBright);
      return true;
    }
    case "history-11": { // 李氏古宅（閩南紅磚三合院正身＋左右護龍＋前埕）
      plinth(g, 1.52, 1.14, "#DFCFAF");
      // Main hall (正身) at back
      box(g, 1.18, 0.44, 0.38, PAL.brick, 0, 0.32, -0.28);
      box(g, 0.36, 0.36, 0.4, PAL.cream, 0, 0.32, -0.27);
      curvedRoof(g, 1.24, 0.44, 0.24, PAL.terracotta, 0.54, PAL.gold, -0.28);
      // Left & Right guardian wings (左右護龍)
      for (const sx of [-0.52, 0.52]) {
        box(g, 0.28, 0.34, 0.64, PAL.brick, sx, 0.27, 0.14);
        prism(g, 0.32, 0.18, 0.68, PAL.terracotta, sx, 0.44, 0.14, { ry: Math.PI / 2 });
      }
      // Courtyard brick wall & entrance gate
      box(g, 0.84, 0.14, 0.06, PAL.brickLight, 0, 0.17, 0.46);
      box(g, 0.22, 0.22, 0.08, PAL.charcoal, 0, 0.21, 0.46);
      return true;
    }
    case "history-12": { // 西子灣蔣介石行館（純白現代臨海別墅＋水平窗＋觀海露台）
      plinth(g, 1.48, 1.08, PAL.coralStone);
      // Lower stone/white base
      box(g, 1.26, 0.34, 0.72, PAL.ivory, 0, 0.27, -0.04);
      // Upper cantilevered modern terrace & white volume
      box(g, 1.34, 0.08, 0.82, PAL.steelLight, 0, 0.46, 0);
      box(g, 0.92, 0.38, 0.56, PAL.ivory, -0.1, 0.69, -0.08);
      // Signature horizontal ribbon windows
      box(g, 0.78, 0.16, 0.05, PAL.glassDark, -0.1, 0.7, 0.21);
      box(g, 1.06, 0.14, 0.05, PAL.glass, 0, 0.28, 0.33);
      // Flat overhanging slab roof
      box(g, 1.08, 0.07, 0.68, PAL.steel, -0.1, 0.9, -0.06);
      // Sea-view terrace railing on right
      box(g, 0.36, 0.12, 0.52, PAL.glassLight, 0.48, 0.55, 0.04, { o: 0.7 });
      return true;
    }
    case "history-13": { // 西子灣隧道（壽山洞／龍貓隧道：山丘綠蔭＋石砌拱洞＋輕軌意象）
      plinth(g, 1.48, 1.1, "#72A86A");
      // Lush Shoushan hillside green dome
      const hill = sph(g, 0.64, PAL.green, 0, 0.36, -0.08);
      hill.scale.set(1.18, 0.88, 0.85);
      // Stone tunnel portal facade
      box(g, 0.64, 0.54, 0.24, PAL.washedStone, 0, 0.37, 0.26);
      box(g, 0.36, 0.34, 0.28, PAL.charcoal, 0, 0.27, 0.26);
      tor(g, 0.18, 0.045, PAL.coralStone, 0, 0.42, 0.38, { arc: Math.PI });
      // Cute green-white rail track & trees framing Totoro tunnel
      box(g, 0.28, 0.04, 0.36, PAL.stoneDark, 0, 0.11, 0.44);
      tree(g, -0.48, 0.36, 0.1, 1.05, PAL.greenBright);
      tree(g, 0.48, 0.36, 0.1, 1.05, PAL.greenBright);
      return true;
    }
    case "history-14": { // 高雄代天宮（重簷金紅彩繪飛脊＋華麗牌樓＋石階）
      plinth(g, 1.5, 1.14, PAL.sand);
      steps(g, 0.74, 4, 0.1, 0.32, 0.04, 0.055, PAL.ivory);
      // Grand red-and-gold temple main hall
      box(g, 1.18, 0.56, 0.6, PAL.vermilion, 0, 0.42, -0.08);
      for (const sx of [-0.46, -0.2, 0.2, 0.46]) {
        cyl(g, 0.036, 0.04, 0.56, PAL.gold, sx, 0.42, 0.24, { seg: 8 });
      }
      // Double-eave richly ornamented gold-and-vermilion roofs
      curvedRoof(g, 1.28, 0.68, 0.26, PAL.vermilion, 0.7, PAL.goldBright, -0.06);
      curvedRoof(g, 0.86, 0.52, 0.26, PAL.gold, 0.98, PAL.vermilion, -0.06);
      // Two side bell/drum pavilions
      for (const sx of [-0.56, 0.56]) {
        box(g, 0.22, 0.42, 0.22, PAL.cream, sx, 0.35, 0.26);
        cone(g, 0.19, 0.18, PAL.jadeTile, sx, 0.65, 0.26, { seg: 6 });
      }
      return true;
    }
    case "history-15": { // 新濱町一丁目連棟紅磚街屋（紅磚連續圓拱＋女兒牆山頭）
      plinth(g, 1.52, 1.0, PAL.coralStone);
      // 4 continuous red-brick shophouses
      box(g, 1.38, 0.88, 0.64, PAL.brick, 0, 0.54, 0);
      arcadeRow(g, 4, 1.36, 0.38, 0.1, 0.33, PAL.brickLight, PAL.amberGlow);
      windowRow(g, 4, 1.02, 0.16, 0.22, 0.72, 0.33, PAL.cream, PAL.brickDark);
      // White decorative horizontal cornice bands & baroque parapet gables
      box(g, 1.42, 0.06, 0.68, PAL.cream, 0, 0.52, 0);
      box(g, 1.42, 0.07, 0.68, PAL.cream, 0, 0.99, 0);
      for (const sx of [-0.5, -0.17, 0.17, 0.5]) {
        cyl(g, 0.1, 0.1, 0.06, PAL.brickLight, sx, 1.06, 0.31, { rx: Math.PI / 2, seg: 10 });
      }
      return true;
    }
    case "history-16": { // 原高雄市役所（高雄市立歷史博物館：帝冠式對稱淺綠白樓身＋中央四角攢尖瓦頂）
      plinth(g, 1.52, 1.08, PAL.coralStone);
      // Symmetrical pale sage-cream modernist wings (國防色淺綠灰磁磚)
      box(g, 1.42, 0.66, 0.58, "#C7CFB8", 0, 0.43, -0.02);
      windowRow(g, 6, 1.2, 0.11, 0.22, 0.48, 0.28, PAL.glassDark, PAL.ivory);
      // Central projecting tower + Imperial Crown (帝冠式) roof
      box(g, 0.52, 0.96, 0.64, "#D5DCC8", 0, 0.58, 0.04);
      box(g, 0.34, 0.28, 0.14, PAL.charcoal, 0, 0.24, 0.35);
      // Signature Japanese glazed green-grey pyramidal crown roof on central tower + side wings
      cone(g, 0.44, 0.42, PAL.jadeTile, 0, 1.27, 0.04, { seg: 4, ry: Math.PI / 4 });
      sph(g, 0.055, PAL.gold, 0, 1.5, 0.04);
      cone(g, 0.28, 0.24, PAL.jadeTile, -0.56, 0.88, -0.02, { seg: 4, ry: Math.PI / 4 });
      cone(g, 0.28, 0.24, PAL.jadeTile, 0.56, 0.88, -0.02, { seg: 4, ry: Math.PI / 4 });
      return true;
    }
    case "history-17": { // 鹽埕町二丁目連棟街屋（洗石子騎樓＋三連棟立面）
      plinth(g, 1.5, 1.0, PAL.washedStone);
      const colors = ["#DFD5C0", "#D6C5A7", "#E5DEC9"];
      for (let i = 0; i < 3; i++) {
        const sx = (i - 1) * 0.46;
        box(g, 0.44, 0.88, 0.62, colors[i], sx, 0.54, 0);
        box(g, 0.32, 0.32, 0.05, PAL.amberGlow, sx, 0.26, 0.31);
        box(g, 0.28, 0.22, 0.05, PAL.glassDark, sx, 0.68, 0.32);
        box(g, 0.46, 0.08, 0.66, PAL.washedStone, sx, 0.99, 0);
        // Stepped Art Deco parapet
        box(g, 0.26, 0.1, 0.08, PAL.brickLight, sx, 1.06, 0.29);
      }
      return true;
    }
    case "history-18": { // 原友松醫院（經典圓弧轉角建築＋左右兩翼＋水平帶狀線腳）
      plinth(g, 1.48, 1.08, PAL.washedStone);
      // Iconic curved cylindrical corner tower
      cyl(g, 0.34, 0.34, 0.92, PAL.cream, 0, 0.56, 0.14, { seg: 16 });
      // Horizontal modernist cornice bands around corner
      cyl(g, 0.37, 0.37, 0.06, PAL.ochre, 0, 0.52, 0.14, { seg: 16 });
      cyl(g, 0.37, 0.37, 0.07, PAL.ochre, 0, 1.02, 0.14, { seg: 16 });
      // Left & Right angled street wings (補齊兩翼!)
      box(g, 0.58, 0.84, 0.36, PAL.sand, -0.44, 0.52, -0.1, { ry: 0.36 });
      box(g, 0.58, 0.84, 0.36, PAL.sand, 0.44, 0.52, -0.1, { ry: -0.36 });
      windowRow(g, 3, 0.44, 0.09, 0.18, 0.72, 0.46, PAL.glassDark);
      box(g, 0.22, 0.3, 0.06, PAL.wood, 0, 0.25, 0.47);
      return true;
    }
    case "history-19": { // 原臺灣省菸酒公賣局高雄分局（洗石子與紅磚辦公大樓＋現代垂直格柵）
      plinth(g, 1.48, 1.06, PAL.washedStone);
      box(g, 1.32, 0.96, 0.66, PAL.cream, 0, 0.58, 0);
      box(g, 1.34, 0.26, 0.68, PAL.brick, 0, 0.23, 0);
      // Rhythmic vertical sun-shading louvers (現代格柵立面)
      for (let i = -5; i <= 5; i++) {
        box(g, 0.04, 0.56, 0.08, PAL.steelLight, i * 0.11, 0.68, 0.34);
      }
      box(g, 1.24, 0.5, 0.04, PAL.glassDark, 0, 0.68, 0.31);
      box(g, 1.38, 0.08, 0.72, PAL.washedStone, 0, 1.08, 0);
      return true;
    }
    case "history-20": { // 鳳山龍山寺（三川殿繁複木雕＋雙龍柱＋金紅飛簷）
      plinth(g, 1.5, 1.14, PAL.sand);
      steps(g, 0.64, 3, 0.1, 0.36, 0.04, 0.06, PAL.washedStone);
      box(g, 1.22, 0.52, 0.58, PAL.vermilion, 0, 0.36, -0.06);
      // Ornate carved wooden facade & dragon columns
      box(g, 0.74, 0.42, 0.08, PAL.gold, 0, 0.34, 0.24);
      for (const sx of [-0.46, -0.18, 0.18, 0.46]) {
        cyl(g, 0.038, 0.042, 0.52, PAL.vermilionDark, sx, 0.36, 0.28, { seg: 8 });
      }
      // Majestic double swallowtail curved roofs
      curvedRoof(g, 1.3, 0.68, 0.28, PAL.terracotta, 0.62, PAL.goldBright, -0.04);
      curvedRoof(g, 0.78, 0.46, 0.24, PAL.vermilion, 0.9, PAL.gold, -0.04);
      // Pair of stone guardian lions in front
      box(g, 0.1, 0.16, 0.1, PAL.washedStone, -0.44, 0.18, 0.44);
      box(g, 0.1, 0.16, 0.1, PAL.washedStone, 0.44, 0.18, 0.44);
      return true;
    }
    case "history-21": { // 鳳儀書院（照壁＋三進閩南書院講堂＋燕尾紅瓦）
      plinth(g, 1.52, 1.14, PAL.sand);
      // Main lecture hall (講堂) at rear
      box(g, 1.16, 0.46, 0.42, PAL.cream, 0, 0.33, -0.26);
      box(g, 1.18, 0.16, 0.44, PAL.brick, 0, 0.18, -0.26);
      curvedRoof(g, 1.24, 0.5, 0.26, PAL.terracotta, 0.56, PAL.gold, -0.26);
      // Two side study corridors (兩廊學舍)
      for (const sx of [-0.52, 0.52]) {
        box(g, 0.24, 0.32, 0.52, PAL.cream, sx, 0.26, 0.12);
        prism(g, 0.28, 0.16, 0.56, PAL.brick, sx, 0.42, 0.12, { ry: Math.PI / 2 });
      }
      // Iconic spirit screen wall (照壁) in front
      box(g, 0.64, 0.3, 0.08, PAL.brick, 0, 0.25, 0.46);
      box(g, 0.68, 0.06, 0.12, PAL.terracotta, 0, 0.42, 0.46);
      return true;
    }
    case "history-22": { // 橋仔頭糖廠（紅磚製糖廠房＋高聳煙囪＋五分車意象）
      plinth(g, 1.52, 1.1, PAL.coralStone);
      // Red-brick factory hall with sawtooth/gable roof
      box(g, 1.06, 0.62, 0.62, PAL.brick, -0.14, 0.41, -0.06);
      jpRoof(g, 1.08, 0.66, 0.28, PAL.slateTile, 0.72, -0.06, -0.14);
      windowRow(g, 4, 0.78, 0.12, 0.24, 0.46, 0.26, PAL.glassDark, PAL.cream);
      // Tall iconic sugar factory smokestack
      cyl(g, 0.09, 0.14, 1.58, PAL.brickDark, 0.52, 0.89, -0.14, { seg: 12 });
      cyl(g, 0.11, 0.11, 0.08, PAL.ivory, 0.52, 1.52, -0.14, { seg: 12 });
      // Cute 5-fen miniature sugar train car in front
      box(g, 0.46, 0.18, 0.18, PAL.navy, 0.12, 0.19, 0.4);
      box(g, 0.14, 0.14, 0.14, PAL.gold, 0.38, 0.22, 0.4);
      return true;
    }
  }
  return false;
}
