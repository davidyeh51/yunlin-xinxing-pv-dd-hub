/**
 * 雲林離島式基礎產業園區新興區東二區 (新興段 286-9) 太陽光電招租案 DD
 * 6 張麥肯錫風格原創重繪高精度 SVG 圖表（v2.0：全面對齊 OpenStreetMap / WGS84 真實地理座標、比例尺與商工登記鏈）
 */
window.DD_SVGS = {
  // SVG 1: 新興區東二區坵塊空間配置與卵塊石搬運重繪圖（對齊 OSM way/102247970 真實島型輪廓與 WP1-WP4 WGS84 座標）
  siteBoulderLayout: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 530" role="img" aria-label="雲林離島工業區新興區東二區真實地理座標坵塊劃分與卵塊石搬運配置圖">
  <defs>
    <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#DBEAFE"/>
      <stop offset="100%" stop-color="#BFDBFE"/>
    </linearGradient>
    <pattern id="rockHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="#B45309" stroke-width="2.5"/>
    </pattern>
    <marker id="arrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#D97706"/>
    </marker>
  </defs>
  <rect width="960" height="530" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="56" rx="12" fill="#0A1F44"/>
  <rect x="0" y="44" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="24" fill="#FDE68A" font-size="11" font-weight="700" font-family="Noto Sans TC, sans-serif">v2.0 真實地理座標校正｜對齊 OSM way/102247970 與官方 TWD97 WP1~WP4 (正北朝上)</text>
  <text x="24" y="45" fill="#FFFFFF" font-size="15.5" font-weight="800" font-family="Noto Sans TC, sans-serif">286-9 (23.7281°N, 120.1648°E) 須先自費 6,600 萬搬空 39.5 萬方卵塊石至北側，始得釋出 21 公頃</text>

  <!-- 背景海域與真實經緯度格網 -->
  <rect x="24" y="72" width="600" height="434" rx="10" fill="url(#seaGrad)" stroke="#93C5FD" stroke-width="1.5"/>
  <!-- 經緯度格線 -->
  <g stroke="#93C5FD" stroke-width="0.8" stroke-dasharray="3,3" opacity="0.8">
    <line x1="24" y1="130" x2="624" y2="130"/>
    <line x1="24" y1="240" x2="624" y2="240"/>
    <line x1="24" y1="350" x2="624" y2="350"/>
    <line x1="24" y1="455" x2="624" y2="455"/>
    <line x1="150" y1="72" x2="150" y2="506"/>
    <line x1="330" y1="72" x2="330" y2="506"/>
    <line x1="510" y1="72" x2="510" y2="506"/>
  </g>
  <g fill="#1E40AF" font-size="9" font-family="JetBrains Mono, monospace" opacity="0.85">
    <text x="30" y="127">23.738°N</text><text x="30" y="237">23.732°N</text><text x="30" y="347">23.726°N</text><text x="30" y="452">23.720°N</text>
    <text x="154" y="500">120.155°E</text><text x="334" y="500">120.162°E</text><text x="514" y="500">120.169°E</text>
  </g>

  <!-- 指北針與比例尺 -->
  <g transform="translate(56, 100)">
    <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0A1F44" stroke-width="1.5"/>
    <polygon points="0,-12 4,3 0,0 -4,3" fill="#DC2626"/>
    <polygon points="0,12 4,3 0,0 -4,3" fill="#0A1F44"/>
    <text x="0" y="-18" text-anchor="middle" fill="#0A1F44" font-size="9.5" font-weight="900">N</text>
  </g>
  <g transform="translate(46, 476)">
    <line x1="0" y1="0" x2="80" y2="0" stroke="#0A1F44" stroke-width="2.5"/>
    <line x1="0" y1="-4" x2="0" y2="4" stroke="#0A1F44" stroke-width="2"/>
    <line x1="80" y1="-4" x2="80" y2="4" stroke="#0A1F44" stroke-width="2"/>
    <text x="40" y="-6" text-anchor="middle" fill="#0A1F44" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace">約 500 公尺</text>
  </g>

  <!-- 中華白海豚重要棲息環境警示帶 -->
  <rect x="88" y="76" width="526" height="19" rx="4" fill="#0D9488" opacity="0.24"/>
  <text x="351" y="89" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="800" font-family="Noto Sans TC, sans-serif">▲ 北側外海緊鄰：中華白海豚野生動物重要棲息環境（環境敏感查核點）</text>

  <!-- 東側新興水道與陸域海岸 -->
  <path d="M555,105 L530,485 L624,485 L624,105 Z" fill="#E2E8F0" opacity="0.72"/>
  <text x="590" y="210" fill="#475569" font-size="11" font-weight="700" writing-mode="tb">台西鄉陸域（魚塭／五條港）</text>
  <text x="519" y="232" fill="#1E40AF" font-size="13" font-weight="800" writing-mode="tb">新興水道</text>

  <!-- 東二區填海造陸真實輪廓 (OSM way/102247970: 北寬偏東傾7.5°) -->
  <polygon points="205,112 500,136 458,452 150,432" fill="#FEF3C7" stroke="#0A1F44" stroke-width="2.5"/>
  <!-- 北/西側臨時海堤 -->
  <polyline points="150,432 205,112 500,136" fill="none" stroke="#DC2626" stroke-width="4" stroke-dasharray="9,4"/>
  <rect x="44" y="255" width="124" height="44" rx="6" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.5"/>
  <text x="52" y="273" fill="#DC2626" font-size="10.5" font-weight="800">北/西側臨時海堤</text>
  <text x="52" y="289" fill="#334155" font-size="9.5">維護費 0.616 元/m²/月</text>

  <!-- 已出租坵塊 286-11 (北) 與 286-10 (南)：碩力光能 271.968 MW -->
  <line x1="178" y1="274" x2="386" y2="292" stroke="#92400E" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="218" y="200" fill="#92400E" font-size="13.5" font-weight="800">286-11 地號</text>
  <text x="218" y="219" fill="#78350F" font-size="11" font-weight="700">碩力光能 (統編 76868305)</text>
  <text x="218" y="236" fill="#78350F" font-size="10">雲林新興發電廠北區 (2020/04簽約)</text>

  <text x="202" y="340" fill="#92400E" font-size="13.5" font-weight="800">286-10 地號</text>
  <text x="202" y="359" fill="#78350F" font-size="11" font-weight="700">合計 226 公頃 / 271.968 MW</text>
  <text x="202" y="376" fill="#78350F" font-size="10">OSM 中心：23.7279°N, 120.1607°E</text>

  <!-- 碩力 161kV 自備特高壓變電站位置（實測空拍位於286-10東南側橋頭旁） -->
  <rect x="380" y="388" width="84" height="34" rx="5" fill="#FFFFFF" stroke="#B45309" stroke-width="2"/>
  <text x="386" y="403" fill="#B45309" font-size="9.5" font-weight="800">⚡ 碩力161kV站</text>
  <text x="386" y="416" fill="#64748B" font-size="8.5">自備站(無共站權)</text>

  <!-- 286-12 卵塊石堆置區 (3.94 ha) -->
  <polygon points="410,129 495,136 491,164 406,157" fill="url(#rockHatch)" stroke="#B45309" stroke-width="2"/>
  <rect x="418" y="135" width="66" height="19" rx="3" fill="#FFFFFF" opacity="0.93"/>
  <text x="424" y="148" fill="#B45309" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">286-12</text>

  <!-- 286-9 北側堆置區 (13.66 ha, WP1-WP4) -->
  <polygon points="396,172 488,180 475,264 383,256" fill="url(#rockHatch)" stroke="#B45309" stroke-width="2"/>
  <rect x="398" y="196" width="76" height="40" rx="4" fill="#FFFFFF" opacity="0.94"/>
  <text x="405" y="212" fill="#B45309" font-size="10" font-weight="800">286-9 北側</text>
  <text x="405" y="227" fill="#78350F" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">13.66 ha 堆石</text>
  <circle cx="488" cy="180" r="4" fill="#DC2626"/><text x="493" y="180" fill="#DC2626" font-size="8.5" font-weight="800">WP1</text>
  <circle cx="475" cy="264" r="4" fill="#DC2626"/><text x="480" y="268" fill="#DC2626" font-size="8.5" font-weight="800">WP2</text>
  <circle cx="383" cy="256" r="4" fill="#DC2626"/><text x="358" y="260" fill="#DC2626" font-size="8.5" font-weight="800">WP3</text>
  <circle cx="396" cy="172" r="4" fill="#DC2626"/><text x="371" y="174" fill="#DC2626" font-size="8.5" font-weight="800">WP4</text>

  <!-- 本次公告出租坵塊：286-9 南側 21 公頃 -->
  <polygon points="383,256 475,264 460,382 368,374" fill="#2563EB" fill-opacity="0.86" stroke="#0A1F44" stroke-width="2.5"/>
  <text x="387" y="302" fill="#FFFFFF" font-size="12.5" font-weight="900">本案招租標的</text>
  <text x="386" y="321" fill="#FDE68A" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">286-9 (南側)</text>
  <text x="392" y="340" fill="#FFFFFF" font-size="12.5" font-weight="800">暫定 21 公頃</text>
  <text x="386" y="357" fill="#DBEAFE" font-size="9.5" font-family="JetBrains Mono, monospace">23.7281°N, 120.1648°E</text>

  <!-- 搬運箭頭 -->
  <path d="M427,282 C437,262 439,252 441,240" fill="none" stroke="#F59E0B" stroke-width="3.5" marker-end="url(#arrowGold)"/>

  <!-- 286-8 維持現況區 -->
  <polygon points="295,418 446,429 443,450 292,439" fill="url(#rockHatch)" stroke="#64748B" stroke-width="1.5"/>
  <rect x="338" y="424" width="66" height="17" rx="3" fill="#FFFFFF" opacity="0.92"/>
  <text x="343" y="436" fill="#334155" font-size="9" font-weight="700">286-8 現況</text>

  <!-- 南施工便橋往東接中央路 (真實方位：南側東向跨新興水道) -->
  <path d="M454,428 L552,442 L618,452" fill="none" stroke="#DC2626" stroke-width="5" stroke-dasharray="7,3"/>
  <rect x="444" y="454" width="174" height="44" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>
  <text x="452" y="470" fill="#991B1B" font-size="10" font-weight="800">⚠ 施工便橋 → 接台西中央路</text>
  <text x="452" y="484" fill="#7F1D1D" font-size="9">須知62點10T(碩力維護) vs 附錄160T</text>
  <text x="452" y="494" fill="#991B1B" font-size="8.5">往東 2.85km 抵台西D/S・3.5km 抵泰源</text>

  <!-- 右側量化數據卡 -->
  <rect x="642" y="72" width="294" height="434" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="660" y="98" fill="#0A1F44" font-size="13.5" font-weight="800">WGS84 實測座標與土方關鍵數據</text>
  <line x1="660" y1="108" x2="918" y2="108" stroke="#E2E8F0" stroke-width="1.5"/>

  <rect x="660" y="118" width="258" height="68" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="672" y="137" fill="#1E40AF" font-size="11" font-weight="800">① 286-9 實租範圍（TWD97 換算）</text>
  <text x="672" y="154" fill="#334155" font-size="10">• 286-9 總計 34.66 ha → 扣北側 13.66 ha</text>
  <text x="672" y="169" fill="#334155" font-size="10">• 實租南側 21 ha 中心：23.7281°N, 120.1648°E</text>
  <text x="672" y="182" fill="#1D4ED8" font-size="9.5" font-weight="700">★ 實際面積待搬運後地政分割實測結算</text>

  <rect x="660" y="194" width="258" height="86" rx="8" fill="#FEF3C7" stroke="#FCD34D"/>
  <text x="672" y="213" fill="#92400E" font-size="11" font-weight="800">② 強制搬運土方（手冊估 6,600 萬）</text>
  <text x="672" y="230" fill="#78350F" font-size="10" font-family="JetBrains Mono, monospace">• 卵塊石：395,545 m³ (加286-12共40.9萬m³)</text>
  <text x="672" y="245" fill="#78350F" font-size="10" font-family="JetBrains Mono, monospace">• 消波塊：2,184 塊 (含協克塊1,750塊)</text>
  <text x="672" y="260" fill="#78350F" font-size="10">• 規範：限高 ≤ 3m、邊坡 &lt; 1:1、退縮 ≥ 5m</text>
  <text x="672" y="274" fill="#B45309" font-size="9.5" font-weight="700">★ 依實作數量結算，須另編油料機具風險準備</text>

  <rect x="660" y="288" width="258" height="72" rx="8" fill="#FEE2E2" stroke="#FCA5A5"/>
  <text x="672" y="307" fill="#991B1B" font-size="11" font-weight="800">③ 地形起伏與便橋載重條文落差</text>
  <text x="672" y="324" fill="#7F1D1D" font-size="10">• 附圖2 測點 +0.78m ~ +12.5m，須整地排水</text>
  <text x="672" y="339" fill="#7F1D1D" font-size="10">• 須知62點「臨時便橋限10T」由碩力維護</text>
  <text x="672" y="353" fill="#7F1D1D" font-size="10">• 附錄三「南施工便橋限160T」須現場實測</text>

  <rect x="660" y="368" width="258" height="126" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="672" y="388" fill="#0A1F44" font-size="11" font-weight="800">④ 北側堆置區實測座標 (WGS84 / TWD97)</text>
  <text x="672" y="406" fill="#334155" font-size="9.5" font-family="JetBrains Mono, monospace">WP1: 23.734786, 120.167246 (NE)</text>
  <text x="672" y="422" fill="#334155" font-size="9.5" font-family="JetBrains Mono, monospace">WP2: 23.730909, 120.166718 (SE)</text>
  <text x="672" y="438" fill="#334155" font-size="9.5" font-family="JetBrains Mono, monospace">WP3: 23.731264, 120.163646 (SW)</text>
  <text x="672" y="454" fill="#334155" font-size="9.5" font-family="JetBrains Mono, monospace">WP4: 23.735141, 120.164174 (NW)</text>
  <text x="672" y="473" fill="#1D4ED8" font-size="9.5" font-weight="700">✓ 座標已與 OSM / 衛星影像交叉套疊驗真</text>
  <text x="672" y="487" fill="#64748B" font-size="9">來源：核定手冊附圖1~3 × OpenStreetMap</text>
</svg>`,

  // SVG 2: 真實地理方位校正版 — 三大併網方案與附近最近升壓站空間路徑圖（依 OSM 實測座標與官方附錄四繪製）
  gridSubstationsMap: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="雲林新興區東二區真實地理方位最近升壓站與三大併網方案路徑圖">
  <defs>
    <marker id="arrRed2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#DC2626"/></marker>
    <marker id="arrPurp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7C3AED"/></marker>
    <marker id="arrSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#64748B"/></marker>
  </defs>
  <rect width="960" height="540" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="56" rx="12" fill="#0A1F44"/>
  <rect x="0" y="44" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="24" fill="#FDE68A" font-size="11" font-weight="700">v2.0 真實地理方位校正｜對齊 OSM way/1086362145 (台西 D/S) 與官方附錄四（正北朝上）</text>
  <text x="24" y="45" fill="#FFFFFF" font-size="15.5" font-weight="800">沿中央路向東：3.28km 抵台西 D/S（直線 2.98km）、3.5km 抵泰源共同升壓站、11.5km 抵台區 R/S</text>

  <!-- 真實投影地圖框 (Lon 120.15°E → 120.28°E, Lat 23.705°N → 23.745°N) -->
  <rect x="24" y="70" width="912" height="270" rx="10" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5"/>
  <!-- 西側台灣海峽與新興水道 (120.15~120.175E) -->
  <path d="M24,70 L205,70 L186,340 L24,340 Z" fill="#DBEAFE"/>
  <!-- 經緯度網格 -->
  <g stroke="#CBD5E1" stroke-width="0.8" stroke-dasharray="3,3">
    <line x1="24" y1="138" x2="936" y2="138"/>
    <line x1="24" y1="215" x2="936" y2="215"/>
    <line x1="24" y1="292" x2="936" y2="292"/>
    <line x1="165" y1="70" x2="165" y2="340"/>
    <line x1="370" y1="70" x2="370" y2="340"/>
    <line x1="575" y1="70" x2="575" y2="340"/>
    <line x1="780" y1="70" x2="780" y2="340"/>
  </g>
  <g fill="#64748B" font-size="8.8" font-family="JetBrains Mono, monospace">
    <text x="30" y="134">23.735°N</text><text x="30" y="211">23.725°N</text><text x="30" y="288">23.715°N</text>
    <text x="169" y="334">120.165°E</text><text x="374" y="334">120.195°E</text><text x="579" y="334">120.225°E</text><text x="784" y="334">120.255°E</text>
  </g>

  <!-- 指北針 & 比例尺 -->
  <g transform="translate(898, 100)">
    <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#0A1F44" stroke-width="1.5"/>
    <polygon points="0,-10 3.5,2 0,0 -3.5,2" fill="#DC2626"/>
    <text x="0" y="-16" text-anchor="middle" fill="#0A1F44" font-size="9" font-weight="900">N</text>
  </g>
  <g transform="translate(810, 326)">
    <line x1="0" y1="0" x2="95" y2="0" stroke="#0A1F44" stroke-width="2.5"/>
    <line x1="0" y1="-4" x2="0" y2="4" stroke="#0A1F44" stroke-width="2"/>
    <line x1="95" y1="-4" x2="95" y2="4" stroke="#0A1F44" stroke-width="2"/>
    <text x="47" y="-5" text-anchor="middle" fill="#0A1F44" font-size="8.8" font-weight="700" font-family="JetBrains Mono, monospace">約 1.5 km</text>
  </g>

  <!-- 主要省道／快速道路真實走向（西濱台61、台17、縣158甲） -->
  <path d="M510,70 L452,340" fill="none" stroke="#F59E0B" stroke-width="3.5" opacity="0.65"/>
  <text x="498" y="88" fill="#B45309" font-size="9.5" font-weight="800">台61 西濱快速</text>
  <path d="M565,70 L515,340" fill="none" stroke="#94A3B8" stroke-width="2.2" opacity="0.8"/>
  <text x="556" y="88" fill="#475569" font-size="9.5" font-weight="700">台17 線</text>
  <path d="M168,238 L372,254 L478,242 L532,226 L838,232" fill="none" stroke="#CBD5E1" stroke-width="8" opacity="0.85"/>
  <text x="235" y="268" fill="#475569" font-size="9.5" font-weight="700">台西鄉中央路（五條港漁港北側）</text>
  <text x="615" y="250" fill="#475569" font-size="9.5" font-weight="700">縣道 158 甲（往東勢／台區）</text>

  <!-- 中華白海豚敏感區標示 -->
  <rect x="34" y="75" width="164" height="18" rx="4" fill="#0D9488" opacity="0.25"/>
  <text x="40" y="88" fill="#0F766E" font-size="9" font-weight="800">▲ 中華白海豚棲地邊界</text>

  <!-- 新興區東二區島（依真實比例縮放） -->
  <polygon points="72,115 168,125 154,274 58,264" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
  <text x="68" y="160" fill="#92400E" font-size="10.5" font-weight="800">碩力光能</text>
  <text x="68" y="175" fill="#78350F" font-size="9.5" font-family="JetBrains Mono, monospace">271.97 MW</text>
  <!-- 碩力 161kV 自備站 -->
  <circle cx="152" cy="242" r="5" fill="#B45309" stroke="#FFFFFF" stroke-width="1.5"/>
  <text x="42" y="294" fill="#92400E" font-size="9" font-weight="800">⚡ 碩力自備161kV站(無共站權)</text>

  <!-- 本案 286-9 (21ha) -->
  <polygon points="134,158 164,161 158,220 128,217" fill="#1D4ED8" stroke="#0A1F44" stroke-width="2"/>
  <text x="148" y="148" text-anchor="middle" fill="#0A1F44" font-size="10.5" font-weight="900">本案 286-9 (21ha)</text>

  <!-- 路線 1 (紅虛線)：往南389.7m → 沿中央路東2.85km → 台西 D/S (3.28km, OSM 實測 23.7196, 120.1925) -->
  <polyline points="144,220 146,238 352,254" fill="none" stroke="#DC2626" stroke-width="3.2" stroke-dasharray="6,3" marker-end="url(#arrRed2)"/>
  <rect x="208" y="220" width="118" height="18" rx="4" fill="#FEE2E2"/>
  <text x="214" y="232" fill="#991B1B" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">路由 3.28km (紅線)</text>

  <!-- 台西 D/S (OSM 實測節點) -->
  <circle cx="358" cy="255" r="7" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
  <rect x="234" y="276" width="180" height="52" rx="7" fill="#FFFFFF" stroke="#DC2626" stroke-width="2"/>
  <text x="242" y="293" fill="#DC2626" font-size="11" font-weight="800">① 台電 161kV 台西 D/S</text>
  <text x="242" y="308" fill="#334155" font-size="9.5" font-family="JetBrains Mono, monospace">23.7196°N, 120.1925°E｜餘66MW</text>
  <text x="242" y="321" fill="#991B1B" font-size="9" font-weight="700">直線2.98km／路由3.28km・自建站過貴</text>

  <!-- 路線 2 (紫實線)：沿中央路東過台西D/S微偏北 → 泰源共同升壓站 (3.5km, 五港村中央路176號一帶) -->
  <polyline points="158,212 168,236 375,248 394,234" fill="none" stroke="#7C3AED" stroke-width="3.6" marker-end="url(#arrPurp)"/>
  <circle cx="400" cy="229" r="8" fill="#7C3AED" stroke="#FFFFFF" stroke-width="2"/>
  <rect x="268" y="114" width="206" height="84" rx="8" fill="#F5F3FF" stroke="#7C3AED" stroke-width="2.5"/>
  <line x1="392" y1="198" x2="400" y2="221" stroke="#7C3AED" stroke-width="1.8" stroke-dasharray="3,2"/>
  <rect x="394" y="104" width="74" height="18" rx="9" fill="#059669"/>
  <text x="404" y="116" fill="#FFFFFF" font-size="9.5" font-weight="800">★ 優先評估</text>
  <text x="278" y="136" fill="#5B21B6" font-size="11.5" font-weight="800">② 泰源共同升壓站 (民間)</text>
  <text x="278" y="152" fill="#1E293B" font-size="9.8" font-family="JetBrains Mono, monospace">路由 3.5 km｜22.8kV｜餘 49 MW</text>
  <text x="278" y="167" fill="#047857" font-size="9.5" font-weight="700">✓ 手冊唯一可研共同升壓站・無20MW限</text>
  <text x="278" y="182" fill="#6D28D9" font-size="9">五港村中央路176號帶(台西D/S東側鄰近)</text>
  <text x="278" y="193" fill="#475569" font-size="8.5">需協商第三方接入權、管路租金與自建外線</text>

  <!-- 路線 3 (灰虛線)：沿中央路跨台61、台17、縣158甲往正東 → 台區 R/S (11.5km) -->
  <polyline points="168,236 478,242 532,226 780,231" fill="none" stroke="#64748B" stroke-width="2.6" stroke-dasharray="5,4" marker-end="url(#arrSlate)"/>
  <rect x="572" y="206" width="144" height="18" rx="4" fill="#FFFFFF" stroke="#94A3B8"/>
  <text x="578" y="219" fill="#475569" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">路由 11.5km (埋管&gt;3年)</text>

  <circle cx="788" cy="231" r="7" fill="#64748B" stroke="#FFFFFF" stroke-width="2"/>
  <rect x="708" y="114" width="212" height="82" rx="8" fill="#FFFFFF" stroke="#64748B" stroke-width="1.8"/>
  <line x1="788" y1="196" x2="788" y2="224" stroke="#64748B" stroke-width="1.5" stroke-dasharray="3,2"/>
  <rect x="844" y="104" width="70" height="18" rx="9" fill="#DC2626"/>
  <text x="854" y="116" fill="#FFFFFF" font-size="9.5" font-weight="800">✕ 建議排除</text>
  <text x="718" y="135" fill="#334155" font-size="11.5" font-weight="800">③ 台電 台區 R/S (配電級)</text>
  <text x="718" y="151" fill="#475569" font-size="9.5" font-family="JetBrains Mono, monospace">路由 11.5km｜22.8kV 上限 20MW</text>
  <text x="718" y="166" fill="#DC2626" font-size="9.5" font-weight="700">✕ 2027年底完工・埋管&gt;3年逾30月紅線</text>
  <text x="718" y="182" fill="#DC2626" font-size="9">中央路地下管線密集，存無法開挖風險</text>

  <!-- 下方嚴謹比對矩陣（區分直線距離 vs 路由距離 vs 接入權） -->
  <g transform="translate(24, 354)">
    <rect width="912" height="168" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <rect width="912" height="32" rx="10" fill="#0A1F44"/>
    <rect y="22" width="912" height="10" fill="#0A1F44"/>
    <text x="16" y="21" fill="#FFFFFF" font-size="11" font-weight="700">候選併網節點</text>
    <text x="195" y="21" fill="#FFFFFF" font-size="11" font-weight="700">直線 / 規劃路由</text>
    <text x="335" y="21" fill="#FFFFFF" font-size="11" font-weight="700">電壓 / 手冊容量</text>
    <text x="470" y="21" fill="#FFFFFF" font-size="11" font-weight="700">關鍵接入權與時程限制</text>
    <text x="802" y="21" fill="#FDE68A" font-size="11" font-weight="700">DD 嚴謹判定</text>

    <rect x="1" y="32" width="910" height="34" fill="#F5F3FF"/>
    <text x="16" y="53" fill="#5B21B6" font-size="11" font-weight="800">泰源共同升壓站 (民間)</text>
    <text x="195" y="53" fill="#1E293B" font-size="10.5" font-family="JetBrains Mono, monospace">~3.2 / 3.5 km</text>
    <text x="335" y="53" fill="#047857" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">22.8kV / 餘49MW</text>
    <text x="470" y="53" fill="#334155" font-size="10">手冊唯一可研共同站；須洽接入權、租金與自建線</text>
    <text x="802" y="53" fill="#059669" font-size="10.5" font-weight="800">★ 優先洽談</text>

    <line x1="0" y1="66" x2="912" y2="66" stroke="#E2E8F0"/>
    <text x="16" y="87" fill="#0A1F44" font-size="11" font-weight="700">台電 台西 D/S (OSM驗證)</text>
    <text x="195" y="87" fill="#1E293B" font-size="10.5" font-family="JetBrains Mono, monospace">2.98 / 3.28 km</text>
    <text x="335" y="87" fill="#1D4ED8" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">161kV / 餘66MW</text>
    <text x="470" y="87" fill="#334155" font-size="10">最短規劃路線；但不預留容量且自建161kV逾2.8億</text>
    <text x="802" y="87" fill="#D97706" font-size="10.5" font-weight="800">▲ 經濟劣勢</text>

    <line x1="0" y1="100" x2="912" y2="100" stroke="#E2E8F0"/>
    <text x="16" y="121" fill="#0A1F44" font-size="11" font-weight="700">碩力 新興 161kV 自備站</text>
    <text x="195" y="121" fill="#64748B" font-size="10.5" font-family="JetBrains Mono, monospace">~0.65 / 待測</text>
    <text x="335" y="121" fill="#64748B" font-size="10.5">161kV / 私有自備</text>
    <text x="470" y="121" fill="#334155" font-size="10">地理最近實體站，但欠缺第三方共用權與餘量證據</text>
    <text x="802" y="121" fill="#2563EB" font-size="10.5" font-weight="800">◆ 僅供探詢</text>

    <line x1="0" y1="134" x2="912" y2="134" stroke="#E2E8F0"/>
    <text x="16" y="155" fill="#64748B" font-size="11" font-weight="700">台電 台區 R/S (專饋)</text>
    <text x="195" y="155" fill="#64748B" font-size="10.5" font-family="JetBrains Mono, monospace">~10.2 / 11.5 km</text>
    <text x="335" y="155" fill="#DC2626" font-size="10.5" font-family="JetBrains Mono, monospace">22.8kV / 限20MW</text>
    <text x="470" y="155" fill="#DC2626" font-size="10">2027年底完工＋埋管&gt;3年必違約＋中央路管線受阻</text>
    <text x="802" y="155" fill="#DC2626" font-size="10.5" font-weight="800">✕ 直接排除</text>
  </g>
</svg>`,

  // SVG 3: 環評法 2025/12 新制 × 海岸管理法合規判定決策樹
  eiaDecisionTree: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 490" role="img" aria-label="2025年12月新修環評法與海岸管理法合規判定決策樹">
  <defs>
    <marker id="arrNavy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1E4079"/></marker>
    <marker id="arrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#DC2626"/></marker>
    <marker id="arrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker>
  </defs>
  <rect width="960" height="490" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700">專題深潛①｜園區既有環評套疊 × 2025/12 新修《環評法》第5條 ×《海岸管理法》× 12個月工期衝突</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="15.5" font-weight="800">園區有既有環評，但「20m相鄰累積＋外線路由＋白海豚棲地」須套疊原核定圖說並取得書面認定</text>

  <rect x="30" y="84" width="210" height="92" rx="10" fill="#0A1F44" stroke="#F59E0B" stroke-width="2"/>
  <text x="44" y="106" fill="#FDE68A" font-size="11" font-weight="700">必做前置查證（不可推定免辦）</text>
  <text x="44" y="126" fill="#FFFFFF" font-size="12.5" font-weight="800">286-9＋堆石區＋外線路由</text>
  <text x="44" y="144" fill="#CBD5E1" font-size="10">全數套疊園區原核定環評圖說</text>
  <text x="44" y="160" fill="#CBD5E1" font-size="10">實租 21 公頃｜21~26 MW</text>

  <line x1="240" y1="127" x2="292" y2="127" stroke="#1E4079" stroke-width="2.5" marker-end="url(#arrNavy)"/>
  <rect x="300" y="78" width="234" height="98" rx="10" fill="#FFFFFF" stroke="#1E4079" stroke-width="2"/>
  <text x="314" y="100" fill="#1E4079" font-size="11.5" font-weight="800">檢核點 A：新《環評法》第5條</text>
  <text x="314" y="118" fill="#334155" font-size="10.2">• 一般地面型：≥ 40 MW 或 ≥ 40 ha</text>
  <text x="314" y="134" fill="#334155" font-size="10.2">• 山坡地/水面型：≥ 10 MW 或 ≥ 5 ha</text>
  <text x="314" y="150" fill="#DC2626" font-size="10.2" font-weight="800">• 累積條款：20m 內相鄰案場須合併！</text>
  <text x="314" y="166" fill="#64748B" font-size="9.5">2025/12/1 生效；單憑園區名稱不可判定免辦</text>

  <path d="M534,104 L615,104" fill="none" stroke="#059669" stroke-width="2.5" marker-end="url(#arrOk)"/>
  <text x="540" y="96" fill="#059669" font-size="9.8" font-weight="800">認定標準第49條</text>
  <rect x="624" y="72" width="310" height="82" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
  <text x="638" y="94" fill="#065F46" font-size="12" font-weight="800">情境①：獲書面認定免環評（最佳）</text>
  <text x="638" y="112" fill="#064E3B" font-size="10.2">• 確認原園區環評涵蓋 286-9、搬石與外線</text>
  <text x="638" y="128" fill="#064E3B" font-size="10.2">• 直接進入電業籌設，全力拼 30 個月併網</text>
  <text x="638" y="144" fill="#047857" font-size="10" font-weight="700">✓ 須於 12/09 前取得主管機關書面意見</text>

  <path d="M534,150 L575,150 L575,216 L615,216" fill="none" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arrDanger)"/>
  <text x="536" y="196" fill="#DC2626" font-size="9.8" font-weight="800">合併286-10/11</text>
  <rect x="624" y="170" width="310" height="106" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
  <text x="638" y="191" fill="#991B1B" font-size="12" font-weight="800">情境②：觸發環評／環差（工期衝突！）</text>
  <text x="638" y="209" fill="#7F1D1D" font-size="10.2">• 286-9 與碩力 226ha 零距離緊鄰 → 合計247ha</text>
  <text x="638" y="225" fill="#7F1D1D" font-size="10.2">• 須知15點「簽約1年內遞件」直接衝撞須知13點</text>
  <text x="638" y="241" fill="#7F1D1D" font-size="10.2">  「決標12個月取施工許可」與30個月併網紅線！</text>
  <text x="638" y="258" fill="#B91C1C" font-size="9.8" font-weight="700">⚠ 終止租約時，承租人須承諾主動撤回環評案</text>

  <path d="M135,176 L135,332 L292,332" fill="none" stroke="#D97706" stroke-width="2.5" marker-end="url(#arrNavy)"/>
  <rect x="300" y="282" width="278" height="102" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
  <text x="314" y="304" fill="#92400E" font-size="11.5" font-weight="800">檢核點 B：《海岸管理法》與生態敏感</text>
  <text x="314" y="322" fill="#78350F" font-size="10.2">• 附表12 明列須檢視「一級海岸保護區以外</text>
  <text x="314" y="337" fill="#78350F" font-size="10.2">  特定區位利用管理辦法」開發許可</text>
  <text x="314" y="353" fill="#B45309" font-size="10.2" font-weight="800">• 附錄四地圖標示北側緊鄰「中華白海豚</text>
  <text x="314" y="368" fill="#B45309" font-size="10.2" font-weight="800">  野生動物重要棲息環境」</text>

  <line x1="578" y1="332" x2="615" y2="332" stroke="#D97706" stroke-width="2.5" marker-end="url(#arrNavy)"/>
  <rect x="624" y="290" width="310" height="94" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
  <text x="638" y="312" fill="#92400E" font-size="12" font-weight="800">三日期排程比對與 2 年免租緩衝</text>
  <text x="638" y="330" fill="#334155" font-size="10.2">• 須於排程逐項標明：遞件／審查通過／施工許可</text>
  <text x="638" y="346" fill="#334155" font-size="10.2">• 2 年免租可改自審查通過日起 3 年內取執照</text>
  <text x="638" y="362" fill="#334155" font-size="10.2">• 惟期間租金與搬石/外線資金占用風險大增</text>
  <text x="638" y="376" fill="#B45309" font-size="9.5" font-weight="700">★ 應確認外線經台西陸域是否另觸發海岸或水保許可</text>

  <rect x="30" y="406" width="904" height="66" rx="10" fill="#0A1F44"/>
  <text x="48" y="431" fill="#FDE68A" font-size="12" font-weight="800">雙報告交叉驗證定調（So What?）</text>
  <text x="48" y="452" fill="#FFFFFF" font-size="11.2">不得以「既有工業區」或「僅21公頃」推定免辦環評；契約第 9、14 條已將風險全轉嫁承租人。</text>
  <text x="48" y="466" fill="#CBD5E1" font-size="10.2">決策前必須完成「原核定圖說＋286-9＋外線套疊」並取得主管機關書面認定（Gate 2 一票否決門檻）。</text>
</svg>`,

  // SVG 4: 上一案外資法人架構圖（v2.0 補齊台灣商工登記五層完整股權與統編鏈！）
  venaInvestorStructure: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 475" role="img" aria-label="上一案外資法人碩力光能與台灣韋能能源控股五層股權架構圖">
  <defs>
    <marker id="arrDown" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1E4079"/></marker>
  </defs>
  <rect width="960" height="475" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700">專題深潛②（v2.0 商工登記補全）｜2019/11/25 公告 → 2020/04/24「碩力公司籌備處」簽約</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="15.5" font-weight="800">碩力光能(76868305) → 台灣韋能控股(83709487) → 荷蘭商 Vena B.V. → GIP／貝萊德五層外資鏈</text>

  <!-- 左半：完整五層法人與登記架構 -->
  <rect x="24" y="70" width="444" height="386" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="42" y="95" fill="#0A1F44" font-size="13" font-weight="800">台灣商工登記 × 終極母基金五層 KYC 架構</text>

  <!-- Tier 1: BlackRock / GIP -->
  <rect x="44" y="108" width="404" height="48" rx="7" fill="#0A1F44"/>
  <text x="58" y="126" fill="#FDE68A" font-size="9.8" font-weight="700">① 終極基金體系（最終受益人須以股權名冊核實）</text>
  <text x="58" y="145" fill="#FFFFFF" font-size="12" font-weight="800">BlackRock 貝萊德 × GIP（全球基礎建設合夥基金，2024併購）</text>

  <line x1="246" y1="156" x2="246" y2="170" stroke="#1E4079" stroke-width="2" marker-end="url(#arrDown)"/>

  <!-- Tier 2: Vena Energy Singapore & Netherlands B.V. -->
  <rect x="44" y="174" width="404" height="54" rx="7" fill="#1E4079"/>
  <text x="58" y="192" fill="#93C5FD" font-size="9.8" font-weight="700">② 亞太營運母公司（新加坡）× 登記外資控股主體（荷蘭商）</text>
  <text x="58" y="210" fill="#FFFFFF" font-size="11.8" font-weight="800">荷蘭商 Vena Energy Solar (Taiwan) B.V.</text>
  <text x="58" y="223" fill="#DBEAFE" font-size="9">代表董事層級具明確外資法人關係（韋能能源 Vena Energy 亞太平台）</text>

  <line x1="246" y1="228" x2="246" y2="242" stroke="#1E4079" stroke-width="2" marker-end="url(#arrDown)"/>

  <!-- Tier 3: 台灣韋能能源控股 (83709487) -->
  <rect x="44" y="246" width="404" height="50" rx="7" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
  <text x="58" y="264" fill="#1E40AF" font-size="9.8" font-weight="700">③ 在台控股層級（商工登記實證）</text>
  <text x="58" y="283" fill="#0A1F44" font-size="12" font-weight="800">台灣韋能能源控股股份有限公司（統編：83709487）</text>

  <line x1="246" y1="296" x2="246" y2="310" stroke="#1E4079" stroke-width="2" marker-end="url(#arrDown)"/>

  <!-- Tier 4: 碩力光能 (76868305) + 星能統包 -->
  <rect x="44" y="314" width="246" height="126" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
  <text x="56" y="335" fill="#92400E" font-size="11.5" font-weight="800">④ 碩力光能股份有限公司</text>
  <text x="56" y="351" fill="#B45309" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">統一編號：76868305</text>
  <text x="56" y="367" fill="#78350F" font-size="9.8">• 2020/04/24 碩力籌備處簽約</text>
  <text x="56" y="382" fill="#78350F" font-size="9.8">• 案址：新興段 286-10 / 286-11 (226ha)</text>
  <text x="56" y="397" fill="#78350F" font-size="9.8">• 規模：271.968 MW (雲林新興發電廠)</text>
  <text x="56" y="412" fill="#78350F" font-size="9.8">• 實績：年發 ~4 億度 (≈1,470 kWh/kWp)</text>
  <text x="56" y="428" fill="#991B1B" font-size="9" font-weight="700">⚠ 簽約當日股權與投審會核准仍待調閱</text>

  <rect x="300" y="314" width="148" height="126" rx="8" fill="#F8FAFC" stroke="#64748B" stroke-width="1.5"/>
  <text x="312" y="335" fill="#0A1F44" font-size="11" font-weight="800">⑤ 電力統包夥伴</text>
  <text x="312" y="354" fill="#1E293B" font-size="10.5" font-weight="700">星能股份有限公司</text>
  <text x="312" y="369" fill="#475569" font-size="9.2">(台泥集團旗下)</text>
  <text x="312" y="388" fill="#334155" font-size="9.5">• 統包場內 161kV</text>
  <text x="312" y="402" fill="#334155" font-size="9.5">  特高壓自備升壓站</text>
  <text x="312" y="416" fill="#334155" font-size="9.5">• 161kV 地下輸電線</text>
  <text x="312" y="430" fill="#64748B" font-size="8.8">(第三方無既定共用權)</text>

  <!-- 右半：對本案 286-9 的四大戰略影響 -->
  <rect x="486" y="70" width="450" height="386" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="504" y="95" fill="#0A1F44" font-size="13" font-weight="800">對本案 286-9 投資者的四大關鍵影響與查核重點</text>

  <rect x="504" y="110" width="414" height="78" rx="8" fill="#FEF2F2" stroke="#FCA5A5"/>
  <text x="518" y="131" fill="#991B1B" font-size="11.5" font-weight="800">① 施工便橋路權掐喉（須知第 62 點）</text>
  <text x="518" y="149" fill="#7F1D1D" font-size="10.2">臨時便橋由「既有廠商（碩力）」負責保養維護且兩側已架設</text>
  <text x="518" y="165" fill="#7F1D1D" font-size="10.2">輸電管路；園管局不負協調責任，本方重機具進場須先行協議。</text>
  <text x="518" y="180" fill="#B91C1C" font-size="9.5" font-weight="700">★ 12/03 現勘同步核對須知 10T vs 附錄三南便橋 160T 差異</text>

  <rect x="504" y="198" width="414" height="76" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="518" y="219" fill="#92400E" font-size="11.5" font-weight="800">② 競標回饋金的不對稱優勢（防範贏家詛咒）</text>
  <text x="518" y="237" fill="#78350F" font-size="10.2">韋能若投標，既有 161kV 站、O&amp;M 班組與便橋均可邊際共享，</text>
  <text x="518" y="253" fill="#78350F" font-size="10.2">成本遠低於新進者，有能力出逾 22%~25% 回饋金，切忌盲目跟價。</text>

  <rect x="504" y="284" width="414" height="74" rx="8" fill="#ECFDF5" stroke="#6EE7B7"/>
  <text x="518" y="305" fill="#065F46" font-size="11.5" font-weight="800">③ 絕佳日照實證，但「前案容量不可代入本案」</text>
  <text x="518" y="323" fill="#064E3B" font-size="10.2">碩力 226ha 建 272MW（1.20 MW/ha）且年發 1,470 kWh/kWp；</text>
  <text x="518" y="339" fill="#064E3B" font-size="10.2">但 286-9 僅 21ha 且須留排水/邊坡緩衝，仍須依設計圖核實可建容量。</text>

  <rect x="504" y="368" width="414" height="74" rx="8" fill="#EFF6FF" stroke="#93C5FD"/>
  <text x="518" y="389" fill="#1E40AF" font-size="11.5" font-weight="800">④ KYC 歷史查證與商務拜會雙軌並行</text>
  <text x="518" y="407" fill="#1E3A8A" font-size="10.2">法務端調閱碩力 2020 簽約至現況之歷史股權與投審會先例；</text>
  <text x="518" y="423" fill="#1E3A8A" font-size="10.2">商務端 12/05 前拜會韋能台灣團隊確認過橋條件與參標意向。</text>
</svg>`,

  // SVG 5: 20年現金流結構與五大情境 IRR / DSCR 壓力測試圖（註明初步壓力測試推估與 >20% 門檻）
  financialIrrChart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 510" role="img" aria-label="20年財務DCF五大情境IRR與政府抽成壓力測試圖">
  <rect width="960" height="510" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="56" rx="12" fill="#0A1F44"/>
  <rect x="0" y="44" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="24" fill="#FDE68A" font-size="11" font-weight="700">財務 DD 初步壓力測試模型（Indicative Model）｜須知第24點有效標須「超過 20%」底價</text>
  <text x="24" y="45" fill="#FFFFFF" font-size="15.5" font-weight="800">官方 21MW+FIT 基準案呈負報酬 (-1.35%)；若可承受回饋率 ≤20%，即無符合決標之報價空間</text>

  <!-- 左圖：營收流向拆解 -->
  <rect x="24" y="72" width="380" height="414" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="42" y="98" fill="#0A1F44" font-size="13" font-weight="800">第3年營運營收分配（為何基準案失血？）</text>
  <text x="42" y="115" fill="#64748B" font-size="10">政府三層抽成（土地租金＋海堤費＋&gt;20%回饋金）佔總營收 31%~37%</text>

  <text x="42" y="144" fill="#991B1B" font-size="11.2" font-weight="800">S1：21MW (70% FIT + 30% CPPA)｜年營收 1.21 億</text>
  <rect x="42" y="154" width="340" height="34" rx="6" fill="#E2E8F0"/>
  <rect x="42" y="154" width="68" height="34" rx="6" fill="#DC2626"/>
  <text x="49" y="175" fill="#FFFFFF" font-size="9.2" font-weight="700">回饋&gt;20%</text>
  <rect x="110" y="154" width="58" height="34" fill="#F59E0B"/>
  <text x="115" y="175" fill="#0A1F44" font-size="9.2" font-weight="700">租16.9%</text>
  <rect x="168" y="154" width="52" height="34" fill="#64748B"/>
  <text x="174" y="175" fill="#FFFFFF" font-size="9" font-weight="700">維運15%</text>
  <rect x="220" y="154" width="162" height="34" rx="4" fill="#94A3B8"/>
  <text x="230" y="175" fill="#FFFFFF" font-size="9.8" font-weight="800">EBITDA 5,770萬 (DSCR 0.94x✕)</text>

  <text x="42" y="218" fill="#065F46" font-size="11.2" font-weight="800">S3：26MW (100% CPPA 5.5元)｜年營收 2.02 億</text>
  <rect x="42" y="228" width="340" height="34" rx="6" fill="#E2E8F0"/>
  <rect x="42" y="228" width="70" height="34" rx="6" fill="#DC2626"/>
  <text x="49" y="249" fill="#FFFFFF" font-size="9.2" font-weight="700">回饋 20.6%</text>
  <rect x="112" y="228" width="34" height="34" fill="#F59E0B"/>
  <text x="115" y="249" fill="#0A1F44" font-size="9" font-weight="700">租10%</text>
  <rect x="146" y="228" width="36" height="34" fill="#64748B"/>
  <text x="149" y="249" fill="#FFFFFF" font-size="9" font-weight="700">維11%</text>
  <rect x="182" y="228" width="200" height="34" rx="4" fill="#059669"/>
  <text x="196" y="249" fill="#FFFFFF" font-size="9.8" font-weight="800">EBITDA 1.19億 (DSCR 1.64x✓)</text>

  <rect x="42" y="280" width="340" height="190" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="56" y="301" fill="#0A1F44" font-size="11.2" font-weight="800">款項性質嚴格分列（保證金 vs 可退預繳 vs CAPEX）</text>
  <line x1="56" y1="309" x2="368" y2="309" stroke="#E2E8F0"/>
  <text x="56" y="328" fill="#334155" font-size="10">• 申請保證金 (3%・得標簽約抵充)</text>
  <text x="366" y="328" text-anchor="end" fill="#0A1F44" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">NT$ 53.7 萬</text>
  <text x="56" y="346" fill="#334155" font-size="10">• 6 個月擔保金 (期滿無違約無息退還)</text>
  <text x="366" y="346" text-anchor="end" fill="#0A1F44" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">NT$ 894.6 萬</text>
  <text x="56" y="364" fill="#334155" font-size="10">• 預繳 2 年租金 (3年取照可抵/退・含稅)</text>
  <text x="366" y="364" text-anchor="end" fill="#0A1F44" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">NT$ 3,757.3 萬</text>
  <text x="56" y="382" fill="#B45309" font-size="10" font-weight="700">• 卵塊石搬運 (不可退 CAPEX・依實結算)</text>
  <text x="366" y="382" text-anchor="end" fill="#B45309" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">NT$ 6,600+ 萬</text>
  <text x="56" y="400" fill="#DC2626" font-size="10" font-weight="700">• 20年土地租金 (CPI 2% 計)＋海堤費</text>
  <text x="366" y="400" text-anchor="end" fill="#DC2626" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">NT$ 4.30 億元</text>
  <text x="56" y="418" fill="#DC2626" font-size="10" font-weight="700">• 18年電價回饋金 (&gt;20%底價起)</text>
  <text x="366" y="418" text-anchor="end" fill="#DC2626" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">NT$ 4.18~7.09 億</text>
  <text x="56" y="440" fill="#991B1B" font-size="9.5" font-weight="700">⚠ 轉供價若低於FIT(3.7139元)，回饋仍按FIT計收！</text>
  <text x="56" y="456" fill="#475569" font-size="9.2">★ 正式定價前仍須以實測工程/泰源/CPPA報價覆核</text>

  <!-- 右圖：五大情境 IRR -->
  <rect x="420" y="72" width="516" height="414" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="438" y="98" fill="#0A1F44" font-size="13" font-weight="800">五大情境無槓桿 Project IRR 與槓桿 Equity IRR (70% LTV)</text>
  <text x="438" y="115" fill="#64748B" font-size="10">※ 屬初步壓力測試推估：EPC 4.15~4.3萬/kWp、搬石 6,600 萬、債息 2.8% / 15年、年衰減 0.55%</text>

  <rect x="640" y="126" width="12" height="12" rx="2" fill="#1D4ED8"/>
  <text x="657" y="136" fill="#334155" font-size="10" font-weight="700">Project IRR (無槓桿)</text>
  <rect x="782" y="126" width="12" height="12" rx="2" fill="#059669"/>
  <text x="799" y="136" fill="#334155" font-size="10" font-weight="700">Equity IRR (70%融資)</text>

  <line x1="625" y1="150" x2="625" y2="424" stroke="#0A1F44" stroke-width="1.5"/>
  <text x="625" y="440" text-anchor="middle" fill="#0A1F44" font-size="10" font-weight="700">0%</text>
  <line x1="801" y1="150" x2="801" y2="424" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="801" y="440" text-anchor="middle" fill="#B45309" font-size="10" font-weight="800">8% 門檻</text>

  <text x="438" y="172" fill="#991B1B" font-size="11" font-weight="800">S1 官方基準</text>
  <text x="438" y="186" fill="#64748B" font-size="9.5">21MW・70%FIT・20.1%回饋</text>
  <rect x="595" y="160" width="30" height="13" rx="2" fill="#EF4444"/>
  <text x="589" y="171" text-anchor="end" fill="#DC2626" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">-1.35%</text>
  <rect x="515" y="176" width="110" height="13" rx="2" fill="#991B1B"/>
  <text x="509" y="187" text-anchor="end" fill="#991B1B" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">-9.44%</text>

  <text x="438" y="226" fill="#0A1F44" font-size="11" font-weight="800">S2 全綠電 21MW</text>
  <text x="438" y="240" fill="#64748B" font-size="9.5">21MW・100%CPPA 5.3元</text>
  <rect x="625" y="214" width="44" height="13" rx="2" fill="#1D4ED8"/>
  <text x="675" y="225" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+2.02%</text>
  <rect x="625" y="230" width="37" height="13" rx="2" fill="#D97706"/>
  <text x="668" y="241" fill="#B45309" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+1.67% (DSCR 1.35x)</text>

  <rect x="432" y="262" width="490" height="48" rx="6" fill="#ECFDF5"/>
  <text x="438" y="280" fill="#065F46" font-size="11" font-weight="800">S3 高密優化 ★</text>
  <text x="438" y="294" fill="#047857" font-size="9.5">26MW・CPPA 5.5元・泰源</text>
  <rect x="625" y="269" width="85" height="13" rx="2" fill="#1D4ED8"/>
  <text x="716" y="280" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+3.85%</text>
  <rect x="625" y="285" width="149" height="13" rx="2" fill="#059669"/>
  <text x="780" y="296" fill="#065F46" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">+6.77% (續租可&gt;8.5%)</text>

  <text x="438" y="336" fill="#0A1F44" font-size="11" font-weight="800">S4 自建 161kV</text>
  <text x="438" y="350" fill="#64748B" font-size="9.5">26MW・併台西D/S (+1.75億)</text>
  <rect x="625" y="324" width="55" height="13" rx="2" fill="#1D4ED8"/>
  <text x="686" y="335" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+2.52%</text>
  <rect x="625" y="340" width="68" height="13" rx="2" fill="#F59E0B"/>
  <text x="699" y="351" fill="#B45309" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+3.10% (CAPEX過高)</text>

  <text x="438" y="390" fill="#0A1F44" font-size="11" font-weight="800">S5 競標25%壓力</text>
  <text x="438" y="404" fill="#64748B" font-size="9.5">26MW・回饋金拉高至25%</text>
  <rect x="625" y="378" width="67" height="13" rx="2" fill="#1D4ED8"/>
  <text x="698" y="389" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+3.03%</text>
  <rect x="625" y="394" width="100" height="13" rx="2" fill="#F59E0B"/>
  <text x="731" y="405" fill="#B45309" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+4.55% (少賺1.77億)</text>

  <text x="438" y="468" fill="#0A1F44" font-size="10.2" font-weight="800">★ 停止條件：若喪失2年免租(-3,578萬)或可承受回饋率 ≤20%，立即啟動 No-Go！</text>
</svg>`,

  // SVG 6: 16天極限備標甘特圖與30個月完工併網懲罰紅線圖
  sprintPenaltyTimeline: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 470" role="img" aria-label="16天極限備標甘特圖與決標後30個月履約懲罰紅線圖">
  <rect width="960" height="470" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700">專案時程控制｜115/12/17 17:00 截標（剩餘 16 天）× 決標後 36 個月履約違約紅線</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="16" font-weight="800">12/11 投資委員會 (IC) 為最後止損點；得標後 30 個月須併網，逾期最高罰 6 個月租金並解約</text>

  <rect x="24" y="70" width="912" height="205" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="42" y="94" fill="#0A1F44" font-size="12.5" font-weight="800">第一階段：16 天備標衝刺甘特圖（2026/12/01 ～ 2026/12/17 17:00 寄達南港園管局）</text>

  <g font-size="10" font-family="JetBrains Mono, monospace" fill="#475569">
    <text x="240" y="114">12/01</text><text x="320" y="114">12/03</text><text x="400" y="114">12/05</text>
    <text x="480" y="114">12/07</text><text x="560" y="114">12/09</text><text x="640" y="114">12/11</text>
    <text x="720" y="114">12/13</text><text x="800" y="114">12/15</text><text x="874" y="114" fill="#DC2626" font-weight="800">12/17</text>
  </g>
  <line x1="240" y1="120" x2="912" y2="120" stroke="#CBD5E1"/>
  <line x1="654" y1="120" x2="654" y2="262" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="890" y1="120" x2="890" y2="262" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>

  <text x="42" y="142" fill="#1E293B" font-size="11" font-weight="700">1. 資格盤點＋現勘＋環評套疊函詢</text>
  <rect x="242" y="129" width="160" height="18" rx="4" fill="#1D4ED8"/>
  <text x="250" y="142" fill="#FFFFFF" font-size="9.5" font-weight="700">A01 / A03 (12/01-04)</text>

  <text x="42" y="168" fill="#1E293B" font-size="11" font-weight="700">2. 泰源升壓站＆韋能商務訪談</text>
  <rect x="280" y="155" width="195" height="18" rx="4" fill="#7C3AED"/>
  <text x="288" y="168" fill="#FFFFFF" font-size="9.5" font-weight="700">A02 / A04 / A06 (12/02-06)</text>

  <text x="42" y="194" fill="#1E293B" font-size="11" font-weight="700">3. 搬石報價＆主管機關回函彙整</text>
  <rect x="330" y="181" width="240" height="18" rx="4" fill="#D97706"/>
  <text x="338" y="194" fill="#FFFFFF" font-size="9.5" font-weight="700">A05 / A07 / A08 (12/03-09)</text>

  <text x="42" y="220" fill="#1E293B" font-size="11" font-weight="700">4. CPPA意向＋保函＋IC定價決議</text>
  <rect x="490" y="207" width="172" height="18" rx="4" fill="#059669"/>
  <text x="498" y="220" fill="#FFFFFF" font-size="9.5" font-weight="700">A09 / A10 / ★IC 12/11</text>

  <text x="42" y="246" fill="#991B1B" font-size="11" font-weight="800">5. 繳3%保證金＋雙掛號寄達南港</text>
  <rect x="662" y="233" width="228" height="18" rx="4" fill="#DC2626"/>
  <text x="670" y="246" fill="#FFFFFF" font-size="9.5" font-weight="700">A12 封標用印 → 12/17 17:00 截標</text>

  <rect x="24" y="290" width="912" height="162" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="42" y="314" fill="#0A1F44" font-size="12.5" font-weight="800">第二階段：決標後關鍵履約時限與懲罰性違約金紅線（出租須知第 13~15 點）</text>

  <line x1="72" y1="362" x2="880" y2="362" stroke="#0A1F44" stroke-width="4"/>

  <circle cx="72" cy="362" r="9" fill="#0A1F44"/>
  <text x="72" y="344" text-anchor="middle" fill="#0A1F44" font-size="11" font-weight="800">T+0 決標</text>
  <text x="72" y="385" text-anchor="middle" fill="#475569" font-size="9.5">有效標須超過20%</text>
  <text x="72" y="399" text-anchor="middle" fill="#475569" font-size="9.5">回饋率最高得標</text>

  <circle cx="255" cy="362" r="9" fill="#1D4ED8"/>
  <text x="255" y="344" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="800">T+3 個月</text>
  <text x="255" y="385" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="700">完成簽約＆繳款</text>
  <text x="255" y="400" text-anchor="middle" fill="#475569" font-size="9.5">繳擔保金+預繳2年租</text>
  <text x="255" y="415" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">逾期罰 2 個月租金</text>

  <circle cx="465" cy="362" r="9" fill="#D97706"/>
  <text x="465" y="344" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">T+12 個月</text>
  <text x="465" y="385" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="700">取得施工許可</text>
  <text x="465" y="400" text-anchor="middle" fill="#475569" font-size="9.5">(環評遞件與此期衝撞)</text>
  <text x="465" y="415" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">逾期再罰 2 個月租金</text>

  <circle cx="675" cy="362" r="10" fill="#DC2626"/>
  <text x="675" y="344" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="800">T+30 個月 (2.5年)</text>
  <text x="675" y="385" text-anchor="middle" fill="#991B1B" font-size="10" font-weight="800">完工並與台電併網</text>
  <text x="675" y="400" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">逾期再罰 2 個月(累計6個月)</text>
  <text x="675" y="415" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="700">準時併網可無息退施工許可罰金</text>

  <circle cx="868" cy="362" r="10" fill="#059669"/>
  <text x="868" y="344" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">T+36 個月 (3年)</text>
  <text x="868" y="385" text-anchor="middle" fill="#065F46" font-size="10" font-weight="800">取得電業執照</text>
  <text x="868" y="400" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="700">✓ 享前 2 年免租金優惠</text>
  <text x="868" y="415" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">✕ 逾期沒收預繳2年租並解約</text>

  <text x="42" y="441" fill="#64748B" font-size="9.5">註：建置期間違反股權轉讓限制（變動 ≥30% 未核准，或籌備處新設公司轉讓股權），按月罰 2 個月租金，最高罰 2 年租金並終止租約。</text>
</svg>`
};
