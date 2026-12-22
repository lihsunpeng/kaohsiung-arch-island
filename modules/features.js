// 高雄建築島核心功能模組：
// 1. 色彩計劃（朗克洛色彩地理學為主架構 + 五國色彩計劃範例對照，嚴格零粉紅）
// 2. 互動心智圖（世界五個出色心智圖範例 + 帶離線高清 SVG 縮圖的樹狀心智圖，點擊縮圖可放大）
// 3. 會動的設計作品應用（穿高雄港都水手服的立勛 Q 版小人展示走廊：停 1 秒 → 展示 3 秒 → 下一件）
// 4. 索引搜尋 / 測驗 / 地圖集章 / 關於 / WebAudio 港都原創音樂（含 iPhone/Safari unlock）

export function esc(s) {
  return String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// ============================================================================
// 1. 色彩計劃：朗克洛「色彩地理學」(Jean-Philippe Lenclos) + 五國範例
// ============================================================================
export function renderColorPlanHtml(ISLANDS) {
  const geoSwatches = [
    { name: "愛河灣港灣青", en: "Harbor Turquoise", hex: "#128DA8", sample: "高雄港水面、愛河灣與高流玻璃帷幕取樣" },
    { name: "哈瑪星紅磚橘", en: "Hamasen Terracotta", hex: "#C85A28", sample: "打狗英國領事館、雄中紅樓與駁二倉庫紅磚" },
    { name: "西子灣夕陽金", en: "Sizihwan Amber", hex: "#D9911E", sample: "西子灣日落海面、旗津夕照與老店招牌暖金" },
    { name: "柴山壽山綠", en: "Shoushan Green", hex: "#2C8E6B", sample: "壽山石灰岩植栽、衛武營榕樹廣場與綠廊" },
    { name: "港都晴空藍", en: "Harbor Azure", hex: "#246EB9", sample: "高雄冬日晴空、旗津海平線與節慶夜空" },
    { name: "咾咕石暖白", en: "Coral-Stone Cream", hex: "#F5ECD8", sample: "左營舊城咾咕石、旗後燈塔與四層親水石階" },
  ];
  const fiveCountries = [
    {
      no: "①",
      title: "挪威・朗伊爾城（Grete Smedal）",
      role: "北極圈季節對比色系統",
      desc: "以極地白雪為底，採集岩層與礦石高飽和暖色建立建築識別，台北建築島曾借鏡每島一色分區。",
      colors: ["#264653", "#2A9D8F", "#E9C46A", "#D97724"],
    },
    {
      no: "②",
      title: "義大利・布拉諾島（Burano）",
      role: "高彩漁村立面識別系統",
      desc: "濃霧中為讓漁船返航辨識家門而發展出鮮明鄰棟對比色，由市府核定色譜維護。",
      colors: ["#1B6CA8", "#E07A2F", "#2B9348", "#F4B41A"],
    },
    {
      no: "③",
      title: "阿爾巴尼亞・地拉那（Tirana）",
      role: "城市再生幾何彩繪立面",
      desc: "以大面積幾何色塊翻轉灰暗老建築，快速凝聚市民認同並改善街道心理安全感。",
      colors: ["#0077B6", "#F77F00", "#2A9D8F", "#FCBF49"],
    },
    {
      no: "④",
      title: "巴西・里約（Favela Painting）",
      role: "山城整體漸層色帶計畫",
      desc: "透過社區共創把整片坡地建築串連成大尺度漸層彩帶，強調群體協作與光影韻律。",
      colors: ["#1D4E89", "#00B2CA", "#7DCFB6", "#FBD1A2"],
    },
    {
      no: "⑤ ★ 本案主架構",
      title: "法國・朗克洛「色彩地理學」（Jean-Philippe Lenclos）",
      role: "高雄建築島主架構：實地取樣地方風土色票",
      desc: "實地從高雄牆面紅磚、咾咕石、港灣海水、壽山綠意與西子灣夕陽採集原始色樣，整理成「土壤／建材／水域／天光」色譜，不憑空套用流行色，並全程遵守無粉紅色規範。",
      colors: ["#128DA8", "#C85A28", "#D9911E", "#2C8E6B", "#246EB9"],
      active: true,
    },
  ];

  return `
    <div class="sheet-head">
      <div>
        <h2>🎨 高雄建築島色彩計劃 · Color Plan</h2>
        <p class="sub">主架構：法國朗克洛「色彩地理學」（Geography of Color）｜全站嚴守零粉紅規範</p>
      </div>
      <button class="close-btn" data-close>✕ 關閉</button>
    </div>
    <div class="sec-box highlight-box">
      <h3>★ 高雄實地取樣色票（Geography of Kaohsiung）</h3>
      <div class="swatch-grid">
        ${geoSwatches.map(sw => `
          <div class="swatch-card">
            <div class="sw-bar" style="background:${sw.hex}"></div>
            <div class="sw-meta">
              <strong>${sw.name}</strong> <code>${sw.hex}</code>
              <div class="en">${sw.en}</div>
              <div class="desc">${sw.sample}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
    <div class="sec-box">
      <h3>🏝 五座島嶼識別色配置</h3>
      <div class="island-color-list">
        ${ISLANDS.map(i => `
          <div class="ic-row">
            <span class="dot" style="background:${i.color}"></span>
            <strong>${i.zh}</strong>
            <span class="tag">${i.geoColorName}</span>
            <code>${i.color}</code>
          </div>
        `).join("")}
      </div>
    </div>
    <div class="sec-box">
      <h3>🌍 世界五個成功色彩計劃範例對照</h3>
      <div class="country-grid">
        ${fiveCountries.map(c => `
          <div class="country-card ${c.active ? "is-active" : ""}">
            <div class="c-title"><span>${c.no}</span> <strong>${c.title}</strong></div>
            <div class="c-role">${c.role}</div>
            <p>${c.desc}</p>
            <div class="mini-swatches">
              ${c.colors.map(h => `<span style="background:${h}" title="${h}"></span>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// ============================================================================
// 2. 互動心智圖：世界五個出色範例 + 帶離線 SVG 縮圖（點擊放大）之樹狀心智圖
// ============================================================================
function makeNodeSvgDataUri(title, subtitle, bg, accent, iconType) {
  let art = "";
  if (iconType === "history") {
    art = `<rect x="48" y="64" width="144" height="58" rx="8" fill="#C85A28"/><polygon points="36,68 120,28 204,68" fill="#8C3318"/><rect x="102" y="84" width="36" height="38" rx="16" fill="#244766"/><circle cx="120" cy="48" r="7" fill="#FFD875"/>`;
  } else if (iconType === "dining") {
    art = `<path d="M52 78 Q120 132 188 78 Z" fill="#FBF7EE" stroke="#D9911E" stroke-width="5"/><circle cx="96" cy="64" r="14" fill="#D9911E"/><circle cx="128" cy="56" r="16" fill="#C85A28"/><circle cx="152" cy="66" r="12" fill="#2C8E6B"/><line x1="158" y1="32" x2="196" y2="56" stroke="#8A5E36" stroke-width="6" stroke-linecap="round"/>`;
  } else if (iconType === "modern") {
    art = `<rect x="44" y="54" width="152" height="68" rx="6" fill="#EAD7B4"/><polygon points="36,56 120,24 204,56" fill="#2C8E6B"/><rect x="64" y="72" width="24" height="28" rx="4" fill="#244766"/><rect x="108" y="72" width="24" height="28" rx="4" fill="#244766"/><rect x="152" y="72" width="24" height="28" rx="4" fill="#244766"/>`;
  } else if (iconType === "contemporary") {
    art = `<rect x="78" y="34" width="26" height="88" rx="4" fill="#128DA8"/><rect x="136" y="34" width="26" height="88" rx="4" fill="#128DA8"/><rect x="78" y="24" width="84" height="38" rx="6" fill="#246EB9"/><polygon points="120,8 110,26 130,26" fill="#FFD875"/><path d="M32 122 Q120 104 208 122" stroke="#90E0EF" stroke-width="6" fill="none"/>`;
  } else if (iconType === "festival") {
    art = `<circle cx="88" cy="66" r="24" fill="#F5B841"/><circle cx="150" cy="56" r="20" fill="#128DA8"/><rect x="82" y="96" width="12" height="12" fill="#8A5E36"/><rect x="144" y="84" width="12" height="12" fill="#8A5E36"/><path d="M36 40 Q120 16 204 40" stroke="#FFD875" stroke-width="4" stroke-dasharray="8 6" fill="none"/>`;
  } else if (iconType === "bridge") {
    art = `<line x1="26" y1="98" x2="214" y2="98" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/><line x1="120" y1="24" x2="120" y2="112" stroke="#FFD875" stroke-width="8"/><line x1="120" y1="30" x2="54" y2="96" stroke="#90E0EF" stroke-width="3"/><line x1="120" y1="30" x2="186" y2="96" stroke="#90E0EF" stroke-width="3"/><path d="M24 114 Q120 102 216 114" stroke="#5CB4C8" stroke-width="6" fill="none"/>`;
  } else {
    art = `<circle cx="120" cy="70" r="40" fill="${accent}" opacity="0.9"/><circle cx="120" cy="70" r="24" fill="#FBF7EE"/><circle cx="120" cy="70" r="10" fill="${bg}"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg}"/><stop offset="100%" stop-color="${accent}"/></linearGradient></defs>
    <rect width="240" height="160" rx="14" fill="url(#g)"/>
    <rect x="8" y="8" width="224" height="144" rx="10" fill="rgba(255,255,255,0.12)"/>
    ${art}
    <rect x="12" y="122" width="216" height="28" rx="8" fill="rgba(14,32,52,0.78)"/>
    <text x="120" y="140" font-family="sans-serif" font-size="13" font-weight="700" fill="#FFFDF5" text-anchor="middle">${esc(title)} · ${esc(subtitle)}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

export function renderMindMapHtml(ISLANDS, BRIDGES, SITES) {
  const worldFive = [
    { name: "① Tony Buzan 經典放射心智圖", desc: "中央核心圖像向外延伸有機曲線分支，每支一關鍵字配視覺圖示，強化記憶連結。" },
    { name: "② 達文西（Leonardo da Vinci）筆記樹", desc: "圖文並茂的觀察拆解結構，將建築比例、機械構件與手繪縮圖整合於同一版面。" },
    { name: "③ NASA 任務系統階層心智圖", desc: "以模組化子系統與檢核點組織大型跨領域工程，對應本案五島 103 項與 6 橋結構。" },
    { name: "④ IDEO 設計思考視覺地圖", desc: "將場域觀察、飲食文化、節慶時間軸與空間體驗串成以人為本的探索網路。" },
    { name: "⑤ 建築史年代×風土矩陣圖", desc: "依時間縱軸（清代→日治→當代）與地理橫軸（港灣→市區→山海）交織城市記憶。" },
  ];

  const branches = [
    ...ISLANDS.map(isl => {
      const items = SITES.filter(s => s.island === isl.k);
      const thumb = makeNodeSvgDataUri(isl.zh, items.length + " 項", "#163854", isl.color, isl.k);
      return {
        id: isl.k,
        title: isl.zh,
        en: isl.en,
        count: items.length + " 項",
        color: isl.color,
        thumb,
        caption: `${isl.zh}（${items.length} 項）：${isl.sub}`,
        children: items.slice(0, 6).map(x => `${x.no}. ${x.name}`),
        more: items.length > 6 ? `…共 ${items.length} 項（點島嶼可全覽）` : "",
      };
    }),
    {
      id: "bridges",
      title: "六座真實高雄造型橋",
      en: "7 Kaohsiung Bridges",
      count: BRIDGES.length + " 座",
      color: "#1B7A94",
      thumb: makeNodeSvgDataUri("高雄六座造型橋", "模組化連島", "#14344D", "#128DA8", "bridge"),
      caption: "6 座真實具名高雄造型橋串聯五座島嶼，皆採模組化建構以便替換輪廓線精細模型。",
      children: BRIDGES.map((b, i) => `${i + 1}. ${b.zh}`),
      more: "",
    },
  ];

  return `
    <div class="sheet-head">
      <div>
        <h2>🧠 高雄建築島互動心智圖 · Mind Map</h2>
        <p class="sub">每個分支節點皆附專案縮圖，<strong>點選縮圖即可放大檢視</strong>（離線 SVG 高清繪製不破圖）</p>
      </div>
      <button class="close-btn" data-close>✕ 關閉</button>
    </div>
    <div class="mind-root-banner">
      <div class="mind-core">🏝 高雄建築島 3D<br><small>5 島 · 103 項 · 6 橋 · 4 階親水台階</small></div>
    </div>
    <div class="mind-tree">
      ${branches.map(br => `
        <div class="mind-branch" style="border-left:5px solid ${br.color}">
          <div class="mind-branch-top">
            <button type="button" class="mind-thumb-btn" data-zoom-src="${br.thumb}" data-zoom-cap="${esc(br.caption)}" title="點擊放大縮圖">
              <img src="${br.thumb}" alt="${esc(br.title)} 縮圖" loading="lazy">
              <span class="zoom-badge">🔍 放大</span>
            </button>
            <div class="mind-branch-meta">
              <h4>${br.title} <span class="badge-count" style="background:${br.color}">${br.count}</span></h4>
              <div class="en">${br.en}</div>
              <ul>
                ${br.children.map(ch => `<li>${esc(ch)}</li>`).join("")}
                ${br.more ? `<li class="more">${br.more}</li>` : ""}
              </ul>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="sec-box">
      <h3>🌐 世界五個出色心智圖範例參考</h3>
      <div class="world-mind-grid">
        ${worldFive.map(w => `<div class="wm-card"><strong>${w.name}</strong><p>${w.desc}</p></div>`).join("")}
      </div>
    </div>
  `;
}

// ============================================================================
// 3. 會動的設計作品應用：立勛港都 Q 版小人展示走廊導覽（停 1 秒 → 展示 3 秒 → 下一件）
// ============================================================================
export function openCorridorGuide(containerEl, SITES, onClose) {
  // Curated highlights across all 5 islands
  const exhibits = [
    SITES.find(s => s.name.includes("打狗英國領事館")),
    SITES.find(s => s.name.includes("雋 GEN")),
    SITES.find(s => s.name.includes("高雄舊車站")),
    SITES.find(s => s.name.includes("高雄流行音樂中心")),
    SITES.find(s => s.name.includes("國家體育場")),
    SITES.find(s => s.name.includes("大港開唱")),
  ].filter(Boolean);

  containerEl.innerHTML = `
    <div class="sheet-head">
      <div>
        <h2>⚓ 立勛港都 Q 版小人・展示走廊導覽</h2>
        <p class="sub">穿高雄港都水手服（白水手帽＋藍白條紋衫＋海洋藍領巾）：走到作品前 <strong>停 1 秒</strong> → <strong>打開作品展示 3 秒</strong> → 前往下一件</p>
      </div>
      <button class="close-btn" id="guideCloseBtn">✕ 關閉</button>
    </div>
    <div class="corridor-wrap">
      <canvas id="corridorCanvas" width="760" height="300"></canvas>
      <div id="corridorPhase" class="corridor-phase">🚶 步行前往第 1 件作品…</div>
      <div id="corridorCard" class="corridor-card"></div>
      <div class="corridor-controls">
        <button type="button" id="gPrev">◀ 上一件</button>
        <button type="button" id="gToggle">⏸ 暫停導覽</button>
        <button type="button" id="gNext">下一件 ▶</button>
      </div>
    </div>
  `;

  const cv = containerEl.querySelector("#corridorCanvas");
  const ctx = cv.getContext("2d");
  const phaseEl = containerEl.querySelector("#corridorPhase");
  const cardEl = containerEl.querySelector("#corridorCard");
  const toggleBtn = containerEl.querySelector("#gToggle");

  let running = true;
  let paused = false;
  let idx = 0;
  let phase = "walk"; // "walk" | "pause1s" | "show3s"
  let phaseTime = 0;
  let charX = 70;
  let raf = 0;
  let lastTs = performance.now();

  const slots = exhibits.map((_, i) => 115 + i * 112);

  function updateCard(show) {
    const ex = exhibits[idx];
    if (!show || !ex) {
      cardEl.classList.remove("open");
      return;
    }
    cardEl.innerHTML = `
      <div class="cc-badge">${esc(ex.island.toUpperCase())} · 第 ${idx + 1} / ${exhibits.length} 件</div>
      <h4>${esc(ex.name)}</h4>
      <div class="cc-meta">${esc(ex.meta)}｜${esc(ex.arch)}</div>
      <p>${esc(ex.desc)}</p>
    `;
    cardEl.classList.add("open");
  }

  function drawSailorLiHsun(x, y, stepT, waving) {
    ctx.save();
    ctx.translate(x, y);
    const bob = Math.abs(Math.sin(stepT * 8)) * 4;
    // Shadow
    ctx.fillStyle = "rgba(15,40,60,0.22)";
    ctx.beginPath(); ctx.ellipse(0, 34, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
    // Legs
    const swing = Math.sin(stepT * 8) * 6;
    ctx.strokeStyle = "#1D3C5C"; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-6, 12 - bob); ctx.lineTo(-6 + swing, 30); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, 12 - bob); ctx.lineTo(6 - swing, 30); ctx.stroke();
    // Striped harbor sailor shirt
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.roundRect(-15, -14 - bob, 30, 28, 9); ctx.fill();
    ctx.fillStyle = "#1A75B8";
    ctx.fillRect(-14, -7 - bob, 28, 5);
    ctx.fillRect(-14, 3 - bob, 28, 5);
    // Ocean-blue neckerchief + gold anchor pin
    ctx.fillStyle = "#0F558A";
    ctx.beginPath(); ctx.moveTo(-11, -13 - bob); ctx.lineTo(11, -13 - bob); ctx.lineTo(0, -1 - bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFD875";
    ctx.beginPath(); ctx.arc(0, -7 - bob, 3, 0, Math.PI * 2); ctx.fill();
    // Arms
    ctx.strokeStyle = "#FAD3B8"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-15, -8 - bob); ctx.lineTo(-22, 6 - bob); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15, -8 - bob); ctx.lineTo(24, waving ? -20 - bob : 6 - bob); ctx.stroke();
    // Q-version head
    ctx.fillStyle = "#FAD3B8";
    ctx.beginPath(); ctx.arc(0, -30 - bob, 17, 0, Math.PI * 2); ctx.fill();
    // Glasses & smile (Dr. Li-Hsun signature)
    ctx.strokeStyle = "#263238"; ctx.lineWidth = 2;
    ctx.strokeRect(-11, -34 - bob, 9, 7);
    ctx.strokeRect(2, -34 - bob, 9, 7);
    ctx.beginPath(); ctx.moveTo(-2, -31 - bob); ctx.lineTo(2, -31 - bob); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -24 - bob, 5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    // White Kaohsiung sailor cap
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.ellipse(0, -45 - bob, 19, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1A75B8";
    ctx.fillRect(-16, -44 - bob, 32, 4);
    ctx.fillStyle = "#FFD875";
    ctx.beginPath(); ctx.arc(0, -42 - bob, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    if (!paused) {
      const targetX = slots[idx];
      if (phase === "walk") {
        const diff = targetX - charX;
        const speed = 135;
        if (Math.abs(diff) <= speed * dt + 1) {
          charX = targetX;
          phase = "pause1s";
          phaseTime = 0;
          phaseEl.textContent = `⏱ 駐足第 ${idx + 1} 件作品前（停 1 秒）…`;
        } else {
          charX += Math.sign(diff) * speed * dt;
          phaseTime += dt;
          phaseEl.textContent = `🚶 立勛港都水手小人前往第 ${idx + 1} 件：${exhibits[idx].name}`;
        }
      } else if (phase === "pause1s") {
        phaseTime += dt;
        if (phaseTime >= 1.0) {
          phase = "show3s";
          phaseTime = 0;
          updateCard(true);
          phaseEl.textContent = `🖼 打開作品展示（3 秒）：${exhibits[idx].name}`;
        }
      } else if (phase === "show3s") {
        phaseTime += dt;
        if (phaseTime >= 3.0) {
          updateCard(false);
          idx = (idx + 1) % exhibits.length;
          if (idx === 0) charX = 50;
          phase = "walk";
          phaseTime = 0;
        }
      }
    }

    // Draw harbor gallery corridor background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 300);
    bgGrad.addColorStop(0, "#DFF4FA");
    bgGrad.addColorStop(0.68, "#F8F3E6");
    bgGrad.addColorStop(1, "#D9B98B");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 760, 300);

    // Harbor window strip
    ctx.fillStyle = "#4FA9BE";
    ctx.fillRect(0, 18, 760, 48);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    for (let x = 20; x < 760; x += 90) ctx.fillRect(x, 42, 46, 4);

    // Gallery floor
    ctx.fillStyle = "#E8D3B0";
    ctx.fillRect(0, 212, 760, 88);
    ctx.strokeStyle = "#C7A678";
    ctx.beginPath(); ctx.moveTo(0, 212); ctx.lineTo(760, 212); ctx.stroke();

    // Draw 6 exhibit frames along the corridor
    exhibits.forEach((ex, i) => {
      const exX = slots[i];
      const active = i === idx && phase === "show3s";
      ctx.save();
      ctx.fillStyle = active ? "#FFFDF5" : "#F3ECE0";
      ctx.strokeStyle = active ? "#D9911E" : "#8A7A68";
      ctx.lineWidth = active ? 4 : 2;
      ctx.beginPath(); ctx.roundRect(exX - 42, 86, 84, 96, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = active ? "#128DA8" : "#4E6E78";
      ctx.fillRect(exX - 34, 94, 68, 52);
      ctx.fillStyle = "#FFFDF5";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(ex.name.slice(0, 5), exX, 124);
      ctx.fillStyle = "#263238";
      ctx.font = "bold 10px sans-serif";
      ctx.fillText("#" + (i + 1), exX, 168);
      if (active) {
        ctx.fillStyle = "rgba(245,184,65,0.22)";
        ctx.beginPath(); ctx.arc(exX, 134, 54, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });

    // Draw Q-version Sailor Li-Hsun
    drawSailorLiHsun(charX, 224, phase === "walk" ? phaseTime : 0, phase === "show3s");

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  toggleBtn.onclick = () => {
    paused = !paused;
    toggleBtn.textContent = paused ? "▶ 繼續導覽" : "⏸ 暫停導覽";
  };
  containerEl.querySelector("#gPrev").onclick = () => {
    updateCard(false);
    idx = (idx - 1 + exhibits.length) % exhibits.length;
    charX = slots[idx] - 35;
    phase = "walk"; phaseTime = 0;
  };
  containerEl.querySelector("#gNext").onclick = () => {
    updateCard(false);
    idx = (idx + 1) % exhibits.length;
    charX = slots[idx] - 35;
    phase = "walk"; phaseTime = 0;
  };
  containerEl.querySelector("#guideCloseBtn").onclick = () => {
    running = false;
    cancelAnimationFrame(raf);
    onClose();
  };

  return () => { running = false; cancelAnimationFrame(raf); };
}

// ============================================================================
// 4. WebAudio 高雄港都原創音樂（含 iPhone/Safari user-gesture unlock）
// ============================================================================
export function createHarborMusic() {
  let ctx = null;
  let timer = null;
  let playing = false;
  let step = 0;
  // Bright maritime pentatonic melody (C major / G harbor breeze)
  const melody = [64, 67, 69, 72, 74, 72, 69, 67, 64, 67, 72, 76, 74, 72, 69, 67];
  const bass = [48, 48, 55, 55, 53, 53, 55, 55, 48, 48, 52, 52, 53, 53, 55, 48];
  const freq = n => 440 * Math.pow(2, (n - 69) / 12);

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  }

  function playNote(midi, type, vol, dur) {
    if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq(midi), now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + dur + 0.02);
  }

  function start() {
    ensureCtx();
    if (!ctx) return false;
    stop();
    playing = true;
    const tick = () => {
      if (!playing) return;
      playNote(melody[step % melody.length], "triangle", 0.09, 0.42);
      if (step % 2 === 0) playNote(bass[(step / 2) % bass.length], "sine", 0.07, 0.78);
      step++;
    };
    tick();
    timer = setInterval(tick, 440);
    return true;
  }

  function stop() {
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
  }

  return {
    toggle() {
      if (playing) { stop(); return false; }
      return start();
    },
    isPlaying: () => playing,
    stop,
  };
}
