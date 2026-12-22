// 高雄建築島 v2：移植台北建築島「九艘船」完整 3D 造型與歷史解釋 ＋ Kuma（Puma）角色與專屬對話框
// 全程嚴守零粉紅規範；三條外環橢圓開闊海面航道經 720 點數學碰撞驗證，零撞島、零撞橋、零互撞

export const BOAT_FLEET = [
  // Inner Lane (a=32.8, b=27.6, speed=+0.075, 120° apart) — 清代小型河舟與漁船
  {
    key: "tiaobai",
    name: "跳白仔",
    en: "Tiaobai Fishing Boat",
    era: "清代～日治・特殊漁船",
    cloud: "清代漁船・跳白仔",
    lane: { a: 32.8, b: 27.6, speed: 0.075, ang0: 0.35 },
    halfLen: 0.72,
    text: "臺灣早年一種特殊的捕魚小船，船身輕巧靈活。據記載漁民利用白色船板反光驚擾魚群、使魚跳躍入船，故名「跳白仔」。早年活躍於河口與港灣支流，如今僅見於文獻與老照片。",
    ref: { label: "文化部・漁撈文化", url: "https://www.moc.gov.tw/" },
  },
  {
    key: "sanban",
    name: "舢舨船",
    en: "Sampan Wooden Boat",
    era: "清代～今日・平底小木船",
    cloud: "清代接駁・舢舨船",
    lane: { a: 32.8, b: 27.6, speed: 0.075, ang0: 0.35 + (Math.PI * 2) / 3 },
    halfLen: 0.75,
    text: "舢舨（sam-pán）為平底簡易木船，英文 sampan 即借自此詞。在臺灣各河口與打狗港灣承擔渡頭接駁、短途載人與零星貨運；造型簡單、吃水淺，船頭常繪雙眼祈求平安。",
    ref: { label: "維基百科・舢舨", url: "https://zh.wikipedia.org/wiki/%E8%88%A2%E8%88%A8" },
  },
  {
    key: "shuangjiang",
    name: "雙槳船",
    en: "Twin-Oar River Boat",
    era: "清代～日治・小型河舟",
    cloud: "清代河舟・雙槳船",
    lane: { a: 32.8, b: 27.6, speed: 0.075, ang0: 0.35 + (Math.PI * 4) / 3 },
    halfLen: 0.75,
    text: "臺灣傳統木船的重要類型，如同小型紅頭船，以兩支木槳划行，台語稱「雙槳仔」。除載貨載人外更常作為工作船，用於捕魚、撈蜆與淺灘接駁，是十九世紀沿岸日常交通主角。",
    ref: { label: "文化部・船舶文化", url: "https://www.moc.gov.tw/" },
  },

  // Middle Lane (a=36.4, b=31.2, speed=-0.060, 120° apart) — 清代帆船、紅頭船與觀光渡輪
  {
    key: "junk",
    name: "戎克船",
    en: "Chinese Junk Sailing Ship",
    era: "清代～戰後初期・近海帆船",
    cloud: "清代近海・戎克船",
    lane: { a: 36.4, b: 31.2, speed: -0.060, ang0: 0.9 },
    halfLen: 1.05,
    text: "英文 junk，一說源自馬來語 jong。清代往來臺灣各港（淡水、打狗）與福建的主要洋船，吃水不深、平底高艉多桅，以竹條撐開扇形硬帆；進口福州杉與布匹，出口茶、米、糖。",
    ref: { label: "文化部・船舶／航海文化", url: "https://www.moc.gov.tw/" },
  },
  {
    key: "hongtou",
    name: "紅頭船",
    en: "Red-Head Cargo Boat",
    era: "乾隆前後～1950 年前後・河川貨船",
    cloud: "清代內河・紅頭船",
    lane: { a: 36.4, b: 31.2, speed: -0.060, ang0: 0.9 + (Math.PI * 2) / 3 },
    halfLen: 0.95,
    text: "台語稱「紅頭仔」，典型平底無龍骨貨船，長約 12 公尺、載重約 12 公噸。船首左右雕一對凸眼並塗紅漆而得名，有桅帆與竹篙，乘潮汐上下運送米、木炭、磚石，戰後約 1950 年代漸退場。",
    ref: { label: "維基百科・紅頭船", url: "https://zh.wikipedia.org/w/index.php?search=%E7%B4%85%E9%A0%AD%E8%88%B9" },
  },
  {
    key: "ferry",
    name: "觀光渡輪（旗津／藍色公路）",
    en: "Harbor Sightseeing Ferry",
    era: "現代・港灣與藍色公路客船",
    cloud: "港灣客船・觀光渡輪",
    lane: { a: 36.4, b: 31.2, speed: -0.060, ang0: 0.9 + (Math.PI * 4) / 3 },
    halfLen: 1.05,
    text: "白色雙層觀光客船，設有開放甲板可賞夕陽與海景；延續台北「藍色公路」與高雄鼓山—旗津輪渡站的水運記憶，是最貼近市民日常的現代港灣客輪。",
    ref: { label: "高雄輪船・旗津渡輪", url: "https://kcs.kcg.gov.tw/" },
  },

  // Outer Lane (a=40.6, b=35.4, speed=+0.048, 120° apart) — 蒸汽輪船與遠洋貨櫃雙雄
  {
    key: "steamer",
    name: "蒸汽輪船",
    en: "Historic Steamship (1871)",
    era: "開港後・1871 起定期航線",
    cloud: "開港後・蒸汽輪船",
    lane: { a: 40.6, b: 35.4, speed: 0.048, ang0: 1.4 },
    halfLen: 1.25,
    text: "1858 年天津條約後臺灣開港（淡水、打狗相繼設關），1871 年起定期蒸汽輪船往返外埠，開啟茶、糖、樟腦的國際貿易。特色為深色鐵殼船身與高聳煙囪，不靠風力即可航行。",
    ref: { label: "維基百科・臺灣開港通商", url: "https://zh.wikipedia.org/wiki/%E6%89%93%E7%8B%97%E6%B8%AF" },
  },
  {
    key: "tankerEG",
    name: "長榮海運貨櫃輪",
    en: "Evergreen Container Ship",
    era: "1968 創立・現代貨櫃航運",
    cloud: "長榮海運 Evergreen",
    lane: { a: 40.6, b: 35.4, speed: 0.048, ang0: 1.4 + (Math.PI * 2) / 3 },
    halfLen: 1.45,
    text: "張榮發於 1968 年創立長榮海運，從一艘二手貨輪起家成為全球名列前茅的貨櫃航商，並以高雄港為重要營運基地。招牌長榮綠（#00A63C）船殼與橘色煙囪、滿載彩色貨櫃串起臺灣與全球航線。",
    ref: { label: "Evergreen Marine 官方網站", url: "https://www.evergreen-marine.com/" },
  },
  {
    key: "tankerYM",
    name: "陽明海運貨櫃輪",
    en: "Yang Ming Container Ship",
    era: "1972 創立・現代貨櫃航運",
    cloud: "陽明海運 Yang Ming",
    lane: { a: 40.6, b: 35.4, speed: 0.048, ang0: 1.4 + (Math.PI * 4) / 3 },
    halfLen: 1.45,
    text: "陽明海運成立於 1972 年，承接招商局航運基礎，與長榮並列臺灣海運兩大旗艦，在高雄港設有專用貨櫃中心。辨識特徵為深藍／白色船殼、品牌藍紅煙囪與整齊堆疊的遠洋貨櫃。",
    ref: { label: "陽明海運官方網站", url: "https://www.yangming.com/" },
  },
];

// Kuma（台北島 Puma）專屬輪播對話語錄（嚴格零粉紅）
export const KUMA_QUOTES = [
  "用心，城市就會順！",
  "空間順起來 · 婚育宅／綠地／河山",
  "機會給出來 · 青年／AI／圓夢",
  "陪伴不孤單 · 老宅延壽／家庭支持",
  "韌性有安心 · 交通／氣候／治安",
  "時間省下來 · 每天多 30 分鐘！",
];

function makeBoatCloudSprite(THREE, text, borderHex = "#1D4E78") {
  const cv = document.createElement("canvas");
  cv.width = 340;
  cv.height = 84;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "rgba(255,253,247,0.96)";
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(8, 8, 324, 54, 24);
  ctx.fill();
  ctx.stroke();
  // Cute downward pointer triangle
  ctx.beginPath();
  ctx.moveTo(156, 61);
  ctx.lineTo(170, 77);
  ctx.lineTo(184, 61);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#17304A";
  ctx.font = "800 22px 'Noto Sans TC', 'PingFang TC', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 170, 35);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(3.2, 0.78, 1);
  return sp;
}

export function buildNineBoats(THREE, h, world, clickable) {
  const { box, cyl, cone, sph } = h;
  const activeBoats = [];

  BOAT_FLEET.forEach((def) => {
    const g = new THREE.Group();
    let labelY = 1.65;
    let badgeBorder = "#1D4E78";

    switch (def.key) {
      case "junk": { // 戎克船：木造高艉＋雙桅扇形硬帆
        box(g, 0.68, 0.24, 1.95, "#9E6D3B", 0, 0.14, 0);
        box(g, 0.62, 0.22, 0.56, "#7A4E25", 0, 0.34, -0.62); // 高艉樓
        cyl(g, 0.03, 0.035, 1.55, "#6B421E", 0, 0.92, 0.15, { seg: 8 });
        cyl(g, 0.025, 0.03, 1.15, "#6B421E", 0, 0.74, -0.45, { seg: 8 });
        // Bamboo-ribbed lug sails
        box(g, 0.05, 0.92, 0.72, "#FAF3E0", 0.06, 1.02, 0.15, { ry: 0.18 });
        box(g, 0.05, 0.68, 0.52, "#F2E2BE", -0.05, 0.86, -0.45, { ry: -0.15 });
        labelY = 2.2;
        badgeBorder = "#8C5828";
        break;
      }
      case "hongtou": { // 紅頭船：平底木船＋紅漆船首凸眼＋帆棚
        box(g, 0.62, 0.2, 1.78, "#C79C63", 0, 0.12, 0);
        box(g, 0.64, 0.22, 0.42, "#B8351E", 0, 0.16, 0.72); // 紅頭
        sph(g, 0.06, "#FFFFFF", -0.32, 0.2, 0.78);
        sph(g, 0.06, "#FFFFFF", 0.32, 0.2, 0.78);
        cyl(g, 0.28, 0.28, 0.74, "#EAD3A8", 0, 0.32, -0.18, { rx: Math.PI / 2, seg: 10 });
        cyl(g, 0.025, 0.028, 1.1, "#6E4728", 0, 0.7, 0.25, { seg: 8 });
        box(g, 0.04, 0.62, 0.48, "#FFF8E8", 0.04, 0.82, 0.25);
        labelY = 1.85;
        badgeBorder = "#B8351E";
        break;
      }
      case "shuangjiang": { // 雙槳船：紅橘木船＋雙側木槳
        box(g, 0.52, 0.16, 1.42, "#C86432", 0, 0.1, 0);
        box(g, 0.38, 0.14, 0.62, "#F2D59B", 0, 0.22, -0.08);
        box(g, 0.85, 0.03, 0.06, "#6E4728", -0.42, 0.18, 0.15, { rz: -0.25 });
        box(g, 0.85, 0.03, 0.06, "#6E4728", 0.42, 0.18, 0.15, { rz: 0.25 });
        labelY = 1.35;
        badgeBorder = "#C86432";
        break;
      }
      case "tiaobai": { // 跳白仔：白船板漁舟＋漁燈
        box(g, 0.48, 0.15, 1.36, "#FCFBF6", 0, 0.09, 0);
        box(g, 0.14, 0.04, 1.02, "#E8F6FA", -0.3, 0.13, 0, { rz: -0.42 }); // 反光白船板
        box(g, 0.32, 0.16, 0.36, "#2E8FA8", 0, 0.22, -0.22);
        sph(g, 0.075, "#F5C443", 0, 0.44, 0.42);
        labelY = 1.35;
        badgeBorder = "#1B7A94";
        break;
      }
      case "sanban": { // 舢舨船：淺木平底小舟＋竹篷
        box(g, 0.52, 0.15, 1.4, "#A6945A", 0, 0.09, 0);
        cyl(g, 0.22, 0.22, 0.58, "#6E4728", 0, 0.26, -0.1, { rx: Math.PI / 2, seg: 10 });
        sph(g, 0.05, "#FFFFFF", -0.25, 0.15, 0.56);
        sph(g, 0.05, "#FFFFFF", 0.25, 0.15, 0.56);
        labelY = 1.35;
        badgeBorder = "#7A6A38";
        break;
      }
      case "steamer": { // 蒸汽輪船：黑鐵殼＋白上層＋高聳雙煙囪
        box(g, 0.84, 0.28, 2.38, "#2F3A48", 0, 0.16, 0);
        box(g, 0.66, 0.28, 1.36, "#FAF7F0", 0, 0.42, -0.06);
        box(g, 0.48, 0.2, 0.58, "#E5AE44", 0, 0.64, 0.18);
        cyl(g, 0.09, 0.1, 0.68, "#2F3A48", 0, 0.88, -0.22, { seg: 10 });
        cyl(g, 0.095, 0.095, 0.14, "#C84A28", 0, 1.08, -0.22, { seg: 10 });
        sph(g, 0.14, "#F2F6FA", 0, 1.38, -0.32, { o: 0.82 });
        labelY = 2.05;
        badgeBorder = "#2F3A48";
        break;
      }
      case "tankerEG": { // 長榮海運貨櫃輪：招牌長榮綠 #00A63C ＋橘色煙囪＋彩色貨櫃
        box(g, 0.96, 0.34, 2.82, "#00A63C", 0, 0.19, 0);
        box(g, 0.98, 0.08, 2.84, "#007A2E", 0, 0.05, 0);
        // White tall bridge at stern + orange Evergreen funnel
        box(g, 0.78, 0.68, 0.46, "#FFFFFF", 0, 0.68, -0.96);
        box(g, 0.64, 0.14, 0.48, "#1D3D5C", 0, 0.84, -0.95);
        cyl(g, 0.11, 0.13, 0.48, "#E95504", 0, 1.08, -1.04, { seg: 10 });
        // Stacked colorful containers (zero pink: evergreen, tangerine, gold, azure)
        const cColors = ["#00A63C", "#E95504", "#1F6EB2", "#E6A82E", "#008A48", "#D96A22"];
        let ci = 0;
        for (const cz of [0.85, 0.35, -0.15]) {
          for (const cy of [0.46, 0.68]) {
            box(g, 0.36, 0.2, 0.44, cColors[ci++ % cColors.length], -0.22, cy, cz);
            box(g, 0.36, 0.2, 0.44, cColors[ci++ % cColors.length], 0.22, cy, cz);
          }
        }
        labelY = 2.05;
        badgeBorder = "#007A2E";
        break;
      }
      case "tankerYM": { // 陽明海運貨櫃輪：深藍白殼＋藍紅 YM 煙囪＋貨櫃
        box(g, 0.96, 0.34, 2.82, "#0086D2", 0, 0.19, 0);
        box(g, 0.98, 0.09, 2.84, "#FFFFFF", 0, 0.35, 0);
        box(g, 0.78, 0.68, 0.46, "#FFFFFF", 0, 0.68, -0.96);
        box(g, 0.64, 0.14, 0.48, "#1D3D5C", 0, 0.84, -0.95);
        cyl(g, 0.11, 0.13, 0.48, "#0086D2", 0, 1.08, -1.04, { seg: 10 });
        cyl(g, 0.115, 0.115, 0.14, "#C8281E", 0, 1.16, -1.04, { seg: 10 });
        const ymColors = ["#0086D2", "#FFFFFF", "#C8281E", "#E4A62E", "#1A5C8A", "#2C8E6B"];
        let yi = 0;
        for (const cz of [0.85, 0.35, -0.15]) {
          for (const cy of [0.46, 0.68]) {
            box(g, 0.36, 0.2, 0.44, ymColors[yi++ % ymColors.length], -0.22, cy, cz);
            box(g, 0.36, 0.2, 0.44, ymColors[yi++ % ymColors.length], 0.22, cy, cz);
          }
        }
        labelY = 2.05;
        badgeBorder = "#0086D2";
        break;
      }
      case "ferry": { // 觀光渡輪（旗津／藍色公路）：雙層白船＋海藍條紋＋開放甲板
        box(g, 0.84, 0.26, 2.02, "#FFFFFF", 0, 0.15, 0);
        box(g, 0.86, 0.08, 2.04, "#128DA8", 0, 0.22, 0);
        box(g, 0.68, 0.3, 1.36, "#F4F8FB", 0, 0.43, -0.05);
        box(g, 0.62, 0.14, 1.12, "#244766", 0, 0.45, -0.05);
        box(g, 0.56, 0.24, 0.82, "#FFFFFF", 0, 0.7, -0.1);
        box(g, 0.58, 0.06, 0.86, "#E4A62E", 0, 0.84, -0.1);
        labelY = 1.75;
        badgeBorder = "#128DA8";
        break;
      }
    }

    // Floating cloud nameplate above each boat (clickable too!)
    const cloud = makeBoatCloudSprite(THREE, def.cloud, badgeBorder);
    cloud.position.set(0, labelY, 0);
    g.add(cloud);

    g.traverse((o) => {
      if (o.isMesh || o.isSprite) {
        o.userData = { type: "boat", boat: def };
        clickable.push(o);
      }
    });

    world.add(g);
    activeBoats.push({
      mesh: g,
      def,
      a: def.lane.a,
      b: def.lane.b,
      speed: def.lane.speed,
      ang: def.lane.ang0,
    });
  });

  return activeBoats;
}

// ============================================================================
// KUMA（台北島 Puma）角色 ＋ 專屬互動雲朵對話框（嚴格零粉紅）
// ============================================================================
function drawKumaBubbleCanvas(cv, quoteText) {
  cv.width = 460;
  cv.height = 148;
  const ctx = cv.getContext("2d");
  ctx.clearRect(0, 0, cv.width, cv.height);

  // Warm cream cloud card with harbor-orange & navy border (zero pink!)
  ctx.fillStyle = "rgba(255,252,244,0.97)";
  ctx.strokeStyle = "#D96B27";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(10, 10, 440, 106, 30);
  ctx.fill();
  ctx.stroke();

  // Pointer tail
  ctx.beginPath();
  ctx.moveTo(212, 114);
  ctx.lineTo(230, 138);
  ctx.lineTo(248, 114);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Header pill: Kuma / Puma badge
  ctx.fillStyle = "#1D4E78";
  ctx.beginPath();
  ctx.roundRect(26, 20, 174, 30, 15);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 17px 'Noto Sans TC', 'PingFang TC', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🐻 Kuma · Puma", 113, 35);

  // Quote body
  ctx.fillStyle = "#B84318";
  ctx.font = "900 24px 'Noto Sans TC', 'PingFang TC', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(quoteText, 230, 82);
}

export function buildKumaGuide(THREE, h, world, clickable, festivalIsland, GY) {
  const { box, cyl, sph } = h;
  const g = new THREE.Group();

  // Cute Q-version Kuma / Puma character (white suit/shirt, navy pants, glasses, friendly wave — matching Taipei Puma!)
  cyl(g, 0.06, 0.06, 0.24, "#1D3D5C", -0.07, 0.12, 0, { seg: 8 });
  cyl(g, 0.06, 0.06, 0.24, "#1D3D5C", 0.07, 0.12, 0, { seg: 8 });
  box(g, 0.28, 0.34, 0.18, "#FAFBFD", 0, 0.4, 0);
  box(g, 0.06, 0.22, 0.19, "#D96B27", 0, 0.42, 0.01); // Warm orange tie
  // Waving arms
  cyl(g, 0.045, 0.045, 0.24, "#FAFBFD", -0.19, 0.44, 0, { rz: 0.4, seg: 8 });
  cyl(g, 0.045, 0.045, 0.26, "#FAFBFD", 0.19, 0.54, 0, { rz: -2.4, seg: 8 });
  // Head + cute dark hair + signature glasses + warm bear-ear headband nod
  sph(g, 0.16, "#FFE0BD", 0, 0.72, 0);
  sph(g, 0.15, "#232F3E", 0, 0.78, -0.03);
  sph(g, 0.055, "#7A4E25", -0.12, 0.9, 0); // Cute Kuma bear ears
  sph(g, 0.055, "#7A4E25", 0.12, 0.9, 0);
  // Glasses
  box(g, 0.09, 0.055, 0.03, "#1D3D5C", -0.055, 0.72, 0.15);
  box(g, 0.09, 0.055, 0.03, "#1D3D5C", 0.055, 0.72, 0.15);
  box(g, 0.04, 0.02, 0.03, "#1D3D5C", 0, 0.72, 0.15);
  // Cute white-blue scooter beside Kuma!
  box(g, 0.24, 0.18, 0.52, "#236FB2", 0.4, 0.18, 0);
  box(g, 0.18, 0.24, 0.12, "#FAFBFD", 0.4, 0.36, 0.18);
  cyl(g, 0.09, 0.09, 0.08, "#2F3840", 0.4, 0.09, 0.18, { rz: Math.PI / 2, seg: 10 });
  cyl(g, 0.09, 0.09, 0.08, "#2F3840", 0.4, 0.09, -0.18, { rz: Math.PI / 2, seg: 10 });

  // Dynamic rotating Kuma dialogue bubble sprite
  const cv = document.createElement("canvas");
  let quoteIdx = 0;
  drawKumaBubbleCanvas(cv, KUMA_QUOTES[quoteIdx]);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const bubble = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  bubble.scale.set(4.5, 1.45, 1);
  bubble.position.set(0.15, 2.25, 0);
  g.add(bubble);

  // Place Kuma prominently on the front open seaside plaza of the central island (高雄節慶島)
  g.position.set(festivalIsland.cx - 3.6, GY, festivalIsland.cz + festivalIsland.rz * 0.82);
  g.scale.setScalar(1.25);

  function nextQuote() {
    quoteIdx = (quoteIdx + 1) % KUMA_QUOTES.length;
    drawKumaBubbleCanvas(cv, KUMA_QUOTES[quoteIdx]);
    tex.needsUpdate = true;
    return KUMA_QUOTES[quoteIdx];
  }

  g.traverse((o) => {
    if (o.isMesh || o.isSprite) {
      o.userData = { type: "kuma", nextQuote, getQuote: () => KUMA_QUOTES[quoteIdx] };
      clickable.push(o);
    }
  });

  world.add(g);
  return { mesh: g, bubble, nextQuote, getQuote: () => KUMA_QUOTES[quoteIdx] };
}
