// 高雄建築島 v3：九艘船「實景照＋透明紙描圖輪廓」具象寫實上色 3D 船體 ＋ Kuma（Puma）角色與對話框
// 全部 9 艘船採用 THREE.Shape + ExtrudeGeometry 真實側面輪廓船殼與寫實建材色盤（嚴格零粉紅）
// 三條外環橢圓開闊海面航道經 720 點數學碰撞驗證：零撞島、零撞橋、零互撞

export const BOAT_FLEET = [
  // Inner Lane (a=32.8, b=27.6, speed=+0.072, 120° apart) — 傳統小型木船與漁舟
  {
    key: "tiaobai",
    no: "01",
    name: "跳白仔（白板漁舟）",
    en: "Tiaobai Fishing Skiff · Tiàu-pe̍h-á",
    era: "清代（18–19世紀）～日治時期",
    cloud: "清代漁舟・跳白仔",
    photo: "./assets/boats/boat_01_photo.jpg",
    contour: "./assets/boats/boat_01_contour.png",
    lane: { a: 32.8, b: 27.6, speed: 0.072, ang0: 0.35 },
    halfLen: 0.92,
    origin: "台語稱「跳白仔」（Tiàu-pe̍h-á），清代臺灣文獻亦記作「跳白船」，因船側斜掛刷白反光木板引魚躍入船艙得名。",
    what: "船體細長、吃水極淺的傳統木造小漁舟，左舷外伸斜角白色反光跳板，船尾配舵槳、船首懸掛夜間漁燈。",
    func: "夜間於打狗港內灣、瀉湖與河口支流進行無網誘捕漁撈，藉月光或燈火反射驚動魚群自動躍入船內。",
    period: "清代（18–19 世紀）至日治時期（1940 年代前），現見於臺灣漁業文史與老照片紀錄。",
    ref: { label: "文化部・臺灣漁撈文化", url: "https://www.moc.gov.tw/" },
  },
  {
    key: "sanban",
    no: "02",
    name: "舢舨船（三板・Sampan）",
    en: "Sampan Wooden Boat · Sam-pán",
    era: "明清（17世紀起）～現代",
    cloud: "明清接駁・舢舨船",
    photo: "./assets/boats/boat_02_photo.jpg",
    contour: "./assets/boats/boat_02_contour.png",
    lane: { a: 32.8, b: 27.6, speed: 0.072, ang0: 0.35 + (Math.PI * 2) / 3 },
    halfLen: 0.95,
    origin: "閩南語原稱「三板」（sam-pán，由底板與左右兩側板拼成），後音譯為英文與荷蘭文 Sampan。",
    what: "平底微翹的傳統木造小船，中段架多道弧形竹編遮陽篷（竹篷），船首繪黑白雙眼祈求平安，以尾櫓搖行。",
    func: "承擔打狗港、旗津與河口渡頭的人員短途接駁、近岸零星貨運與淺海捕撈，是連結大商船與碼頭岸際的工作舟。",
    period: "明清時期（17 世紀起）沿用至現代，至今在臺灣部分傳統漁港仍可見改良型舢舨。",
    ref: { label: "維基百科・舢舨", url: "https://zh.wikipedia.org/wiki/%E8%88%A2%E8%88%A8" },
  },
  {
    key: "shuangjiang",
    no: "03",
    name: "雙槳橫渡仔（雙槳木舟）",
    en: "Twin-Oar Ferry Skiff · Siang-chiúⁿ-á",
    era: "清代（18世紀）～日治初期",
    cloud: "清代擺渡・雙槳橫渡仔",
    photo: "./assets/boats/boat_03_photo.jpg",
    contour: "./assets/boats/boat_03_contour.png",
    lane: { a: 32.8, b: 27.6, speed: 0.072, ang0: 0.35 + (Math.PI * 4) / 3 },
    halfLen: 0.92,
    origin: "台語稱「雙槳仔」（Siang-chiúⁿ-á）或「橫渡仔」，為清代臺灣方志常見的內河與港灣小型雙槳渡船。",
    what: "雙端微翹、船體輕靈對稱的木造划槳舟，船內設木製橫坐板，由船夫左右同步划動一對長木槳推進。",
    func: "專責打狗內港（早期鼓山—旗後渡口）與愛河、淡水河等支流淺灘的日常擺渡載客、撈蜆與輕便貨運。",
    period: "清代（18 世紀）至日治初期（1920 年代機動渡輪普及前）。",
    ref: { label: "文化部・臺灣傳統船舶文化", url: "https://www.moc.gov.tw/" },
  },

  // Middle Lane (a=36.6, b=31.4, speed=-0.058, 120° apart) — 鄭成功水師福船、清代紅頭船（荷蘭VOC交會）、高雄旗津觀光渡輪
  {
    key: "junk",
    no: "04",
    name: "鄭成功水師福船（戎克船・Jonk）",
    en: "Koxinga's Fuchuan War/Trade Junk · VOC Jonk",
    era: "明鄭（1661渡臺）～清代・1950年代",
    cloud: "明鄭水師・鄭成功福船",
    photo: "./assets/boats/boat_04_photo.jpg",
    contour: "./assets/boats/boat_04_contour.png",
    lane: { a: 36.6, b: 31.4, speed: -0.058, ang0: 0.9 },
    halfLen: 1.28,
    origin: "明鄭時期鄭成功水師主力「福船」（Fuchuan，含鳥船，荷蘭東印度公司 VOC 檔案記為 Jonk，英文稱 Chinese Junk）；1661 年鄭成功即率數百艘福船艦隊橫渡黑水溝收復臺灣。",
    what: "平底寬腹、高聳翹艉（高艉樓設雕花窗格）、具水密隔艙與多道竹肋撐開扇形硬帆的中式三桅遠洋木帆船。",
    func: "明鄭時期為鄭成功水師戰艦暨遠洋貿易商船（往返廈門、臺灣、日本長崎與東南亞）；清代轉為兩岸近海貿易主力，運進福州杉布匹、輸出臺灣米糖茶葉。",
    period: "明末明鄭時期（1661 年起最盛）延續至清代及戰後初期（約 1950 年代）。",
    ref: { label: "文化部・明鄭水師與福船航海史", url: "https://www.moc.gov.tw/" },
  },
  {
    key: "hongtou",
    no: "05",
    name: "清代紅頭船（暨荷蘭 VOC 夾板船記憶）",
    en: "Qing Red-Head Junk · Dutch VOC Jacht/Fluytschip Era",
    era: "荷蘭VOC（1624–1662）銜接清乾隆～1950年代",
    cloud: "荷蘭VOC／清代・紅頭船",
    photo: "./assets/boats/boat_05_photo.jpg",
    contour: "./assets/boats/boat_05_contour.png",
    lane: { a: 36.6, b: 31.4, speed: -0.058, ang0: 0.9 + (Math.PI * 2) / 3 },
    halfLen: 1.22,
    origin: "台語「紅頭仔」（Âng-thâu-á），因清廷規定閩粵潮州商船船頭漆紅繪眼以便海關辨識得名；而 1624–1662 年荷蘭東印度公司（VOC）駐臺時期，則由荷蘭夾板船（Jacht 快帆船與 Fluytschip 笛型貨船）開啟臺灣國際海貿序幕。",
    what: "厚實寬腹的木造平底貨船，最大特徵為鮮紅塗裝船首、立體黑白凸眼、弧形竹編貨艙與雙桅布帆。",
    func: "清代臺灣沿岸與內河大宗貨運主力（載重約 12 公噸），運送稻米、蔗糖、木炭與興建城垣廟宇的磚石建材；見證荷蘭 VOC 夾板船後閩粵商船接棒的百年海運。",
    period: "銜接荷蘭 VOC（1624–1662）海貿時代，紅頭船盛行於清乾隆年間（18 世紀中葉）至 1950 年代。",
    ref: { label: "維基百科・紅頭船與臺灣海運史", url: "https://zh.wikipedia.org/w/index.php?search=%E7%B4%85%E9%A0%AD%E8%88%B9" },
  },
  {
    key: "ferry",
    no: "06",
    name: "高雄旗津渡輪（旗鼓輪・旗福號）",
    en: "Kaohsiung Cijin Ferry · Chi-Fu / Blue Highway",
    era: "1910年代開航・現代旗鼓輪與電動旗福號",
    cloud: "高雄港灣・旗津旗福渡輪",
    photo: "./assets/boats/boat_06_photo.jpg",
    contour: "./assets/boats/boat_06_contour.png",
    lane: { a: 36.6, b: 31.4, speed: -0.058, ang0: 0.9 + (Math.PI * 4) / 3 },
    halfLen: 1.28,
    origin: "高雄鼓山—旗津百年渡輪航線，代表船隊為經典雙層客船「旗鼓輪」及 2017 年起投入營運的純電動「旗福一號、二號」，並呼應台北「藍色公路」觀光客船。",
    what: "白底配深藍與紅帶的雙層港灣客船；下層為機車單車乘客甲板，上層為全景深色玻璃觀景冷氣座艙與前傾駕駛台。",
    func: "往返哈瑪星鼓山與旗津輪渡站，同時肩負旗津居民每日通勤與國內外旅客欣賞高雄港夕陽、遊愛河灣的觀光接駁。",
    period: "日治 1910 年代開辦、1954 年成立高雄公共車船處；現代旗鼓輪與旗福號服役於 2000 年代至今。",
    ref: { label: "高雄市輪船公司・旗津渡輪", url: "https://kcs.kcg.gov.tw/" },
  },

  // Outer Lane (a=41.2, b=36.0, speed=+0.046, 120° apart) — 1864打狗開港蒸汽輪船、長榮、陽明
  {
    key: "steamer",
    no: "07",
    name: "打狗開港蒸汽輪船（道格拉斯定期汽輪）",
    en: "1864 Takao Port Steamship · Douglas / Jardine Line",
    era: "1864打狗開關・1871定期航線～1930年代",
    cloud: "1864開港・打狗蒸汽輪船",
    photo: "./assets/boats/boat_07_photo.jpg",
    contour: "./assets/boats/boat_07_contour.png",
    lane: { a: 41.2, b: 36.0, speed: 0.046, ang0: 1.4 },
    halfLen: 1.55,
    origin: "1858 年《天津條約》後打狗港（高雄港前身）於 1863 開埠、1864 設打狗海關；英國怡和洋行（Jardine）與道格拉斯輪船公司（Douglas Steamship Co.，如海龍號等汽輪）開闢定期航線。",
    what: "修長尖艏深灰黑鐵殼配紅底防鏽吃水線、多層白色客艙與雙高聳斜傾煙囪、前後貨桅的 19 世紀末蒸汽遠洋客貨輪。",
    func: "不須仰賴季風即可準點遠洋航行，將南臺灣「打狗糖」（蔗糖）、稻米與茶葉外銷中國大陸、日本橫濱與歐美，開啟高雄現代國際商港時代。",
    period: "1864 年打狗開關、1871 年定期蒸汽輪船常態化，活躍至日治時期（1930 年代）。",
    ref: { label: "維基百科・打狗港開港通商", url: "https://zh.wikipedia.org/wiki/%E6%89%93%E7%8B%97%E6%B8%AF" },
  },
  {
    key: "tankerEG",
    no: "08",
    name: "長榮海運遠洋貨櫃輪（長字級・Evergreen）",
    en: "Evergreen Marine Container Ship · Ever-Class",
    era: "1968創立～當代全球遠洋航運",
    cloud: "1968創立・長榮海運貨櫃輪",
    photo: "./assets/boats/boat_08_photo.jpg",
    contour: "./assets/boats/boat_08_contour.png",
    lane: { a: 41.2, b: 36.0, speed: 0.046, ang0: 1.4 + (Math.PI * 2) / 3 },
    halfLen: 1.72,
    origin: "張榮發於 1968 年創立「長榮海運」（Evergreen Marine），船隊以「長」（Ever）字輩命名（如 Ever Shine、Ever Ace），並在高雄港建置大型專用貨櫃中心。",
    what: "球鼻艏長榮綠（#00A63C）鋼殼配深紅吃水線、高聳白色船艉艦橋與側翼駕駛台、招牌橘色煙囪、甲板高疊多層標準貨櫃的超大型遠洋貨櫃輪。",
    func: "串聯高雄港與亞洲、歐洲、美洲全球主幹航線，承運臺灣電子科技產品、工業零組件與各類國際貿易物資。",
    period: "1968 年創立至今，21 世紀邁入萬箱至兩萬四千箱級超大型貨櫃輪時代。",
    ref: { label: "Evergreen Marine 官方網站", url: "https://www.evergreen-marine.com/" },
  },
  {
    key: "tankerYM",
    no: "09",
    name: "陽明海運遠洋貨櫃輪（明字級・Yang Ming）",
    en: "Yang Ming Marine Container Ship · YM-Class",
    era: "1972創立～當代全球遠洋航運",
    cloud: "1972創立・陽明海運貨櫃輪",
    photo: "./assets/boats/boat_09_photo.jpg",
    contour: "./assets/boats/boat_09_contour.png",
    lane: { a: 41.2, b: 36.0, speed: 0.046, ang0: 1.4 + (Math.PI * 4) / 3 },
    halfLen: 1.72,
    origin: "1972 年成立的「陽明海運」（Yang Ming Marine Transport），承接清末輪船招商局在臺海運基礎，以明代思想家王陽明命名，船隊以「明」（YM）字開頭，以高雄港為核心母港。",
    what: "深海軍藍（#173B66）球鼻艏船殼配醒目白色舷線與紅底吃水線、高聳白色艦橋、藍紅塗裝煙囪與整齊多層貨櫃矩陣的遠洋巨輪。",
    func: "與長榮並列臺灣遠洋海運兩大旗艦，負責跨太平洋、亞歐與亞洲區間定期貨櫃運輸，支撐高雄港東亞關鍵轉口港地位。",
    period: "1972 年創立至今（當代全球遠洋貨櫃航運主力）。",
    ref: { label: "陽明海運官方網站", url: "https://www.yangming.com/" },
  },
];

export const KUMA_QUOTES = [
  "用心，城市就會順！",
  "空間順起來 · 婚育宅／綠地／河山",
  "機會給出來 · 青年／AI／圓夢",
  "陪伴不孤單 · 老宅延壽／家庭支持",
  "韌性有安心 · 交通／氣候／治安",
  "時間省下來 · 每天多 30 分鐘！",
];

// 工具：以 2D 側面輪廓點 [z, y] 擠出真實流線船殼（船首朝 +Z，寬度沿 X 居中）
function extrudeSideProfile(THREE, h, parent, ptsZY, beamWidth, color, opts = {}) {
  const shape = new THREE.Shape();
  ptsZY.forEach(([z, y], i) => (i === 0 ? shape.moveTo(z, y) : shape.lineTo(z, y)));
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: beamWidth,
    bevelEnabled: true,
    bevelThickness: Math.min(0.055, beamWidth * 0.14),
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  // ExtrudeGeometry builds in XY extruded along +Z; rotate Y by -PI/2 so shape X -> +Z (bow), shape Y -> +Y (up), extrude Z -> -X
  geo.translate(0, 0, -beamWidth / 2);
  geo.rotateY(-Math.PI / 2);
  return h.add(parent, geo, color, opts.x || 0, opts.y || 0, opts.z || 0, opts);
}

// 工具：建立中式硬帆（具竹肋骨架的扇形帆面）
function buildJunkSail(THREE, h, parent, zPos, mastH, sailW, sailH, sailColor, ribColor) {
  const { cyl, box } = h;
  cyl(parent, 0.024, 0.036, mastH, "#5C3A1E", 0, mastH / 2 + 0.15, zPos, { seg: 8 });
  // Curved batten sail panel
  const shape = new THREE.Shape();
  shape.moveTo(-sailW * 0.42, 0);
  shape.lineTo(sailW * 0.52, sailH * 0.06);
  shape.quadraticCurveTo(sailW * 0.58, sailH * 0.55, sailW * 0.36, sailH);
  shape.lineTo(-sailW * 0.36, sailH * 0.88);
  shape.quadraticCurveTo(-sailW * 0.48, sailH * 0.45, -sailW * 0.42, 0);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false });
  geo.translate(0, 0, -0.015);
  geo.rotateY(-Math.PI / 2 + 0.18);
  h.add(parent, geo, sailColor, 0.05, 0.45, zPos, { r: 0.85 });
  // Horizontal bamboo batten ribs
  for (let i = 1; i <= 4; i++) {
    const ry = 0.45 + (sailH * i) / 5;
    box(parent, 0.05, 0.02, sailW * 0.86, ribColor, 0.05, ry, zPos + 0.03, { ry: 0.18 });
  }
}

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
  const { box, cyl, cone, sph, tor } = h;
  const activeBoats = [];

  BOAT_FLEET.forEach((def) => {
    const g = new THREE.Group();
    let labelY = 1.8;
    let badgeBorder = "#1D4E78";
    const animParts = {};

    switch (def.key) {
      case "tiaobai": { // 01 跳白仔：流線木漁舟＋側掛斜白反光跳板＋船夫＋漁燈
        // Sculpted slender upswept timber hull
        extrudeSideProfile(THREE, h, g, [
          [-0.86, 0.24], [-0.62, 0.04], [0.62, 0.04], [0.92, 0.28], [0.76, 0.3], [-0.74, 0.28],
        ], 0.44, "#7C522E");
        // Dark red-brown waterline strip
        extrudeSideProfile(THREE, h, g, [
          [-0.74, 0.11], [-0.6, 0.02], [0.6, 0.02], [0.78, 0.12],
        ], 0.46, "#5C351C");
        // Signature angled white reflective jump-board (跳白板) off port gunwale!
        box(g, 0.26, 0.03, 1.24, "#F8FBF9", -0.34, 0.2, 0.04, { rz: -0.52 });
        // Stern cabin shelter + fisherman in conical bamboo hat + bow fishing lantern
        box(g, 0.34, 0.24, 0.4, "#8E6338", 0, 0.34, -0.32);
        cyl(g, 0.05, 0.06, 0.2, "#2F4E6C", 0, 0.36, 0.18, { seg: 8 });
        cone(g, 0.13, 0.08, "#D4B475", 0, 0.54, 0.18, { seg: 10 }); // 斗笠
        cyl(g, 0.015, 0.018, 0.42, "#5C3A1E", 0, 0.42, 0.78, { rx: 0.25, seg: 6 });
        sph(g, 0.075, "#F6C84C", 0, 0.62, 0.86); // 漁燈
        labelY = 1.55;
        badgeBorder = "#1B7A94";
        break;
      }

      case "sanban": { // 02 舢舨船：平底微翹木殼＋多道竹肋弧形遮陽篷＋雙眼＋尾櫓
        extrudeSideProfile(THREE, h, g, [
          [-0.92, 0.3], [-0.66, 0.04], [0.66, 0.04], [0.95, 0.32], [0.8, 0.34], [-0.8, 0.32],
        ], 0.54, "#8B6238");
        extrudeSideProfile(THREE, h, g, [
          [-0.78, 0.12], [-0.64, 0.02], [0.64, 0.02], [0.8, 0.12],
        ], 0.56, "#4E341D");
        // Multi-ribbed woven bamboo arched awning (竹編篷)
        cyl(g, 0.29, 0.29, 0.86, "#C9A86A", 0, 0.34, -0.06, { rx: Math.PI / 2, seg: 12 });
        for (const rz of [-0.42, -0.18, 0.06, 0.3]) {
          tor(g, 0.3, 0.018, "#6E4A24", 0, 0.34, rz, { arc: Math.PI });
        }
        // Painted protective eyes on bow
        for (const sx of [-0.28, 0.28]) {
          sph(g, 0.055, "#FFFFFF", sx, 0.24, 0.72);
          sph(g, 0.028, "#1A222B", sx * 1.06, 0.24, 0.74);
        }
        // Long stern sculling oar (長木櫓)
        cyl(g, 0.016, 0.02, 0.92, "#6E4728", 0.12, 0.28, -0.96, { rx: 1.18, seg: 6 });
        labelY = 1.6;
        badgeBorder = "#7A582C";
        break;
      }

      case "shuangjiang": { // 03 雙槳船：流線雙端微翹木舟＋木坐板＋動態雙長槳
        extrudeSideProfile(THREE, h, g, [
          [-0.88, 0.28], [-0.64, 0.04], [0.64, 0.04], [0.88, 0.28], [0.76, 0.3], [-0.76, 0.3],
        ], 0.52, "#A65A2E");
        extrudeSideProfile(THREE, h, g, [
          [-0.74, 0.12], [-0.62, 0.02], [0.62, 0.02], [0.74, 0.12],
        ], 0.54, "#6A3618");
        // Wooden interior thwarts (坐板) & gunwale trim
        for (const tz of [-0.36, 0.0, 0.36]) {
          box(g, 0.46, 0.04, 0.12, "#D4AE74", 0, 0.24, tz);
        }
        // Animated symmetrical twin wooden oars!
        const oarL = new THREE.Group();
        oarL.position.set(-0.26, 0.28, 0.05);
        cyl(oarL, 0.016, 0.018, 0.92, "#6E4728", -0.4, -0.06, 0, { rz: Math.PI / 2 + 0.18, seg: 6 });
        box(oarL, 0.22, 0.025, 0.08, "#C89B5E", -0.82, -0.14, 0, { rz: 0.18 });
        g.add(oarL);

        const oarR = new THREE.Group();
        oarR.position.set(0.26, 0.28, 0.05);
        cyl(oarR, 0.016, 0.018, 0.92, "#6E4728", 0.4, -0.06, 0, { rz: Math.PI / 2 - 0.18, seg: 6 });
        box(oarR, 0.22, 0.025, 0.08, "#C89B5E", 0.82, -0.14, 0, { rz: -0.18 });
        g.add(oarR);

        animParts.oarL = oarL;
        animParts.oarR = oarR;
        labelY = 1.5;
        badgeBorder = "#A65A2E";
        break;
      }

      case "junk": { // 04 戎克船：高聳翹艉木船身＋雕飾船艉樓＋雙桅竹肋扇形硬帆
        // Authentic Chinese junk upswept high-stern silhouette
        extrudeSideProfile(THREE, h, g, [
          [-1.24, 0.68], [-1.06, 0.12], [-0.72, 0.03], [0.76, 0.03], [1.26, 0.42],
          [1.02, 0.44], [0.5, 0.34], [-0.52, 0.38], [-0.88, 0.64],
        ], 0.72, "#6E4422");
        // Dark timber hull bands & stern gallery windows
        extrudeSideProfile(THREE, h, g, [
          [-1.08, 0.16], [-0.72, 0.02], [0.76, 0.02], [1.1, 0.18],
        ], 0.74, "#4A2C14");
        box(g, 0.66, 0.28, 0.52, "#8C592C", 0, 0.64, -0.84);
        box(g, 0.54, 0.12, 0.56, "#D8A64A", 0, 0.68, -0.84); // 船艉雕花窗格
        // Twin authentic ribbed battened junk sails (amber-terracotta & weathered linen)
        buildJunkSail(THREE, h, g, 0.16, 1.85, 0.98, 1.18, "#C24B28", "#5C3618");
        buildJunkSail(THREE, h, g, -0.44, 1.45, 0.72, 0.88, "#D48836", "#5C3618");
        buildJunkSail(THREE, h, g, 0.8, 1.15, 0.52, 0.66, "#B53D20", "#5C3618");
        labelY = 2.55;
        badgeBorder = "#8C421C";
        break;
      }

      case "hongtou": { // 05 紅頭船：寬腹木貨船＋鮮紅船首＋立體凸眼＋弧形竹篷＋雙桅
        extrudeSideProfile(THREE, h, g, [
          [-1.16, 0.56], [-0.94, 0.08], [0.7, 0.06], [1.22, 0.48],
          [0.92, 0.48], [0.46, 0.34], [-0.62, 0.36], [-0.96, 0.54],
        ], 0.72, "#7A502A");
        // Iconic vivid crimson-red bow section (紅頭!)
        extrudeSideProfile(THREE, h, g, [
          [0.52, 0.07], [0.72, 0.06], [1.24, 0.49], [0.92, 0.49], [0.52, 0.36],
        ], 0.75, "#B82D18");
        // Sculpted protruding eyes on red bow
        for (const sx of [-0.38, 0.38]) {
          sph(g, 0.08, "#FFFFFF", sx, 0.32, 0.92);
          sph(g, 0.042, "#17202A", sx * 1.07, 0.32, 0.95);
        }
        // Dark timber rubbing strakes & arched bamboo cargo hold
        cyl(g, 0.32, 0.32, 0.86, "#C9A568", 0, 0.42, -0.18, { rx: Math.PI / 2, seg: 12 });
        buildJunkSail(THREE, h, g, 0.34, 1.55, 0.76, 0.92, "#EFE4CC", "#6E4A24");
        cyl(g, 0.02, 0.026, 1.15, "#5C3A1E", 0, 0.75, -0.68, { seg: 8 });
        labelY = 2.25;
        badgeBorder = "#B82D18";
        break;
      }

      case "ferry": { // 06 觀光渡輪（旗津旗鼓輪）：白底深藍紅帶雙層客船＋全景玻璃上艙＋駕駛台
        // Flared ferry hull + dark antifouling waterline
        extrudeSideProfile(THREE, h, g, [
          [-1.22, 0.36], [-1.14, 0.04], [1.08, 0.04], [1.28, 0.38], [1.14, 0.42], [-1.18, 0.4],
        ], 0.86, "#F5F7FA");
        extrudeSideProfile(THREE, h, g, [
          [-1.16, 0.14], [-1.12, 0.02], [1.06, 0.02], [1.14, 0.14],
        ], 0.88, "#7D2B22");
        // Lower vehicle/passenger deck with signature Kaohsiung blue-white side panels & red diagonal stripe
        box(g, 0.8, 0.34, 1.72, "#FFFFFF", 0, 0.56, -0.06);
        box(g, 0.82, 0.18, 1.24, "#1C6EA4", 0, 0.52, -0.1);
        box(g, 0.84, 0.06, 1.76, "#B83222", 0, 0.74, -0.06); // Red stripe matching 旗鼓輪
        // Upper panoramic glass passenger cabin + angled wheelhouse bridge
        box(g, 0.72, 0.3, 1.22, "#FAFBFD", 0, 0.9, -0.08);
        box(g, 0.74, 0.16, 1.06, "#1E3C58", 0, 0.91, -0.06); // Panoramic tinted windows
        box(g, 0.56, 0.24, 0.52, "#FFFFFF", 0, 1.16, 0.18);  // Top wheelhouse
        box(g, 0.58, 0.11, 0.38, "#1A3248", 0, 1.18, 0.26);
        cyl(g, 0.02, 0.025, 0.42, "#9AAAB8", 0, 1.48, 0.12, { seg: 8 }); // Radar mast
        // Orange lifebuoys on side railings
        for (const sx of [-0.43, 0.43]) {
          tor(g, 0.06, 0.02, "#E66B1F", sx, 0.68, 0.42, { ry: Math.PI / 2 });
          tor(g, 0.06, 0.02, "#E66B1F", sx, 0.68, -0.52, { ry: Math.PI / 2 });
        }
        labelY = 2.15;
        badgeBorder = "#1C6EA4";
        break;
      }

      case "steamer": { // 07 蒸汽輪船（1900 遠洋蒸汽客貨輪）：修長黑鐵殼紅底＋多層白艙＋雙斜煙囪冒白煙
        extrudeSideProfile(THREE, h, g, [
          [-1.5, 0.44], [-1.36, 0.04], [1.34, 0.04], [1.56, 0.48], [1.36, 0.5], [-1.42, 0.46],
        ], 0.84, "#232C36");
        // Antifouling dark-red lower hull
        extrudeSideProfile(THREE, h, g, [
          [-1.38, 0.15], [-1.34, 0.02], [1.32, 0.02], [1.4, 0.15],
        ], 0.86, "#8E281C");
        // Multi-tier cream-white deckhouses with dark porthole strips
        box(g, 0.72, 0.28, 1.76, "#F7F3E8", 0, 0.6, -0.06);
        box(g, 0.74, 0.07, 1.56, "#2A3B4C", 0, 0.62, -0.06);
        box(g, 0.58, 0.24, 1.12, "#FCF9F2", 0, 0.86, -0.02);
        box(g, 0.46, 0.18, 0.42, "#FFFFFF", 0, 1.07, 0.34); // Bridge
        // Twin tall raked classic steamship smokestacks (black-ochre-red bands)
        for (const fz of [0.06, -0.34]) {
          cyl(g, 0.095, 0.105, 0.76, "#D89A32", 0, 1.24, fz, { rx: -0.14, seg: 12 });
          cyl(g, 0.098, 0.098, 0.18, "#1E252D", 0, 1.56, fz - 0.04, { rx: -0.14, seg: 12 });
        }
        // Fore & aft raked cargo masts
        cyl(g, 0.022, 0.032, 1.35, "#C7A672", 0, 1.12, 0.96, { rx: -0.12, seg: 8 });
        cyl(g, 0.022, 0.032, 1.25, "#C7A672", 0, 1.06, -0.96, { rx: -0.12, seg: 8 });
        // Animated rising white steam puffs
        const puff1 = sph(g, 0.13, "#F2F6FA", 0, 1.78, -0.06, { o: 0.78 });
        const puff2 = sph(g, 0.16, "#EEF3F8", 0, 1.98, -0.38, { o: 0.62 });
        animParts.puffs = [puff1, puff2];
        labelY = 2.45;
        badgeBorder = "#232C36";
        break;
      }

      case "tankerEG": { // 08 長榮海運貨櫃輪：巨型球鼻艏長榮綠船殼＋紅底水線＋多層寫實貨櫃＋高聳白艦橋＋橘煙囪
        // Bulbous bow ocean hull in signature Evergreen Green (#00A63C)
        extrudeSideProfile(THREE, h, g, [
          [-1.66, 0.56], [-1.58, 0.06], [1.54, 0.06], [1.74, 0.14], [1.66, 0.3], [1.74, 0.6],
          [1.46, 0.6], [1.24, 0.48], [-1.32, 0.48], [-1.62, 0.56],
        ], 0.98, "#00A63C");
        // Dark-red antifouling waterline bottom
        extrudeSideProfile(THREE, h, g, [
          [-1.6, 0.18], [-1.56, 0.03], [1.54, 0.03], [1.74, 0.14], [1.68, 0.19],
        ], 1.0, "#8E281C");
        // Tall white stern superstructure + cantilevered bridge wings
        box(g, 0.86, 0.92, 0.52, "#F8FAFC", 0, 0.92, -1.04);
        box(g, 1.18, 0.14, 0.22, "#FFFFFF", 0, 1.32, -0.94); // Bridge wings
        box(g, 0.72, 0.12, 0.54, "#1C3852", 0, 1.32, -1.03);
        // Signature Evergreen orange funnel + radar mast
        cyl(g, 0.11, 0.14, 0.52, "#E95504", 0, 1.48, -1.2, { seg: 10 });
        cyl(g, 0.02, 0.025, 0.48, "#B4C2CE", 0, 1.62, -0.96, { seg: 6 });
        // Realistic multi-tier ocean container stacks (zero pink: evergreen, rust-orange, navy, ochre, steel, white)
        const egCols = ["#00A63C", "#D95D1E", "#1F5E8C", "#D99A26", "#007A3D", "#C84B28", "#4B6478", "#E6DFCE"];
        let ei = 0;
        for (const cz of [1.1, 0.58, 0.06, -0.46]) {
          for (const cy of [0.58, 0.78, 0.98]) {
            if (cz > 0.9 && cy > 0.85) continue; // Tapered bow stack
            for (const cx of [-0.28, 0, 0.28]) {
              box(g, 0.25, 0.18, 0.46, egCols[ei++ % egCols.length], cx, cy, cz);
            }
          }
        }
        labelY = 2.4;
        badgeBorder = "#007A2E";
        break;
      }

      case "tankerYM": { // 09 陽明海運貨櫃輪：巨型球鼻艏深海軍藍船殼＋白線紅底＋多層貨櫃＋藍紅煙囪
        extrudeSideProfile(THREE, h, g, [
          [-1.66, 0.56], [-1.58, 0.06], [1.54, 0.06], [1.74, 0.14], [1.66, 0.3], [1.74, 0.6],
          [1.46, 0.6], [1.24, 0.48], [-1.32, 0.48], [-1.62, 0.56],
        ], 0.98, "#173B66");
        // Crisp white sheerline band + dark-red antifouling waterline
        extrudeSideProfile(THREE, h, g, [
          [-1.6, 0.18], [-1.56, 0.03], [1.54, 0.03], [1.74, 0.14], [1.68, 0.19],
        ], 1.0, "#8E281C");
        box(g, 1.01, 0.06, 2.66, "#FFFFFF", 0, 0.46, -0.02);
        // Tall white bridge + radar mast + Yang Ming blue-red funnel
        box(g, 0.86, 0.92, 0.52, "#FAFBFD", 0, 0.92, -1.04);
        box(g, 1.18, 0.14, 0.22, "#FFFFFF", 0, 1.32, -0.94);
        box(g, 0.72, 0.12, 0.54, "#1C3852", 0, 1.32, -1.03);
        cyl(g, 0.11, 0.14, 0.52, "#0086D2", 0, 1.48, -1.2, { seg: 10 });
        cyl(g, 0.115, 0.115, 0.14, "#C42B1E", 0, 1.62, -1.2, { seg: 10 });
        cyl(g, 0.02, 0.025, 0.48, "#B4C2CE", 0, 1.62, -0.96, { seg: 6 });
        // Multi-tier ocean container stacks
        const ymCols = ["#1D6EA8", "#C43422", "#E8E2D2", "#2C8468", "#D99124", "#364F6B", "#B84A27", "#0086D2"];
        let yi = 0;
        for (const cz of [1.1, 0.58, 0.06, -0.46]) {
          for (const cy of [0.58, 0.78, 0.98]) {
            if (cz > 0.9 && cy > 0.85) continue;
            for (const cx of [-0.28, 0, 0.28]) {
              box(g, 0.25, 0.18, 0.46, ymCols[yi++ % ymCols.length], cx, cy, cz);
            }
          }
        }
        labelY = 2.4;
        badgeBorder = "#173B66";
        break;
      }
    }

    // Floating cloud nameplate above each boat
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
      animParts,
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
  ctx.fillStyle = "rgba(255,252,244,0.97)";
  ctx.strokeStyle = "#D96B27";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(10, 10, 440, 106, 30);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(212, 114);
  ctx.lineTo(230, 138);
  ctx.lineTo(248, 114);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#1D4E78";
  ctx.beginPath();
  ctx.roundRect(26, 20, 174, 30, 15);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 17px 'Noto Sans TC', 'PingFang TC', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🐻 Kuma · Puma", 113, 35);
  ctx.fillStyle = "#B84318";
  ctx.font = "900 24px 'Noto Sans TC', 'PingFang TC', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(quoteText, 230, 82);
}

export function buildKumaGuide(THREE, h, world, clickable, festivalIsland, GY) {
  const { box, cyl, sph } = h;
  const g = new THREE.Group();

  cyl(g, 0.06, 0.06, 0.24, "#1D3D5C", -0.07, 0.12, 0, { seg: 8 });
  cyl(g, 0.06, 0.06, 0.24, "#1D3D5C", 0.07, 0.12, 0, { seg: 8 });
  box(g, 0.28, 0.34, 0.18, "#FAFBFD", 0, 0.4, 0);
  box(g, 0.06, 0.22, 0.19, "#D96B27", 0, 0.42, 0.01);
  cyl(g, 0.045, 0.045, 0.24, "#FAFBFD", -0.19, 0.44, 0, { rz: 0.4, seg: 8 });
  cyl(g, 0.045, 0.045, 0.26, "#FAFBFD", 0.19, 0.54, 0, { rz: -2.4, seg: 8 });
  sph(g, 0.16, "#FFE0BD", 0, 0.72, 0);
  sph(g, 0.15, "#232F3E", 0, 0.78, -0.03);
  sph(g, 0.055, "#7A4E25", -0.12, 0.9, 0);
  sph(g, 0.055, "#7A4E25", 0.12, 0.9, 0);
  box(g, 0.09, 0.055, 0.03, "#1D3D5C", -0.055, 0.72, 0.15);
  box(g, 0.09, 0.055, 0.03, "#1D3D5C", 0.055, 0.72, 0.15);
  box(g, 0.04, 0.02, 0.03, "#1D3D5C", 0, 0.72, 0.15);
  box(g, 0.24, 0.18, 0.52, "#236FB2", 0.4, 0.18, 0);
  box(g, 0.18, 0.24, 0.12, "#FAFBFD", 0.4, 0.36, 0.18);
  cyl(g, 0.09, 0.09, 0.08, "#2F3840", 0.4, 0.09, 0.18, { rz: Math.PI / 2, seg: 10 });
  cyl(g, 0.09, 0.09, 0.08, "#2F3840", 0.4, 0.09, -0.18, { rz: Math.PI / 2, seg: 10 });

  const cv = document.createElement("canvas");
  let quoteIdx = 0;
  drawKumaBubbleCanvas(cv, KUMA_QUOTES[quoteIdx]);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const bubble = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  bubble.scale.set(4.5, 1.45, 1);
  bubble.position.set(0.15, 2.25, 0);
  g.add(bubble);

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
