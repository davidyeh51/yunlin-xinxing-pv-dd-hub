/**
 * 雲林新興區東二區 286-9 太陽光電招租案 決策暨行動追蹤平台 主控邏輯
 */
(function () {
  const DATA = window.DD_DATA;
  const SVGS = window.DD_SVGS;
  const SB = window.YL_SB;

  const state = {
    gates: JSON.parse(JSON.stringify(DATA.defaultGates)),
    actions: JSON.parse(JSON.stringify(DATA.defaultActions)),
    meetings: JSON.parse(JSON.stringify(DATA.defaultMeetings)),
    notes: JSON.parse(JSON.stringify(DATA.defaultNotes)),
    actionCat: 'ALL',
    isCloud: false
  };

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // 1. 注入 6 張原創重繪 SVG
  function mountSVGs() {
    const map = {
      'svg-eia': SVGS.eiaDecisionTree,
      'svg-vena': SVGS.venaInvestorStructure,
      'svg-grid': SVGS.gridSubstationsMap,
      'svg-site': SVGS.siteBoulderLayout,
      'svg-fin': SVGS.financialIrrChart,
      'svg-timeline': SVGS.sprintPenaltyTimeline
    };
    Object.entries(map).forEach(([id, svg]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = svg;
    });
  }

  // 1.5 渲染雙 AI 交叉核實定調卡片
  function renderCrossAudit() {
    const el = document.getElementById('crossAuditGrid');
    if (!el || !DATA.crossAudit) return;
    const accents = ['card-accent-navy', 'card-accent-emerald', 'card-accent-gold'];
    el.innerHTML = DATA.crossAudit.map((c, idx) => `
      <div class="card ${accents[idx % 3]}">
        <span class="badge badge-navy" style="margin-bottom:0.45rem;">${esc(c.dim)}｜最終採納定調</span>
        <h3 style="font-size:0.96rem;margin-bottom:0.55rem;">${esc(c.winner)}</h3>
        <ul style="margin:0;padding-left:1.1rem;font-size:0.82rem;color:#334155;display:flex;flex-direction:column;gap:0.45rem;">
          ${c.adopted.map(pt => `<li>${esc(pt)}</li>`).join('')}
        </ul>
      </div>`).join('');
  }

  // 1.8 初始化真實開放地圖 ✕ 衛星圖台 (Leaflet + Esri / OSM / NLSC + Google Maps 導航)
  function initLiveMap() {
    const mapEl = document.getElementById('liveLeafletMap');
    if (!mapEl || !window.L || !DATA.geoData) return;
    const G = DATA.geoData;

    const esriSat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19, attribution: '衛星影像 © Esri, Maxar'
    });
    const osmStd = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '© OpenStreetMap contributors'
    });
    const nlscEmap = L.tileLayer('https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}', {
      maxZoom: 19, attribution: '© 內政部國土測繪中心 NLSC'
    });

    const map = L.map(mapEl, {
      center: [23.7245, 120.1815],
      zoom: 14,
      layers: [esriSat]
    });

    L.control.layers({
      '🛰 高解析衛星影像 (Esri)': esriSat,
      '🗺 OpenStreetMap 開放街圖': osmStd,
      '🇹🇼 國土測繪中心 NLSC 電子地圖': nlscEmap
    }, null, { collapsed: false }).addTo(map);
    L.control.scale({ metric: true, imperial: false }).addTo(map);

    const gmapLink = (lat, lon, label) =>
      `<div style="margin-top:6px;"><a href="https://www.google.com/maps/search/?api=1&query=${lat},${lon}" target="_blank" rel="noopener" style="color:#1D4ED8;font-weight:700;text-decoration:none;">📍 在 Google Maps 開啟${label || ''} ↗</a></div>`;

    // 1. 碩力光能 271.97 MW (OSM way/102247970 真實外框)
    L.polygon(G.islandPolygon, {
      color: '#F59E0B', weight: 2.5, fillColor: '#FDE68A', fillOpacity: 0.22
    }).addTo(map).bindPopup(`<strong>前案：碩力光能 雲林新興發電廠 (271.968 MW)</strong><br/>OSM way/102247970 真實輪廓｜286-10 &amp; 286-11 (226 ha)<br/>統編 76868305 → 台灣韋能控股(83709487) → 荷蘭商 Vena B.V.${gmapLink(23.727909, 120.160690, '碩力案場')}`);

    // 2. 286-9 北側 13.66 ha 卵塊石堆置區 (WP1-WP4 精算)
    L.polygon(G.pileNorthPolygon, {
      color: '#B45309', weight: 2.2, dashArray: '6,4', fillColor: '#F59E0B', fillOpacity: 0.48
    }).addTo(map).bindPopup(`<strong>286-9 北側 13.66 公頃卵塊石堆置區</strong><br/>依官方附圖三 TWD97 WP1~WP4 精算反推 WGS84<br/>堆置規範：限高 ≤3m、邊坡 &lt;1:1、退縮 ≥5m${gmapLink(23.7330, 120.1654, '堆置區')}`);

    // 3. 286-9 南側 21 ha 招租標的
    L.polygon(G.leaseSouthPolygon, {
      color: '#0A1F44', weight: 3, fillColor: '#2563EB', fillOpacity: 0.55
    }).addTo(map).bindPopup(`<strong>★ 本案招租標的：新興段 286-9 南側 (暫定 21 公頃)</strong><br/>中心點：23.728107°N, 120.164776°E<br/>現況須自費約 6,600 萬搬運 39.5 萬方卵塊石＋2,184 塊消波塊${gmapLink(23.728107, 120.164776, '286-9 基地')}`);

    // 4. 台西變電所 D/S (OSM way/1086362145 實測多邊形)
    L.polygon(G.taixiDSPolygon, {
      color: '#DC2626', weight: 3, fillColor: '#EF4444', fillOpacity: 0.55
    }).addTo(map).bindPopup(`<strong>① 台電 161kV 台西變電所 (D/S)</strong><br/>OSM way/1086362145 實測站址 (23.719598, 120.192476)<br/>直線 2.98 km／規劃路由 3.28 km（與手冊誤差僅 9.8m）｜餘 66 MW${gmapLink(23.719598, 120.192476, '台西 D/S')}`);

    // 5. 三條併網規劃路線
    L.polyline(G.routes.taixiDS, { color: '#DC2626', weight: 4, dashArray: '8,5' }).addTo(map)
      .bindPopup('<strong>輸電級路徑（3.28 km）→ 161kV 台西 D/S</strong><br/>南出 389.7m 接中央路東行 2.85km（自建 161kV 站過貴）');
    L.polyline(G.routes.taiyuan, { color: '#7C3AED', weight: 4.5 }).addTo(map)
      .bindPopup('<strong>★ 配電方案 2（3.5 km）→ 泰源共同升壓站 22.8kV 側</strong><br/>尚餘約 49 MW、無 20 MW 上限（手冊唯一可研共同站）');
    L.polyline(G.routes.taiquRS, { color: '#64748B', weight: 3, dashArray: '6,6' }).addTo(map)
      .bindPopup('<strong>✕ 配電方案 1（11.5 km）→ 台電台區 R/S 22.8kV</strong><br/>上限 20MW、2027年底完工、埋管 >3 年逾 30 個月紅線');

    // 6. 重點標記點
    const mk = (pt, bg, label) => L.circleMarker([pt.lat, pt.lon], {
      radius: 8, color: '#FFFFFF', weight: 2, fillColor: bg, fillOpacity: 0.95
    }).addTo(map).bindPopup(`<strong>${esc(pt.name)}</strong><br/><span style="font-size:12px;color:#334155;">${esc(pt.desc)}</span><br/><code style="font-size:11px;">${pt.lat.toFixed(6)}, ${pt.lon.toFixed(6)}</code>${gmapLink(pt.lat, pt.lon, label)}`);

    mk(G.points.site286_9, '#1D4ED8', ' 286-9');
    mk(G.points.solixSubstation, '#B45309', '碩力自備站');
    mk(G.points.bridgeEntry, '#EA580C', '施工便橋');
    mk(G.points.taixiDS, '#DC2626', '台西 D/S');
    mk(G.points.taiyuanSub, '#7C3AED', '泰源升壓站');
    mk(G.points.taiquRS, '#475569', '台區 R/S');

    // 視角切換按鈕
    document.querySelectorAll('.map-focus-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.focus;
        if (mode === 'site') map.setView([23.7275, 120.1630], 15);
        else if (mode === 'subs') map.setView([23.7205, 120.1810], 14);
        else map.fitBounds([[23.715, 120.152], [23.739, 120.268]], { padding: [24, 24] });
      });
    });
  }

  // 2. 渲染三大盡職調查維度（法律 / 財務 / 技術）
  function renderPillars() {
    const renderCards = (items, containerId) => {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = items.map(it => {
        const badgeCls = it.risk === '極高' ? 'badge-red' : it.risk === '高' ? 'badge-gold' : 'badge-blue';
        const accentCls = it.risk === '極高' ? 'card-accent-crimson' : it.risk === '高' ? 'card-accent-gold' : 'card-accent-navy';
        return `
          <div class="card ${accentCls}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;flex-wrap:wrap;">
              <span class="badge ${badgeCls}">${it.id}｜風險等級：${it.risk}</span>
              <span class="mono" style="font-size:0.74rem;color:#64748B;">${esc(it.clause)}</span>
            </div>
            <h3>${esc(it.title)}</h3>
            <p style="font-size:0.86rem;color:#334155;margin:0.4rem 0 0.75rem;">${esc(it.detail)}</p>
            <div style="background:#EFF6FF;border-left:3px solid #1D4ED8;padding:0.55rem 0.75rem;border-radius:0 6px 6px 0;font-size:0.82rem;color:#1E3A8A;">
              <strong>避險對策：</strong>${esc(it.mitigation)}
            </div>
          </div>`;
      }).join('');
    };
    renderCards(DATA.ddPillars.legal, 'legalList');
    renderCards(DATA.ddPillars.financial, 'financialList');
    renderCards(DATA.ddPillars.technical, 'technicalList');
  }

  // 3. 渲染會議簡報中心（可擴充架構）
  function renderMeetings() {
    const el = document.getElementById('meetingsGrid');
    if (!el) return;
    el.innerHTML = state.meetings.map(m => {
      const isPub = m.status === 'published';
      const badge = isPub ? '<span class="badge badge-green">● 已發布完整簡報</span>' : '<span class="badge badge-gold">◌ 預留會議卡位</span>';
      const url = m.briefing_url || `briefings/template-meeting.html?code=${encodeURIComponent(m.code)}`;
      return `
        <div class="card ${isPub ? 'card-accent-navy' : 'card-accent-gold'}" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.55rem;">
              <span class="badge badge-navy mono">${esc(m.code)}｜${esc(m.meeting_date)}</span>
              ${badge}
            </div>
            <h3 style="font-size:1.05rem;">${esc(m.title)}</h3>
            <div style="font-size:0.78rem;color:#64748B;margin-bottom:0.5rem;">
              主講：${esc(m.presenter)} ｜ 配時：${m.duration_min || 10} 分鐘 ｜ ${m.slide_count || 14} 頁
            </div>
            <p style="font-size:0.85rem;color:#334155;margin:0 0 0.75rem;">${esc(m.summary)}</p>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              ${(m.tags || []).map(t => `<span class="badge badge-slate">#${esc(t)}</span>`).join('')}
            </div>
          </div>
          <div style="display:flex;gap:0.5rem;padding-top:0.65rem;border-top:1px solid #E2E8F0;">
            <a href="${esc(url)}" class="btn ${isPub ? 'btn-gold' : 'btn-outline'} btn-sm" style="flex:1;">
              ${isPub ? '▶ 開啟 10 分鐘麥肯錫簡報' : '📄 檢視預留議程與擴充框架'}
            </a>
          </div>
        </div>`;
    }).join('');
  }

  // 4. 渲染四道決策關卡
  function renderGates() {
    const el = document.getElementById('gatesGrid');
    if (!el) return;
    const statusMap = {
      passed: { label: '✓ 已通過 (Passed)', badge: 'badge-green', accent: 'card-accent-emerald' },
      in_progress: { label: '◐ 查核中 (In Progress)', badge: 'badge-gold', accent: 'card-accent-gold' },
      blocked: { label: '✕ 高風險阻礙 (Blocked)', badge: 'badge-red', accent: 'card-accent-crimson' },
      pending: { label: '○ 待驗證 (Pending)', badge: 'badge-slate', accent: 'card-accent-navy' }
    };
    el.innerHTML = state.gates.map(g => {
      const st = statusMap[g.status] || statusMap.pending;
      return `
        <div class="card ${st.accent}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.5rem;flex-wrap:wrap;">
            <span class="badge badge-navy mono">${esc(g.code)}｜${esc(g.dimension)}</span>
            <select class="form-control gate-status-select" data-code="${esc(g.code)}" style="width:auto;padding:0.25rem 0.55rem;font-size:0.78rem;font-weight:700;">
              <option value="pending" ${g.status === 'pending' ? 'selected' : ''}>○ 待驗證</option>
              <option value="in_progress" ${g.status === 'in_progress' ? 'selected' : ''}>◐ 查核中</option>
              <option value="passed" ${g.status === 'passed' ? 'selected' : ''}>✓ 已通過</option>
              <option value="blocked" ${g.status === 'blocked' ? 'selected' : ''}>✕ 阻礙中</option>
            </select>
          </div>
          <h3>${esc(g.title)} <span style="font-size:0.78rem;color:#64748B;font-weight:500;">（${esc(g.owner)}）</span></h3>
          <div style="font-size:0.84rem;color:#0A1F44;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:0.65rem 0.8rem;margin:0.5rem 0;">
            <strong>通過紅線：</strong>${esc(g.threshold_rule)}
          </div>
          <div style="font-size:0.82rem;color:#475569;">
            <strong>目前證據：</strong>${esc(g.evidence_summary)}
          </div>
        </div>`;
    }).join('');

    el.querySelectorAll('.gate-status-select').forEach(sel => {
      sel.addEventListener('change', async function () {
        const code = this.dataset.code;
        const newStatus = this.value;
        const gate = state.gates.find(x => x.code === code);
        if (gate) gate.status = newStatus;
        renderGates();
        if (state.isCloud) {
          try { await SB.updateGate(code, { status: newStatus }); }
          catch (e) { alert('雲端同步失敗：' + e.message); }
        }
      });
    });
  }

  // 5. 渲染行動方案追蹤表
  function renderActions() {
    const tbody = document.getElementById('actionsTbody');
    const stats = document.getElementById('actionSummaryStats');
    if (!tbody) return;
    const filtered = state.actionCat === 'ALL'
      ? state.actions
      : state.actions.filter(a => a.category === state.actionCat);

    const doneCnt = state.actions.filter(a => a.status === 'done').length;
    const doingCnt = state.actions.filter(a => a.status === 'doing').length;
    if (stats) stats.textContent = `總計 ${state.actions.length} 項｜進行中 ${doingCnt}｜已完成 ${doneCnt}`;

    tbody.innerHTML = filtered.map(a => {
      const pCls = a.priority === 'P0' ? 'badge-red' : a.priority === 'P1' ? 'badge-gold' : 'badge-slate';
      return `
        <tr>
          <td class="mono" style="font-weight:800;color:#0A1F44;white-space:nowrap;">${esc(a.code)}</td>
          <td style="white-space:nowrap;">
            <span class="badge ${pCls}">${esc(a.priority)}</span>
            <span class="badge badge-navy" style="margin-left:0.2rem;">${esc(a.category)}</span>
          </td>
          <td>
            <div style="font-weight:700;color:#0A1F44;">${esc(a.title)}</div>
            <div style="font-size:0.8rem;color:#475569;margin-top:0.2rem;">${esc(a.description)}</div>
            ${a.notes ? `<div style="font-size:0.76rem;color:#1D4ED8;margin-top:0.25rem;">💡 ${esc(a.notes)}</div>` : ''}
          </td>
          <td style="white-space:nowrap;font-weight:600;font-size:0.83rem;">${esc(a.owner)}</td>
          <td class="mono" style="white-space:nowrap;font-weight:700;color:#B45309;">${esc(a.due_date)}</td>
          <td>
            <select class="form-control action-status-select" data-code="${esc(a.code)}" style="min-width:105px;padding:0.28rem 0.5rem;font-size:0.78rem;font-weight:700;">
              <option value="todo" ${a.status === 'todo' ? 'selected' : ''}>○ 待辦</option>
              <option value="doing" ${a.status === 'doing' ? 'selected' : ''}>◐ 執行中</option>
              <option value="done" ${a.status === 'done' ? 'selected' : ''}>✓ 已完成</option>
              <option value="blocked" ${a.status === 'blocked' ? 'selected' : ''}>✕ 卡關</option>
            </select>
          </td>
        </tr>`;
    }).join('');

    tbody.querySelectorAll('.action-status-select').forEach(sel => {
      sel.addEventListener('change', async function () {
        const code = this.dataset.code;
        const status = this.value;
        const item = state.actions.find(x => x.code === code);
        if (item) item.status = status;
        renderActions();
        if (state.isCloud) {
          try { await SB.updateAction(code, { status }); }
          catch (e) { alert('雲端同步失敗：' + e.message); }
        }
      });
    });
  }

  // 6. 渲染團隊紀要
  function renderNotes() {
    const el = document.getElementById('notesGrid');
    if (!el) return;
    el.innerHTML = state.notes.map(n => `
      <div class="card card-accent-blue" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.65rem;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
            <span class="badge badge-navy mono">${esc(n.meeting_code)}｜${esc(n.category)}</span>
            <span class="mono" style="font-size:0.72rem;color:#64748B;">${esc((n.created_at || '').slice(0, 10))}</span>
          </div>
          <h3 style="font-size:0.96rem;">${esc(n.title)}</h3>
          <p style="font-size:0.84rem;color:#334155;margin:0.35rem 0 0;">${esc(n.content)}</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;color:#64748B;padding-top:0.5rem;border-top:1px solid #E2E8F0;">
          <span>撰寫：${esc(n.author_name)}</span>
          ${state.isCloud && n.id ? `<button class="btn btn-outline btn-sm del-note-btn" data-id="${esc(n.id)}" style="padding:0.15rem 0.45rem;font-size:0.72rem;">刪除</button>` : ''}
        </div>
      </div>`).join('');

    el.querySelectorAll('.del-note-btn').forEach(btn => {
      btn.addEventListener('click', async function () {
        if (!confirm('確定刪除此筆紀要？')) return;
        try {
          await SB.deleteNote(this.dataset.id);
          state.notes = state.notes.filter(x => x.id !== this.dataset.id);
          renderNotes();
        } catch (e) { alert('刪除失敗：' + e.message); }
      });
    });
  }

  // 7. 20年 DCF 互動試算器（與 Python 實測公式完全一致）
  function calcIrr(cf) {
    let low = -0.45, high = 0.8;
    for (let i = 0; i < 80; i++) {
      const mid = (low + high) / 2;
      let npv = 0;
      for (let t = 0; t < cf.length; t++) npv += cf[t] / Math.pow(1 + mid, t);
      if (npv > 0) low = mid; else high = mid;
    }
    return ((low + high) / 2) * 100;
  }

  function runSimulator() {
    const mw = parseFloat(document.getElementById('inMw').value);
    const cppaRatio = parseFloat(document.getElementById('inCppaRatio').value) / 100;
    const fitRatio = 1 - cppaRatio;
    const cppaPrice = parseFloat(document.getElementById('inCppaPrice').value);
    const rebateRate = parseFloat(document.getElementById('inRebate').value) / 100;
    const gridM = parseFloat(document.getElementById('inGrid').value);
    const rockM = parseFloat(document.getElementById('inRock').value);
    const renewYrs = parseInt(document.getElementById('inRenew').value, 10);
    const freeRentEl = document.getElementById('inFreeRent');
    const free2YrRent = freeRentEl ? freeRentEl.checked : true;

    document.getElementById('valMw').textContent = `${mw.toFixed(1)} MWp`;
    document.getElementById('valCppaRatio').textContent = `${Math.round(cppaRatio * 100)}%`;
    document.getElementById('valCppaPrice').textContent = `${cppaPrice.toFixed(2)} 元`;
    document.getElementById('valRebate').textContent = `${(rebateRate * 100).toFixed(1)}%${rebateRate <= 0.20001 ? ' ⚠ 須超過20%' : ''}`;
    document.getElementById('valGrid').textContent = `${gridM} M ${gridM >= 220 ? '（自建161kV）' : '（泰源22.8kV）'}`;
    document.getElementById('valRock').textContent = `${rockM} M`;
    document.getElementById('valRenew').textContent = renewYrs === 0 ? '0 年（基本 20 年租期）' : `+${renewYrs} 年（合計 ${20 + renewYrs} 年）`;

    const kwp = mw * 1000;
    const epcPerKw = mw >= 25 ? 41500 : 43000;
    const kwhPerKw = mw >= 25 ? 1450 : 1420;
    const epcM = (kwp * epcPerKw) / 1e6;
    const capexM = epcM + rockM + gridM;
    const fitPrice = 3.7139;
    const wheelFee = 0.15;
    const baseRentM = 17.892;
    const seawallM = 1.55232;
    const cpi = 0.02;
    const omPerKw = mw >= 25 ? 600 : 650;
    const insRate = 0.0055;
    const debtRatio = 0.70, debtRate = 0.028, debtYears = 15;
    const debtAmt = capexM * debtRatio;
    const annuity = debtAmt * (debtRate * Math.pow(1 + debtRate, debtYears)) / (Math.pow(1 + debtRate, debtYears) - 1);

    const pCF = [-capexM];
    const eCF = [-capexM * (1 - debtRatio)];
    let totalRebate = 0;
    let yr3Rev = 0, yr3Gov = 0, yr3Ebitda = 0;
    const totalYears = 20 + renewYrs;

    for (let yr = 1; yr <= totalYears; yr++) {
      const genFactor = yr === 1 ? 0 : (yr === 2 ? 0.5 : 1.0);
      const deg = Math.pow(1 - 0.0055, Math.max(0, yr - 2));
      const genMwh = mw * kwhPerKw * deg * genFactor;
      const blendNet = fitRatio * fitPrice + cppaRatio * (cppaPrice - wheelFee);
      const blendGross = fitRatio * fitPrice + cppaRatio * Math.max(cppaPrice, fitPrice);
      const revM = (genMwh * blendNet) / 1000;
      const rentM = (free2YrRent && yr <= 2) ? 0 : baseRentM * Math.pow(1 + cpi, yr - 1);
      const rebateM = yr >= 3 ? ((genMwh * blendGross) / 1000) * rebateRate : 0;
      const omM = ((kwp * omPerKw) / 1e6) * (yr <= 2 ? genFactor : 1);
      const insM = epcM * insRate;
      const ebitda = revM - (rentM + seawallM + rebateM + omM + insM);
      const dep = (yr >= 3 && yr <= 20) ? capexM / 18 : 0;
      const tax = Math.max(0, (ebitda - dep) * 0.20);
      const fcf = ebitda - tax;
      const ds = (yr >= 3 && yr <= 2 + debtYears) ? annuity : 0;

      pCF.push(fcf);
      eCF.push(fcf - ds);
      totalRebate += rebateM;
      if (yr === 3) {
        yr3Rev = revM;
        yr3Gov = rentM + seawallM + rebateM;
        yr3Ebitda = ebitda;
      }
    }

    const pirr = calcIrr(pCF);
    const eirr = calcIrr(eCF);
    const dscr = yr3Ebitda / annuity;
    const govPct = (yr3Gov / yr3Rev) * 100;

    document.getElementById('outCapex').textContent = `NT$ ${(capexM / 100).toFixed(2)} 億`;
    document.getElementById('outCapexKw').textContent = `${Math.round((capexM * 1e6) / kwp).toLocaleString()} 元/kWp`;
    document.getElementById('outYr3Rev').textContent = `${(yr3Rev / 100).toFixed(2)} 億 / ${govPct.toFixed(1)}%`;
    document.getElementById('outGovCut').textContent = `租金+海堤+回饋：${Math.round(yr3Gov * 100).toLocaleString()} 萬/年`;
    document.getElementById('outPirr').textContent = `${pirr >= 0 ? '+' : ''}${pirr.toFixed(2)}%`;
    document.getElementById('outDscr').textContent = `第 3 年 DSCR：${dscr.toFixed(2)}x`;
    document.getElementById('outEirr').textContent = `${eirr >= 0 ? '+' : ''}${eirr.toFixed(2)}%`;
    document.getElementById('outRebateTotal').textContent = `累計回饋金：${(totalRebate / 100).toFixed(2)} 億元`;

    const vBox = document.getElementById('simVerdictBox');
    const vTitle = document.getElementById('simVerdictTitle');
    if (eirr >= 8.0 && dscr >= 1.35) {
      vBox.style.background = '#ECFDF5'; vBox.style.borderColor = '#059669';
      vTitle.style.color = '#065F46';
      vTitle.textContent = '✓ GO（達標可投資）：Equity IRR ≥ 8% 且 DSCR 滿足聯貸門檻';
    } else if (eirr >= 5.0 && dscr >= 1.25) {
      vBox.style.background = '#FFFBEB'; vBox.style.borderColor = '#D97706';
      vTitle.style.color = '#92400E';
      vTitle.textContent = '▲ CONDITIONAL-GO（邊際可行）：須搭配續租 3~5 年或再壓低 CAPEX/回饋金';
    } else {
      vBox.style.background = '#FEF2F2'; vBox.style.borderColor = '#DC2626';
      vTitle.style.color = '#991B1B';
      vTitle.textContent = '✕ NO-GO（財務不可行）：IRR 或銀行融資 DSCR 不足，建議放棄投標';
    }
  }

  // 8. 全域關鍵字檢索引擎
  function buildSearchCorpus() {
    const corpus = [];
    DATA.slides.forEach(s => {
      corpus.push({
        type: 'M01 簡報', badge: 'badge-gold',
        title: `Slide ${s.no}｜${s.section}：${s.actionTitle}`,
        text: `${s.subtitle} ${JSON.stringify(s.bullets || '')} ${JSON.stringify(s.scqa || '')} ${JSON.stringify(s.tableRows || '')} ${s.notes?.hook || ''} ${s.notes?.core || ''}`,
        url: `briefings/m01-dd-executive-briefing.html#slide-${s.no}`
      });
    });
    ['legal', 'financial', 'technical'].forEach(k => {
      const label = k === 'legal' ? '法律 DD' : k === 'financial' ? '財務 DD' : '技術 DD';
      DATA.ddPillars[k].forEach(it => {
        corpus.push({
          type: label, badge: 'badge-navy',
          title: `${it.id}｜${it.title}（${it.clause}）`,
          text: `${it.detail} ${it.mitigation}`,
          url: '#pillars'
        });
      });
    });
    state.gates.forEach(g => {
      corpus.push({
        type: '決策關卡', badge: 'badge-red',
        title: `${g.code}｜${g.title}（${g.dimension}）`,
        text: `${g.threshold_rule} ${g.evidence_summary}`,
        url: '#gates'
      });
    });
    state.actions.forEach(a => {
      corpus.push({
        type: '行動方案', badge: 'badge-blue',
        title: `${a.code} [${a.priority}/${a.category}] ${a.title}`,
        text: `${a.description} ${a.notes} ${a.owner} ${a.due_date}`,
        url: '#actions'
      });
    });
    state.meetings.forEach(m => {
      corpus.push({
        type: '會議簡報', badge: 'badge-green',
        title: `${m.code}｜${m.title}（${m.meeting_date}）`,
        text: `${m.summary} ${(m.tags || []).join(' ')} ${m.presenter}`,
        url: m.briefing_url || '#meetings'
      });
    });
    state.notes.forEach(n => {
      corpus.push({
        type: '團隊紀要', badge: 'badge-slate',
        title: `${n.meeting_code} [${n.category}] ${n.title}`,
        text: `${n.content} ${n.author_name}`,
        url: '#notes'
      });
    });
    (DATA.crossAudit || []).forEach(c => {
      corpus.push({
        type: '雙報告定調', badge: 'badge-green',
        title: `${c.dim}｜${c.winner}`,
        text: c.adopted.join(' '),
        url: '#cross-audit'
      });
    });
    return corpus;
  }

  function highlight(text, q) {
    if (!q) return esc(text);
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return esc(text).replace(re, '<mark>$1</mark>');
  }

  function runGlobalSearch(qRaw) {
    const q = (qRaw || '').trim();
    const resEl = document.getElementById('searchResults');
    const cntEl = document.getElementById('searchResultCount');
    const corpus = buildSearchCorpus();
    const hits = !q ? corpus.slice(0, 8) : corpus.filter(c => (c.title + ' ' + c.text).toLowerCase().includes(q.toLowerCase()));
    cntEl.textContent = q ? `共檢索到 ${hits.length} 筆符合「${q}」的資料` : `建議輸入關鍵字檢索全站 ${corpus.length} 筆結構化知識（以下顯示精選條目）`;
    if (!hits.length) {
      resEl.innerHTML = `<div style="padding:1.5rem;text-align:center;color:#64748B;">查無「${esc(q)}」相關內容，建議嘗試「環評」、「韋能」、「泰源」、「卵塊石」、「便橋」等關鍵字。</div>`;
      return;
    }
    resEl.innerHTML = hits.slice(0, 20).map(h => {
      const snippet = h.text.length > 150 ? h.text.slice(0, 150) + '…' : h.text;
      return `
        <a href="${esc(h.url)}" class="search-result-item" data-jump="${esc(h.url)}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.25rem;">
            <span class="badge ${h.badge}">${esc(h.type)}</span>
            <span style="font-size:0.72rem;color:#2563EB;">點擊前往 →</span>
          </div>
          <div style="font-weight:800;font-size:0.9rem;color:#0A1F44;margin-bottom:0.2rem;">${highlight(h.title, q)}</div>
          <div style="font-size:0.8rem;color:#475569;">${highlight(snippet, q)}</div>
        </a>`;
    }).join('');

    resEl.querySelectorAll('.search-result-item').forEach(a => {
      a.addEventListener('click', () => {
        if (a.getAttribute('href').startsWith('#')) {
          document.getElementById('searchModal').classList.remove('open');
        }
      });
    });
  }

  // 9. Supabase 同步狀態與 Auth UI
  async function syncFromSupabase(user) {
    const dot = document.getElementById('syncDot');
    const title = document.getElementById('syncTitle');
    const desc = document.getElementById('syncDesc');
    const authBtn = document.getElementById('authBtn');
    const loggedInBox = document.getElementById('authLoggedInBox');
    const authForm = document.getElementById('authForm');

    if (user) {
      state.isCloud = true;
      dot.className = 'sync-dot online';
      title.textContent = `Supabase 雲端即時同步中（${user.email}）`;
      desc.textContent = 'RLS 行級安全已驗證，所有操作即時寫入 PostgreSQL。';
      authBtn.textContent = '👤 團隊帳號';
      loggedInBox.style.display = 'block';
      authForm.style.display = 'none';
      document.getElementById('authUserEmail').textContent = user.email;

      const remote = await SB.loadAll();
      if (remote) {
        if (remote.gates.length) state.gates = remote.gates;
        if (remote.actions.length) state.actions = remote.actions;
        if (remote.meetings.length) state.meetings = remote.meetings;
        if (remote.notes.length) state.notes = remote.notes;
        renderGates(); renderActions(); renderMeetings(); renderNotes();
      }
    } else {
      state.isCloud = false;
      dot.className = 'sync-dot preview';
      title.textContent = '預覽模式（已載入完整 DD 基準知識庫）';
      desc.textContent = '登入團隊帳號後即可與 Supabase PostgreSQL（RLS 保護）即時雙向同步關卡、行動、會議與紀要。';
      authBtn.textContent = '🔐 團隊登入';
      loggedInBox.style.display = 'none';
      authForm.style.display = 'block';
    }
  }

  // 事件綁定
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tabs[data-tabgroup]').forEach(group => {
      group.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const parent = group.parentElement;
          parent.querySelectorAll(':scope > .tab-panel').forEach(p => p.classList.remove('active'));
          const target = document.getElementById('tab-' + btn.dataset.tab);
          if (target) target.classList.add('active');
        });
      });
    });

    // Action category filter
    document.querySelectorAll('#actionCatFilters .tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#actionCatFilters .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.actionCat = btn.dataset.cat;
        renderActions();
      });
    });

    // Simulator sliders & presets
    ['inMw', 'inCppaRatio', 'inCppaPrice', 'inRebate', 'inGrid', 'inRock', 'inRenew'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', runSimulator);
    });
    document.getElementById('inFreeRent')?.addEventListener('change', runSimulator);
    const presets = {
      s1: { inMw: 21, inCppaRatio: 30, inCppaPrice: 5.0, inRebate: 20.1, inGrid: 95, inRock: 66, inRenew: 0 },
      s3: { inMw: 26, inCppaRatio: 100, inCppaPrice: 5.5, inRebate: 20.1, inGrid: 105, inRock: 66, inRenew: 0 },
      s4: { inMw: 26, inCppaRatio: 100, inCppaPrice: 5.5, inRebate: 20.1, inGrid: 280, inRock: 66, inRenew: 0 },
      s5: { inMw: 26, inCppaRatio: 100, inCppaPrice: 5.5, inRebate: 25.0, inGrid: 105, inRock: 66, inRenew: 0 }
    };
    document.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.preset];
        Object.entries(p).forEach(([k, v]) => { document.getElementById(k).value = v; });
        runSimulator();
      });
    });

    // Modals open/close
    const openModal = id => document.getElementById(id).classList.add('open');
    const closeModal = id => document.getElementById(id).classList.remove('open');
    document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.close)));
    document.querySelectorAll('.modal-backdrop').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); }));

    // Search Modal
    const openSearch = () => {
      openModal('searchModal');
      const inp = document.getElementById('globalSearchInput');
      inp.focus();
      runGlobalSearch(inp.value);
    };
    document.getElementById('openSearchBtn').addEventListener('click', openSearch);
    document.getElementById('heroSearchBtn').addEventListener('click', openSearch);
    document.getElementById('globalSearchInput').addEventListener('input', e => runGlobalSearch(e.target.value));
    document.querySelectorAll('.search-chip').forEach(c => {
      c.addEventListener('click', () => {
        document.getElementById('globalSearchInput').value = c.dataset.kw;
        runGlobalSearch(c.dataset.kw);
      });
    });

    window.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      else if (e.key === 'Escape') { document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open')); }
    });

    // Auth Modal
    document.getElementById('authBtn').addEventListener('click', () => openModal('authModal'));
    document.getElementById('authForm').addEventListener('submit', async e => {
      e.preventDefault();
      const msg = document.getElementById('authMsg');
      msg.textContent = '驗證中...';
      try {
        const user = await SB.signIn(document.getElementById('authEmail').value.trim(), document.getElementById('authPassword').value);
        msg.textContent = '';
        await syncFromSupabase(user);
        closeModal('authModal');
      } catch (err) { msg.textContent = '登入失敗：' + err.message; }
    });
    document.getElementById('signUpBtn').addEventListener('click', async () => {
      const msg = document.getElementById('authMsg');
      msg.textContent = '建立帳號中...';
      try {
        await SB.signUp(document.getElementById('authEmail').value.trim(), document.getElementById('authPassword').value);
        msg.style.color = '#059669';
        msg.textContent = '✓ 註冊成功！若專案啟用信箱驗證，請至信箱確認後登入。';
      } catch (err) { msg.style.color = '#DC2626'; msg.textContent = '註冊失敗：' + err.message; }
    });
    document.getElementById('signOutBtn').addEventListener('click', async () => {
      await SB.signOut();
      await syncFromSupabase(null);
      closeModal('authModal');
    });

    // Add Meeting
    document.getElementById('openAddMeetingBtn').addEventListener('click', () => openModal('addMeetingModal'));
    document.getElementById('addMeetingForm').addEventListener('submit', async e => {
      e.preventDefault();
      const item = {
        code: document.getElementById('mCode').value.trim(),
        meeting_date: document.getElementById('mDate').value,
        title: document.getElementById('mTitle').value.trim(),
        presenter: document.getElementById('mPresenter').value.trim(),
        briefing_url: document.getElementById('mUrl').value.trim(),
        summary: document.getElementById('mSummary').value.trim(),
        status: 'scheduled', duration_min: 10, slide_count: 10,
        tags: document.getElementById('mTags').value.split(',').map(s => s.trim()).filter(Boolean)
      };
      if (state.isCloud) {
        try { const saved = await SB.insertMeeting(item); state.meetings.push(saved); }
        catch (err) { alert('寫入 Supabase 失敗：' + err.message); return; }
      } else {
        state.meetings.push(item);
      }
      renderMeetings();
      closeModal('addMeetingModal');
      e.target.reset();
    });

    // Add Action
    document.getElementById('openAddActionBtn').addEventListener('click', () => openModal('addActionModal'));
    document.getElementById('addActionForm').addEventListener('submit', async e => {
      e.preventDefault();
      const item = {
        code: document.getElementById('aCode').value.trim(),
        category: document.getElementById('aCat').value,
        priority: document.getElementById('aPrio').value,
        title: document.getElementById('aTitle').value.trim(),
        owner: document.getElementById('aOwner').value.trim(),
        due_date: document.getElementById('aDue').value,
        description: document.getElementById('aDesc').value.trim(),
        status: 'todo', notes: ''
      };
      if (state.isCloud) {
        try { const saved = await SB.insertAction(item); state.actions.push(saved); }
        catch (err) { alert('寫入 Supabase 失敗：' + err.message); return; }
      } else {
        state.actions.push(item);
      }
      renderActions();
      closeModal('addActionModal');
      e.target.reset();
    });

    // Add Note
    document.getElementById('openAddNoteBtn').addEventListener('click', () => openModal('addNoteModal'));
    document.getElementById('addNoteForm').addEventListener('submit', async e => {
      e.preventDefault();
      const item = {
        meeting_code: document.getElementById('nMeeting').value.trim() || 'M01',
        category: document.getElementById('nCat').value,
        author_name: document.getElementById('nAuthor').value.trim(),
        title: document.getElementById('nTitle').value.trim(),
        content: document.getElementById('nContent').value.trim()
      };
      if (state.isCloud) {
        try { const saved = await SB.insertNote(item); state.notes.unshift(saved); }
        catch (err) { alert('寫入 Supabase 失敗：' + err.message); return; }
      } else {
        state.notes.unshift({ ...item, created_at: new Date().toISOString() });
      }
      renderNotes();
      closeModal('addNoteModal');
      e.target.reset();
    });
  }

  // 初始化
  mountSVGs();
  renderCrossAudit();
  initLiveMap();
  renderPillars();
  renderMeetings();
  renderGates();
  renderActions();
  renderNotes();
  runSimulator();
  bindEvents();

  if (SB) {
    SB.getUser().then(u => syncFromSupabase(u));
    SB.onAuthChange(u => syncFromSupabase(u));
  }
})();
