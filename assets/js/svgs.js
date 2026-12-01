/**
 * 雲林離島式基礎產業園區新興區東二區 (新興段 286-9) 太陽光電招租案 DD
 * 6 張麥肯錫風格原創重繪高精度 SVG 圖表（依據官方出租手冊附圖 1~3、附錄四及實測財務模型繪製）
 */
window.DD_SVGS = {
  // SVG 1: 新興區東二區坵塊空間配置與卵塊石搬運重繪圖（重繪官方附圖1 + 附圖3）
  siteBoulderLayout: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" role="img" aria-label="雲林離島工業區新興區東二區坵塊劃分與卵塊石搬運配置圖">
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
    <marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect width="960" height="520" rx="12" fill="#F8FAFC"/>
  <!-- 標題列 -->
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700" font-family="Noto Sans TC, sans-serif">重繪自官方附圖1 &amp; 附圖3｜空間幾何與土方搬運剖析</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="16" font-weight="800" font-family="Noto Sans TC, sans-serif">286-9 地號須先自費 6,600 萬元搬空 39.5 萬方卵塊石至北側，始得釋出 21 公頃光電用地</text>

  <!-- 背景海域與水道 -->
  <rect x="24" y="72" width="600" height="422" rx="10" fill="url(#seaGrad)" stroke="#93C5FD" stroke-width="1.5"/>
  <text x="58" y="102" fill="#1E40AF" font-size="12" font-weight="700" font-family="Noto Sans TC, sans-serif">台灣海峽（西側外海）</text>
  <text x="546" y="220" fill="#1E40AF" font-size="14" font-weight="800" font-family="Noto Sans TC, sans-serif" writing-mode="tb">新興水道</text>

  <!-- 中華白海豚重要棲息環境警示帶 -->
  <path d="M40,76 L580,76 L575,92 L40,92 Z" fill="#0D9488" opacity="0.22"/>
  <text x="215" y="88" fill="#0F766E" font-size="10.5" font-weight="700" font-family="Noto Sans TC, sans-serif">▲ 北側緊鄰：中華白海豚野生動物重要棲息環境邊界（環境敏感查核點）</text>

  <!-- 東二區填海造陸主體（傾斜島型輪廓） -->
  <polygon points="210,115 510,138 468,450 158,428" fill="#FEF3C7" stroke="#0A1F44" stroke-width="2.5"/>
  <!-- 臨時海堤標示（北側與西側） -->
  <polyline points="158,428 210,115 510,138" fill="none" stroke="#DC2626" stroke-width="4" stroke-dasharray="9,4"/>
  <rect x="70" y="232" width="112" height="44" rx="6" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.5"/>
  <text x="78" y="250" fill="#DC2626" font-size="10.5" font-weight="800" font-family="Noto Sans TC, sans-serif">北/西側臨時海堤</text>
  <text x="78" y="266" fill="#334155" font-size="9.5" font-family="Noto Sans TC, sans-serif">維護費 0.616元/m²/月</text>

  <!-- 已出租坵塊 286-11 (北) 與 286-10 (南)：碩力光電 271.968 MW -->
  <line x1="184" y1="274" x2="386" y2="292" stroke="#92400E" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="235" y="205" fill="#92400E" font-size="14" font-weight="800" font-family="Noto Sans TC, sans-serif">286-11 地號</text>
  <text x="235" y="224" fill="#78350F" font-size="11" font-weight="600" font-family="Noto Sans TC, sans-serif">碩力光電 (韋能能源)</text>
  <text x="235" y="241" fill="#78350F" font-size="10.5" font-family="Noto Sans TC, sans-serif">已商轉光電島北區</text>

  <text x="215" y="346" fill="#92400E" font-size="14" font-weight="800" font-family="Noto Sans TC, sans-serif">286-10 地號</text>
  <text x="215" y="365" fill="#78350F" font-size="11" font-weight="600" font-family="Noto Sans TC, sans-serif">合計 226 公頃 / 271.968 MW</text>
  <text x="215" y="382" fill="#78350F" font-size="10.5" font-family="Noto Sans TC, sans-serif">含場內 161kV 專屬升壓站</text>

  <!-- 286-12 卵塊石堆置區 (3.94 ha) -->
  <polygon points="415,131 502,138 498,166 411,159" fill="url(#rockHatch)" stroke="#B45309" stroke-width="2"/>
  <rect x="424" y="136" width="66" height="20" rx="3" fill="#FFFFFF" opacity="0.92"/>
  <text x="430" y="150" fill="#B45309" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">286-12</text>

  <!-- 286-9 北側堆置區 (13.66 ha, WP1-WP4) -->
  <polygon points="402,174 494,182 480,268 389,260" fill="url(#rockHatch)" stroke="#B45309" stroke-width="2"/>
  <rect x="404" y="198" width="76" height="42" rx="4" fill="#FFFFFF" opacity="0.93"/>
  <text x="411" y="214" fill="#B45309" font-size="10.5" font-weight="800" font-family="Noto Sans TC, sans-serif">286-9 北側</text>
  <text x="411" y="229" fill="#78350F" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">13.66 ha 堆置</text>
  <!-- WP1-WP4 控制點 -->
  <circle cx="494" cy="182" r="4" fill="#DC2626"/><text x="499" y="182" fill="#DC2626" font-size="9" font-weight="700">WP1</text>
  <circle cx="480" cy="268" r="4" fill="#DC2626"/><text x="485" y="272" fill="#DC2626" font-size="9" font-weight="700">WP2</text>
  <circle cx="389" cy="260" r="4" fill="#DC2626"/><text x="364" y="264" fill="#DC2626" font-size="9" font-weight="700">WP3</text>
  <circle cx="402" cy="174" r="4" fill="#DC2626"/><text x="377" y="176" fill="#DC2626" font-size="9" font-weight="700">WP4</text>

  <!-- 本次公告出租坵塊：286-9 南側 21 公頃 -->
  <polygon points="389,260 480,268 463,390 372,382" fill="#2563EB" fill-opacity="0.82" stroke="#0A1F44" stroke-width="2.5"/>
  <text x="394" y="308" fill="#FFFFFF" font-size="13" font-weight="900" font-family="Noto Sans TC, sans-serif">本案招租標的</text>
  <text x="392" y="328" fill="#FDE68A" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace">286-9 (南側)</text>
  <text x="398" y="348" fill="#FFFFFF" font-size="13" font-weight="800" font-family="Noto Sans TC, sans-serif">暫定 21 公頃</text>
  <text x="392" y="366" fill="#DBEAFE" font-size="10" font-family="Noto Sans TC, sans-serif">預估 21~26 MWp</text>

  <!-- 搬運箭頭：由286-9南側搬向北側13.66ha與286-12 -->
  <path d="M432,290 C442,265 444,254 446,242" fill="none" stroke="#F59E0B" stroke-width="3.5" marker-end="url(#arrowGold)"/>

  <!-- 286-8 維持現況區 -->
  <polygon points="300,404 452,418 448,444 296,430" fill="url(#rockHatch)" stroke="#64748B" stroke-width="1.5"/>
  <rect x="342" y="414" width="68" height="18" rx="3" fill="#FFFFFF" opacity="0.92"/>
  <text x="347" y="427" fill="#334155" font-size="9.5" font-weight="700">286-8 現況</text>

  <!-- 施工便橋警示 -->
  <path d="M454,435 L588,452" stroke="#DC2626" stroke-width="5" stroke-dasharray="6,3"/>
  <rect x="448" y="454" width="168" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>
  <text x="456" y="469" fill="#991B1B" font-size="10" font-weight="800" font-family="Noto Sans TC, sans-serif">⚠ 施工便橋路權紅旗</text>
  <text x="456" y="482" fill="#7F1D1D" font-size="9" font-family="Noto Sans TC, sans-serif">須知10T vs 附錄160T｜碩力維護</text>

  <!-- 右側麥肯錫量化情報卡 -->
  <rect x="642" y="72" width="294" height="422" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="660" y="98" fill="#0A1F44" font-size="13.5" font-weight="800" font-family="Noto Sans TC, sans-serif">關鍵空間與土方工程數據</text>
  <line x1="660" y1="108" x2="918" y2="108" stroke="#E2E8F0" stroke-width="1.5"/>

  <rect x="660" y="120" width="258" height="62" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
  <text x="672" y="140" fill="#1E40AF" font-size="11" font-weight="700">① 286-9 總面積 34.66 ha → 實租 21 ha</text>
  <text x="672" y="158" fill="#334155" font-size="10.5">286-9 原始 346,610 m²，扣除北側 13.66 ha</text>
  <text x="672" y="173" fill="#334155" font-size="10.5">堆置區後，南側 210,000 m² 為本次租賃範圍</text>

  <rect x="660" y="192" width="258" height="88" rx="8" fill="#FEF3C7" stroke="#FCD34D"/>
  <text x="672" y="212" fill="#92400E" font-size="11" font-weight="800">② 強制搬運土方與消波塊（估 6,600 萬）</text>
  <text x="672" y="230" fill="#78350F" font-size="10.5" font-family="JetBrains Mono, monospace">• 卵塊石：395,545 m³ (加286-12共40.9萬m³)</text>
  <text x="672" y="246" fill="#78350F" font-size="10.5" font-family="JetBrains Mono, monospace">• 消波塊：2,184 塊 (含協克塊1,750塊)</text>
  <text x="672" y="262" fill="#78350F" font-size="10.5">• 規範：限高 ≤ 3m、邊坡 &lt; 1:1、退縮 ≥ 5m</text>
  <text x="672" y="274" fill="#B45309" font-size="9.5" font-weight="700">★ 搬運費＋監造費＋警衛管制由承租人全額負擔</text>

  <rect x="660" y="290" width="258" height="72" rx="8" fill="#FEE2E2" stroke="#FCA5A5"/>
  <text x="672" y="310" fill="#991B1B" font-size="11" font-weight="800">③ 基地高程落差與便橋條文衝突</text>
  <text x="672" y="328" fill="#7F1D1D" font-size="10.5">• 286-9 東側測點高程 +0.78m ~ +12.5m (起伏大)</text>
  <text x="672" y="343" fill="#7F1D1D" font-size="10.5">• 須知62點「臨時便橋限重10T」且須自洽碩力</text>
  <text x="672" y="357" fill="#7F1D1D" font-size="10.5">• 附錄三「南施工便橋限重160T」須現勘確認</text>

  <rect x="660" y="372" width="258" height="108" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="672" y="392" fill="#0A1F44" font-size="11" font-weight="800">④ 286-9 北側堆置區 TWD97 控制點座標</text>
  <text x="672" y="411" fill="#334155" font-size="10" font-family="JetBrains Mono, monospace">WP1: E 165099.54 | N 2625900.30</text>
  <text x="672" y="427" fill="#334155" font-size="10" font-family="JetBrains Mono, monospace">WP2: E 165043.12 | N 2625471.23</text>
  <text x="672" y="443" fill="#334155" font-size="10" font-family="JetBrains Mono, monospace">WP3: E 164730.15 | N 2625512.37</text>
  <text x="672" y="459" fill="#334155" font-size="10" font-family="JetBrains Mono, monospace">WP4: E 164786.55 | N 2625941.46</text>
  <text x="672" y="474" fill="#64748B" font-size="9.5">來源：115年11月核定版出租手冊附圖1~3</text>
</svg>`,

  // SVG 2: 三大併網方案與附近最近升壓站空間路徑重繪圖（重繪附錄四兩張官方圖）
  gridSubstationsMap: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" role="img" aria-label="雲林新興區東二區最近升壓站與三大併網方案路徑評比圖">
  <defs>
    <marker id="arrRed2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#DC2626"/></marker>
    <marker id="arrPurp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7C3AED"/></marker>
    <marker id="arrSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#64748B"/></marker>
  </defs>
  <rect width="960" height="520" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700" font-family="Noto Sans TC, sans-serif">重繪自官方附錄四｜最近升壓站距離與剩餘容量實測</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="16" font-weight="800" font-family="Noto Sans TC, sans-serif">泰源共同升壓站 (3.5km／餘49MW) 為實務唯一可行解；台西 D/S 自建161kV 過貴、台區 R/S 工期逾限</text>

  <!-- 空間拓撲區 -->
  <rect x="24" y="70" width="912" height="252" rx="10" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
  <!-- 海岸線與魚塭/道路示意 -->
  <rect x="24" y="70" width="230" height="252" rx="10" fill="#DBEAFE"/>
  <line x1="254" y1="70" x2="254" y2="322" stroke="#60A5FA" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="262" y="88" fill="#2563EB" font-size="10.5" font-weight="700">海岸線 / 五條港漁港 / 台西鄉中央路走廊</text>
  <!-- 台61線 -->
  <line x1="595" y1="70" x2="545" y2="322" stroke="#F59E0B" stroke-width="3" opacity="0.65"/>
  <text x="580" y="92" fill="#B45309" font-size="10" font-weight="700">台61快速道路</text>
  <!-- 台17線 -->
  <line x1="650" y1="70" x2="610" y2="322" stroke="#94A3B8" stroke-width="2" opacity="0.7"/>
  <text x="646" y="92" fill="#475569" font-size="10" font-weight="700">台17線</text>

  <!-- 場內：碩力光電與161kV升壓站 -->
  <rect x="40" y="102" width="112" height="176" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
  <text x="50" y="128" fill="#92400E" font-size="11.5" font-weight="800">碩力光電</text>
  <text x="50" y="146" fill="#78350F" font-size="10.5" font-family="JetBrains Mono, monospace">271.968 MW</text>
  <rect x="48" y="172" width="96" height="58" rx="6" fill="#FFFFFF" stroke="#B45309" stroke-width="1.5"/>
  <text x="54" y="191" fill="#B45309" font-size="10" font-weight="800">⚡ 新興161kV站</text>
  <text x="54" y="206" fill="#475569" font-size="9">韋能私有專屬站</text>
  <text x="54" y="220" fill="#475569" font-size="9">距本案 ~0.4 km</text>

  <!-- 本案 286-9 -->
  <rect x="158" y="128" width="84" height="128" rx="8" fill="#1D4ED8" stroke="#0A1F44" stroke-width="2.5"/>
  <text x="169" y="166" fill="#FDE68A" font-size="11" font-weight="800">本案標的</text>
  <text x="168" y="185" fill="#FFFFFF" font-size="12" font-weight="900" font-family="JetBrains Mono, monospace">286-9</text>
  <text x="171" y="204" fill="#DBEAFE" font-size="10.5">21 公頃</text>
  <text x="168" y="221" fill="#DBEAFE" font-size="10">21~26 MW</text>

  <!-- 路徑 1：輸電級 161kV 台西 D/S (3.28 km) -->
  <polyline points="200,256 200,285 452,285" fill="none" stroke="#DC2626" stroke-width="3.5" stroke-dasharray="8,4" marker-end="url(#arrRed2)"/>
  <rect x="275" y="264" width="150" height="20" rx="4" fill="#FEE2E2"/>
  <text x="282" y="278" fill="#991B1B" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">3.28 km (389m+2.85km)</text>

  <!-- 台西 D/S 節點 -->
  <rect x="462" y="246" width="174" height="64" rx="8" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.2"/>
  <text x="472" y="266" fill="#DC2626" font-size="12" font-weight="800">① 台電 161kV 台西 D/S</text>
  <text x="472" y="283" fill="#334155" font-size="10.5" font-family="JetBrains Mono, monospace">餘 66 MW｜距離 3.28 km</text>
  <text x="472" y="299" fill="#991B1B" font-size="9.5" font-weight="700">⚠ 自建161kV站逾2.8億・不可預留</text>

  <!-- 路徑 2：配電方案2 泰源共同升壓站 (3.5 km) — 推薦首選 -->
  <polyline points="242,188 456,188" fill="none" stroke="#7C3AED" stroke-width="4" marker-end="url(#arrPurp)"/>
  <rect x="288" y="164" width="136" height="21" rx="4" fill="#EDE9FE"/>
  <text x="296" y="178" fill="#5B21B6" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">3.5 km (22.8kV 紫線)</text>

  <!-- 泰源共同升壓站節點 -->
  <rect x="462" y="148" width="212" height="78" rx="8" fill="#F5F3FF" stroke="#7C3AED" stroke-width="2.8"/>
  <rect x="590" y="138" width="76" height="19" rx="9" fill="#059669"/>
  <text x="601" y="151" fill="#FFFFFF" font-size="9.5" font-weight="800">★ 優先評估</text>
  <text x="472" y="170" fill="#5B21B6" font-size="12.5" font-weight="800">② 泰源共同升壓站 (民間)</text>
  <text x="472" y="188" fill="#1E293B" font-size="10.5" font-family="JetBrains Mono, monospace">22.8kV側｜餘 49 MW｜3.5 km</text>
  <text x="472" y="204" fill="#047857" font-size="9.5" font-weight="700">✓ 無20MW上限・工期契合2.5年</text>
  <text x="472" y="218" fill="#6D28D9" font-size="9.5">需洽商管路租金與自建外線</text>

  <!-- 路徑 3：配電方案1 台區 R/S (11.5 km) — 高風險排除 -->
  <polyline points="242,144 530,118 730,132" fill="none" stroke="#64748B" stroke-width="2.5" stroke-dasharray="5,5" marker-end="url(#arrSlate)"/>
  <rect x="500" y="102" width="160" height="20" rx="4" fill="#F1F5F9" stroke="#CBD5E1"/>
  <text x="508" y="116" fill="#475569" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">11.5 km (中央路管線受阻)</text>

  <!-- 台區 R/S 節點 -->
  <rect x="738" y="106" width="184" height="82" rx="8" fill="#FFFFFF" stroke="#64748B" stroke-width="1.8"/>
  <rect x="844" y="96" width="70" height="19" rx="9" fill="#DC2626"/>
  <text x="854" y="109" fill="#FFFFFF" font-size="9.5" font-weight="800">✕ 建議排除</text>
  <text x="748" y="128" fill="#334155" font-size="12" font-weight="800">③ 台電 台區 R/S</text>
  <text x="748" y="145" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">22.8kV 上限 20MW｜11.5km</text>
  <text x="748" y="161" fill="#DC2626" font-size="9.5" font-weight="700">✕ 116年底完工・埋管逾3年</text>
  <text x="748" y="176" fill="#DC2626" font-size="9.5">必觸發2.5年併網違約罰則</text>

  <!-- 下方四維度對照矩陣 -->
  <g transform="translate(24, 336)">
    <rect width="912" height="164" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
    <rect width="912" height="32" rx="10" fill="#0A1F44"/>
    <rect y="22" width="912" height="10" fill="#0A1F44"/>
    <text x="16" y="21" fill="#FFFFFF" font-size="11.5" font-weight="700">併網節點名稱</text>
    <text x="200" y="21" fill="#FFFFFF" font-size="11.5" font-weight="700">距離 / 電壓</text>
    <text x="330" y="21" fill="#FFFFFF" font-size="11.5" font-weight="700">剩餘可併容量</text>
    <text x="455" y="21" fill="#FFFFFF" font-size="11.5" font-weight="700">預估併網 CAPEX</text>
    <text x="600" y="21" fill="#FFFFFF" font-size="11.5" font-weight="700">關鍵風險與商務條件</text>
    <text x="820" y="21" fill="#FDE68A" font-size="11.5" font-weight="700">DD 判定</text>

    <!-- Row 1 -->
    <rect x="1" y="32" width="910" height="33" fill="#F5F3FF"/>
    <text x="16" y="53" fill="#5B21B6" font-size="11.5" font-weight="800">泰源共同升壓站 (民間)</text>
    <text x="200" y="53" fill="#1E293B" font-size="11" font-family="JetBrains Mono, monospace">3.5 km / 22.8kV</text>
    <text x="330" y="53" fill="#047857" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">約 49 MW (無上限)</text>
    <text x="455" y="53" fill="#1E293B" font-size="11" font-family="JetBrains Mono, monospace">NT$ 0.95~1.1 億</text>
    <text x="600" y="53" fill="#334155" font-size="10.5">須自建3.5km線＋洽議管路年租金</text>
    <text x="820" y="53" fill="#059669" font-size="11" font-weight="800">★ 首選路徑</text>

    <!-- Row 2 -->
    <line x1="0" y1="65" x2="912" y2="65" stroke="#E2E8F0"/>
    <text x="16" y="86" fill="#0A1F44" font-size="11.5" font-weight="700">台電 161kV 台西 D/S</text>
    <text x="200" y="86" fill="#1E293B" font-size="11" font-family="JetBrains Mono, monospace">3.28 km / 161kV</text>
    <text x="330" y="86" fill="#1D4ED8" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">尚餘 66 MW</text>
    <text x="455" y="86" fill="#DC2626" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">NT$ 2.5~3.5 億</text>
    <text x="600" y="86" fill="#334155" font-size="10.5">台電不預留容量；自建特高壓壓垮IRR</text>
    <text x="820" y="86" fill="#D97706" font-size="11" font-weight="800">▲ 財務劣勢</text>

    <!-- Row 3 -->
    <line x1="0" y1="98" x2="912" y2="98" stroke="#E2E8F0"/>
    <text x="16" y="119" fill="#0A1F44" font-size="11.5" font-weight="700">碩力 161kV 新興升壓站</text>
    <text x="200" y="119" fill="#1E293B" font-size="11" font-family="JetBrains Mono, monospace">~0.4 km / 161kV</text>
    <text x="330" y="119" fill="#64748B" font-size="11">私有 (需商務探詢)</text>
    <text x="455" y="119" fill="#1E293B" font-size="11" font-family="JetBrains Mono, monospace">視共站協議而定</text>
    <text x="600" y="119" fill="#334155" font-size="10.5">韋能私有站，若能共站可大幅降本</text>
    <text x="820" y="119" fill="#2563EB" font-size="11" font-weight="800">◆ 商務備案</text>

    <!-- Row 4 -->
    <line x1="0" y1="131" x2="912" y2="131" stroke="#E2E8F0"/>
    <text x="16" y="152" fill="#64748B" font-size="11.5" font-weight="700">台電 台區 R/S (專饋)</text>
    <text x="200" y="152" fill="#64748B" font-size="11" font-family="JetBrains Mono, monospace">11.5 km / 22.8kV</text>
    <text x="330" y="152" fill="#DC2626" font-size="11" font-family="JetBrains Mono, monospace">上限 20 MW</text>
    <text x="455" y="152" fill="#64748B" font-size="11" font-family="JetBrains Mono, monospace">高(長距開挖)</text>
    <text x="600" y="152" fill="#DC2626" font-size="10.5">116年底完工＋埋管&gt;3年＋中央路受阻</text>
    <text x="820" y="152" fill="#DC2626" font-size="11" font-weight="800">✕ 直接排除</text>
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
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700">專題深潛①｜2025/12/1 新修《環評法》第5條 ×《海岸管理法》× 出租須知第15點</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="16" font-weight="800">單案未達 40MW/40ha，但「20公尺相鄰累積條款」與「白海豚棲地」構成最大法務不確定性</text>

  <!-- 起點節點 -->
  <rect x="30" y="84" width="210" height="86" rx="10" fill="#0A1F44" stroke="#F59E0B" stroke-width="2"/>
  <text x="44" y="108" fill="#FDE68A" font-size="11" font-weight="700">標的現況檢核</text>
  <text x="44" y="128" fill="#FFFFFF" font-size="13" font-weight="800">新興段 286-9 地號</text>
  <text x="44" y="146" fill="#CBD5E1" font-size="10.5">實租 21 公頃｜21~26 MW</text>
  <text x="44" y="162" fill="#CBD5E1" font-size="10">離島填海造陸・既已環評園區</text>

  <!-- 第一關：單案門檻 -->
  <line x1="240" y1="127" x2="292" y2="127" stroke="#1E4079" stroke-width="2.5" marker-end="url(#arrNavy)"/>
  <rect x="300" y="80" width="230" height="94" rx="10" fill="#FFFFFF" stroke="#1E4079" stroke-width="2"/>
  <text x="314" y="102" fill="#1E4079" font-size="11.5" font-weight="800">檢核點 A：新《環評法》第5條</text>
  <text x="314" y="120" fill="#334155" font-size="10.5">• 一般地面型：≥ 40 MW 或 ≥ 40 ha</text>
  <text x="314" y="136" fill="#334155" font-size="10.5">• 山坡地/水面型：≥ 10 MW 或 ≥ 5 ha</text>
  <text x="314" y="152" fill="#DC2626" font-size="10.5" font-weight="800">• 累積條款：20m 內相鄰案場須合併！</text>
  <text x="314" y="166" fill="#64748B" font-size="9.5">2025/11/14三讀、12/1生效、2026/2修子法</text>

  <!-- 分岔上：適用園區豁免 -->
  <path d="M530,104 L615,104" fill="none" stroke="#059669" stroke-width="2.5" marker-end="url(#arrOk)"/>
  <text x="538" y="96" fill="#059669" font-size="10" font-weight="800">認定標準第49條</text>
  <rect x="624" y="72" width="310" height="82" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
  <text x="638" y="94" fill="#065F46" font-size="12" font-weight="800">情境①：獲認定免實施環評（最佳）</text>
  <text x="638" y="112" fill="#064E3B" font-size="10.5">• 屬既經環評之雲林離島產業園區且無新增污染</text>
  <text x="638" y="128" fill="#064E3B" font-size="10.5">• 直接進入電業籌設，30 個月內拼併網商轉</text>
  <text x="638" y="144" fill="#047857" font-size="10" font-weight="700">✓ 須於 12/04 前取得園管局／環境部書面確認</text>

  <!-- 分岔下：觸發環評 -->
  <path d="M530,150 L575,150 L575,216 L615,216" fill="none" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arrDanger)"/>
  <text x="535" y="196" fill="#DC2626" font-size="10" font-weight="800">合併286-10/11</text>
  <rect x="624" y="170" width="310" height="106" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
  <text x="638" y="192" fill="#991B1B" font-size="12" font-weight="800">情境②：觸發環評或環差審查（高風險）</text>
  <text x="638" y="210" fill="#7F1D1D" font-size="10.5">• 286-9 與碩力 226ha 零距離緊鄰 → 合計247ha</text>
  <text x="638" y="226" fill="#7F1D1D" font-size="10.5">• 須知第15點：簽約 1 年內須完成遞件審查</text>
  <text x="638" y="242" fill="#7F1D1D" font-size="10.5">• 環評耗時 12~24 個月，資金與履約風險大增</text>
  <text x="638" y="258" fill="#B91C1C" font-size="10" font-weight="700">⚠ 若終止租約，承租人須承諾主動撤回環評案</text>

  <!-- 第二關：海岸管理法與白海豚 -->
  <path d="M135,170 L135,332 L292,332" fill="none" stroke="#D97706" stroke-width="2.5" marker-end="url(#arrNavy)"/>
  <rect x="300" y="282" width="278" height="102" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
  <text x="314" y="304" fill="#92400E" font-size="11.5" font-weight="800">檢核點 B：《海岸管理法》與生態敏感</text>
  <text x="314" y="322" fill="#78350F" font-size="10.5">• 附表12 明列須檢視「一級海岸保護區以外</text>
  <text x="314" y="337" fill="#78350F" font-size="10.5">  特定區位利用管理辦法」開發許可</text>
  <text x="314" y="353" fill="#B45309" font-size="10.5" font-weight="800">• 附錄四地圖標示北側緊鄰「中華白海豚</text>
  <text x="314" y="368" fill="#B45309" font-size="10.5" font-weight="800">  野生動物重要棲息環境」</text>

  <line x1="578" y1="332" x2="615" y2="332" stroke="#D97706" stroke-width="2.5" marker-end="url(#arrNavy)"/>
  <rect x="624" y="290" width="310" height="94" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
  <text x="638" y="312" fill="#92400E" font-size="12" font-weight="800">海岸特定區位許可連動契約條款</text>
  <text x="638" y="330" fill="#334155" font-size="10.5">• 若須申請：須於簽約起 1 年內完成遞件</text>
  <text x="638" y="346" fill="#334155" font-size="10.5">• 優惠起算緩衝：可改自審查通過日起 3 年內</text>
  <text x="638" y="362" fill="#334155" font-size="10.5">  取得電業執照，仍享前 2 年免租金優惠</text>
  <text x="638" y="376" fill="#B45309" font-size="9.5" font-weight="700">★ 惟須先釐清是否適用既成填海園區之豁免條件</text>

  <!-- 底部行動結論條 -->
  <rect x="30" y="406" width="904" height="66" rx="10" fill="#0A1F44"/>
  <text x="48" y="431" fill="#FDE68A" font-size="12" font-weight="800">麥肯錫法務 DD 關鍵結論（So What?）</text>
  <text x="48" y="453" fill="#FFFFFF" font-size="11.5">本案契約第 9 條與第 14 條已將「環評／海岸許可」風險完全轉嫁予承租人（自費辦理、逾期沒收 2 年預繳租金＋ 6 個月擔保金）。</text>
  <text x="48" y="467" fill="#CBD5E1" font-size="10.5">建議將「取得園管局／環境部對 286-9 免環評與免海岸許可書面釋疑」列為 12/11 IC 審查之硬性否決門檻（Gate 2）。</text>
</svg>`,

  // SVG 4: 上一案招租法人外資投資者架構與競合關係圖
  venaInvestorStructure: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 460" role="img" aria-label="上一案外資法人投資者韋能能源與碩力光能股權架構及競合分析圖">
  <defs>
    <marker id="arrDown" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1E4079"/></marker>
  </defs>
  <rect width="960" height="460" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700">專題深潛②｜上一案承租外資法人（2019 標租 → 2023 啟用 271.968 MW 全台最大光電島）</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="16" font-weight="800">貝萊德 / GIP 旗下韋能能源（碩力光能）環抱本基地並握有便橋維運權，具備絕對主場優勢</text>

  <!-- 左半：三層股權與實績架構 -->
  <rect x="26" y="74" width="440" height="364" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="44" y="100" fill="#0A1F44" font-size="13" font-weight="800">上一案外資控制權與專案執行架構</text>

  <!-- Layer 1: BlackRock / GIP -->
  <rect x="52" y="116" width="388" height="62" rx="8" fill="#0A1F44"/>
  <text x="68" y="138" fill="#FDE68A" font-size="10.5" font-weight="700">最終母基金（2024 併購整合）</text>
  <text x="68" y="158" fill="#FFFFFF" font-size="13" font-weight="800">BlackRock 貝萊德 × GIP（全球基礎建設合夥基金）</text>
  <text x="68" y="172" fill="#94A3B8" font-size="9.5">全球頂尖基礎建設資本，具極低資金成本與長期持有能力</text>

  <line x1="246" y1="178" x2="246" y2="202" stroke="#1E4079" stroke-width="2.5" marker-end="url(#arrDown)"/>

  <!-- Layer 2: Vena Energy -->
  <rect x="52" y="208" width="388" height="64" rx="8" fill="#1E4079"/>
  <text x="68" y="230" fill="#93C5FD" font-size="10.5" font-weight="700">亞太營運母公司（總部：新加坡）</text>
  <text x="68" y="250" fill="#FFFFFF" font-size="13" font-weight="800">韋能能源（Vena Energy）</text>
  <text x="68" y="265" fill="#DBEAFE" font-size="9.5">亞太最大民營再生能源開發商之一，深耕台灣地面/離島光電</text>

  <line x1="246" y1="272" x2="246" y2="296" stroke="#1E4079" stroke-width="2.5" marker-end="url(#arrDown)"/>

  <!-- Layer 3: 碩力光能 + 星能統包 -->
  <rect x="52" y="302" width="232" height="118" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
  <text x="64" y="324" fill="#92400E" font-size="12" font-weight="800">碩力光能股份有限公司</text>
  <text x="64" y="343" fill="#78350F" font-size="10.5">• 承租：286-10 &amp; 286-11 (226 ha)</text>
  <text x="64" y="360" fill="#78350F" font-size="10.5">• 容量：271.968 MW (約68萬片模組)</text>
  <text x="64" y="377" fill="#78350F" font-size="10.5">• 年發電：~4 億度 (≈1,470 kWh/kWp)</text>
  <text x="64" y="394" fill="#78350F" font-size="10.5">• 商轉：2022分期併網 / 2023/4開幕</text>
  <text x="64" y="410" fill="#B45309" font-size="9.5" font-weight="700">★ 租期同樣為 6~20 年（只租不售）</text>

  <rect x="296" y="302" width="144" height="118" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>
  <text x="308" y="324" fill="#1E40AF" font-size="11.5" font-weight="800">核心工程夥伴</text>
  <text x="308" y="344" fill="#1E293B" font-size="10.5" font-weight="700">星能股份有限公司</text>
  <text x="308" y="360" fill="#475569" font-size="9.5">(台泥集團旗下)</text>
  <text x="308" y="379" fill="#334155" font-size="9.5">• 統包場內 161kV</text>
  <text x="308" y="393" fill="#334155" font-size="9.5">  特高壓變電站(4主變)</text>
  <text x="308" y="407" fill="#334155" font-size="9.5">• 161kV 地下輸電線</text>

  <!-- 右半：對本案 286-9 的四大競合衝擊矩陣 -->
  <rect x="486" y="74" width="448" height="364" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="504" y="100" fill="#0A1F44" font-size="13" font-weight="800">對本案 286-9 投資者的四大戰略影響</text>

  <rect x="504" y="116" width="412" height="72" rx="8" fill="#FEF2F2" stroke="#FCA5A5"/>
  <text x="518" y="137" fill="#991B1B" font-size="11.5" font-weight="800">① 便橋路權掐喉（須知第 62 點）</text>
  <text x="518" y="155" fill="#7F1D1D" font-size="10.5">臨時施工便橋由「既有廠商（碩力）」負責保養維護且兩側已架</text>
  <text x="518" y="171" fill="#7F1D1D" font-size="10.5">設輸電管路；園管局明言不協調，本方進場重機具須與碩力談判。</text>

  <rect x="504" y="198" width="412" height="72" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="518" y="219" fill="#92400E" font-size="11.5" font-weight="800">② 競標回饋金的不對稱優勢</text>
  <text x="518" y="237" fill="#78350F" font-size="10.5">韋能若投標，既有 161kV 站、O&amp;M 駐場班組與便橋均可攤提共享，</text>
  <text x="518" y="253" fill="#78350F" font-size="10.5">邊際成本遠低於新進者，有能力出到 22%~25%+ 回饋金搶標。</text>

  <rect x="504" y="280" width="412" height="72" rx="8" fill="#ECFDF5" stroke="#6EE7B7"/>
  <text x="518" y="301" fill="#065F46" font-size="11.5" font-weight="800">③ 絕佳發電效能基準驗證（真實運轉實績）</text>
  <text x="518" y="319" fill="#064E3B" font-size="10.5">碩力 272MW 雙面模組年發電 4 億度，證實新興區實測年等效日照</text>
  <text x="518" y="335" fill="#064E3B" font-size="10.5">達 1,420~1,470 kWh/kWp，顯著降低本案資源評估不確定性。</text>

  <rect x="504" y="362" width="412" height="62" rx="8" fill="#EFF6FF" stroke="#93C5FD"/>
  <text x="518" y="383" fill="#1E40AF" font-size="11.5" font-weight="800">④ 合作探詢策略：化競爭為共贏</text>
  <text x="518" y="401" fill="#1E3A8A" font-size="10.5">12/05 前主動拜會韋能台灣團隊：確認其參標意願、探詢便橋共用</text>
  <text x="518" y="415" fill="#1E3A8A" font-size="10.5">費率與 161kV 共站／聯合投標（Consortium）可行性。</text>
</svg>`,

  // SVG 5: 20年現金流結構與五大情境 IRR / DSCR 壓力測試圖
  financialIrrChart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 500" role="img" aria-label="20年財務DCF五大情境IRR與政府抽成壓力測試圖">
  <rect width="960" height="500" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700">財務 DD 壓力測試｜20年租期（前2年建置免租、後18年售電與回饋金）</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="16" font-weight="800">官方 21MW+FIT 基準案呈負報酬 (-1.35%)；唯 26MW+100%高價CPPA+泰源併網方能轉正</text>

  <!-- 左圖：營收流向拆解（情境一 vs 情境三） -->
  <rect x="24" y="72" width="380" height="404" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="42" y="98" fill="#0A1F44" font-size="13" font-weight="800">第3年營運營收分配（為何基準案失血？）</text>
  <text x="42" y="115" fill="#64748B" font-size="10">政府三層抽成（土地租金＋海堤費＋≥20%回饋金）佔總營收 31%~37%</text>

  <!-- 堆疊長條 1: 情境一 (120.9M) -->
  <text x="42" y="144" fill="#991B1B" font-size="11.5" font-weight="800">情境一：21MW (70% FIT + 30% CPPA)｜年營收 1.21 億</text>
  <rect x="42" y="154" width="340" height="34" rx="6" fill="#E2E8F0"/>
  <!-- 回饋金 20% = 68px -->
  <rect x="42" y="154" width="68" height="34" rx="6" fill="#DC2626"/>
  <text x="50" y="175" fill="#FFFFFF" font-size="9.5" font-weight="700">回饋 20%</text>
  <!-- 租金+海堤 16.9% = 57px -->
  <rect x="110" y="154" width="58" height="34" fill="#F59E0B"/>
  <text x="115" y="175" fill="#0A1F44" font-size="9.5" font-weight="700">租16.9%</text>
  <!-- O&M+保險 15.4% = 52px -->
  <rect x="168" y="154" width="52" height="34" fill="#64748B"/>
  <text x="174" y="175" fill="#FFFFFF" font-size="9" font-weight="700">維運15%</text>
  <!-- EBITDA 47.7% = 162px -->
  <rect x="220" y="154" width="162" height="34" rx="4" fill="#94A3B8"/>
  <text x="234" y="175" fill="#FFFFFF" font-size="10" font-weight="800">EBITDA 5,770萬 (DSCR 0.94x✕)</text>

  <!-- 堆疊長條 2: 情境三 (201.7M) -->
  <text x="42" y="220" fill="#065F46" font-size="11.5" font-weight="800">情境三：26MW (100% CPPA 5.5元)｜年營收 2.02 億</text>
  <rect x="42" y="230" width="340" height="34" rx="6" fill="#E2E8F0"/>
  <rect x="42" y="230" width="70" height="34" rx="6" fill="#DC2626"/>
  <text x="50" y="251" fill="#FFFFFF" font-size="9.5" font-weight="700">回饋 20.6%</text>
  <rect x="112" y="230" width="34" height="34" fill="#F59E0B"/>
  <text x="115" y="251" fill="#0A1F44" font-size="9" font-weight="700">租10%</text>
  <rect x="146" y="230" width="36" height="34" fill="#64748B"/>
  <text x="149" y="251" fill="#FFFFFF" font-size="9" font-weight="700">維11%</text>
  <rect x="182" y="230" width="200" height="34" rx="4" fill="#059669"/>
  <text x="196" y="251" fill="#FFFFFF" font-size="10" font-weight="800">EBITDA 1.19億 (DSCR 1.64x✓)</text>

  <!-- 20年累計現金流出彙總卡 -->
  <rect x="42" y="286" width="340" height="172" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="56" y="308" fill="#0A1F44" font-size="11.5" font-weight="800">初期必備資金與 20 年法定抽成（未稅基準）</text>
  <line x1="56" y1="316" x2="368" y2="316" stroke="#E2E8F0"/>
  <text x="56" y="336" fill="#334155" font-size="10.5">• 3% 投標保證金 (12/17 前繳)</text>
  <text x="366" y="336" text-anchor="end" fill="#0A1F44" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">NT$ 53.7 萬</text>
  <text x="56" y="356" fill="#334155" font-size="10.5">• 簽約擔保金 (6 個月租金)</text>
  <text x="366" y="356" text-anchor="end" fill="#0A1F44" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">NT$ 894.6 萬</text>
  <text x="56" y="376" fill="#334155" font-size="10.5">• 簽約預繳 2 年租金 (含5%稅)</text>
  <text x="366" y="376" text-anchor="end" fill="#0A1F44" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">NT$ 3,757.3 萬</text>
  <text x="56" y="396" fill="#B45309" font-size="10.5" font-weight="700">• 卵塊石＋消波塊搬運特殊成本</text>
  <text x="366" y="396" text-anchor="end" fill="#B45309" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">NT$ 6,600+ 萬</text>
  <text x="56" y="416" fill="#DC2626" font-size="10.5" font-weight="700">• 20年土地租金 (CPI 2% 計)</text>
  <text x="366" y="416" text-anchor="end" fill="#DC2626" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">NT$ 3.99 億元</text>
  <text x="56" y="436" fill="#DC2626" font-size="10.5" font-weight="700">• 18年電價回饋金 (20%底價)</text>
  <text x="366" y="436" text-anchor="end" fill="#DC2626" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">NT$ 4.18~7.09 億</text>

  <!-- 右圖：五大情境 Equity IRR & Project IRR 橫向柱狀比較 -->
  <rect x="420" y="72" width="516" height="404" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="438" y="98" fill="#0A1F44" font-size="13" font-weight="800">五大情境無槓桿 Project IRR 與槓桿 Equity IRR (70% LTV)</text>
  <text x="438" y="115" fill="#64748B" font-size="10">基準假設：C5 EPC 4.15~4.3萬/kWp、搬石 6,600 萬、債息 2.8% / 15年、年衰減 0.55%</text>

  <!-- 圖例 -->
  <rect x="640" y="126" width="12" height="12" rx="2" fill="#1D4ED8"/>
  <text x="657" y="136" fill="#334155" font-size="10" font-weight="700">Project IRR (無槓桿)</text>
  <rect x="782" y="126" width="12" height="12" rx="2" fill="#059669"/>
  <text x="799" y="136" fill="#334155" font-size="10" font-weight="700">Equity IRR (70%融資)</text>

  <!-- 零軸線 x=625 -->
  <line x1="625" y1="150" x2="625" y2="418" stroke="#0A1F44" stroke-width="1.5"/>
  <text x="625" y="434" text-anchor="middle" fill="#0A1F44" font-size="10" font-weight="700">0%</text>
  <!-- 目標門檻線 8% (scale: 1% = 22px -> 8% = +176px => 801) -->
  <line x1="801" y1="150" x2="801" y2="418" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="801" y="434" text-anchor="middle" fill="#B45309" font-size="10" font-weight="800">8% 門檻</text>

  <!-- 情境一: PIRR -1.35% (-30px), EIRR -9.44% (capped -120px) -->
  <text x="438" y="172" fill="#991B1B" font-size="11" font-weight="800">S1 官方基準</text>
  <text x="438" y="186" fill="#64748B" font-size="9.5">21MW・70%FIT・20%回饋</text>
  <rect x="595" y="160" width="30" height="13" rx="2" fill="#EF4444"/>
  <text x="589" y="171" text-anchor="end" fill="#DC2626" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">-1.35%</text>
  <rect x="515" y="176" width="110" height="13" rx="2" fill="#991B1B"/>
  <text x="509" y="187" text-anchor="end" fill="#991B1B" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">-9.44%</text>

  <!-- 情境二: PIRR 2.02% (+44px), EIRR 1.67% (+37px) -->
  <text x="438" y="226" fill="#0A1F44" font-size="11" font-weight="800">S2 全綠電 21MW</text>
  <text x="438" y="240" fill="#64748B" font-size="9.5">21MW・100%CPPA 5.3元</text>
  <rect x="625" y="214" width="44" height="13" rx="2" fill="#1D4ED8"/>
  <text x="675" y="225" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+2.02%</text>
  <rect x="625" y="230" width="37" height="13" rx="2" fill="#D97706"/>
  <text x="668" y="241" fill="#B45309" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+1.67% (DSCR 1.35x)</text>

  <!-- 情境三: PIRR 3.85% (+85px), EIRR 6.77% (+149px) -->
  <rect x="432" y="262" width="490" height="48" rx="6" fill="#ECFDF5"/>
  <text x="438" y="280" fill="#065F46" font-size="11" font-weight="800">S3 高密優化 ★</text>
  <text x="438" y="294" fill="#047857" font-size="9.5">26MW・CPPA 5.5元・泰源</text>
  <rect x="625" y="269" width="85" height="13" rx="2" fill="#1D4ED8"/>
  <text x="716" y="280" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+3.85%</text>
  <rect x="625" y="285" width="149" height="13" rx="2" fill="#059669"/>
  <text x="780" y="296" fill="#065F46" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">+6.77% (續租可&gt;8.5%)</text>

  <!-- 情境四: PIRR 2.52% (+55px), EIRR 3.10% (+68px) -->
  <text x="438" y="336" fill="#0A1F44" font-size="11" font-weight="800">S4 自建 161kV</text>
  <text x="438" y="350" fill="#64748B" font-size="9.5">26MW・併台西D/S (+1.75億)</text>
  <rect x="625" y="324" width="55" height="13" rx="2" fill="#1D4ED8"/>
  <text x="686" y="335" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+2.52%</text>
  <rect x="625" y="340" width="68" height="13" rx="2" fill="#F59E0B"/>
  <text x="699" y="351" fill="#B45309" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+3.10% (CAPEX過高)</text>

  <!-- 情境五: PIRR 3.03% (+67px), EIRR 4.55% (+100px) -->
  <text x="438" y="390" fill="#0A1F44" font-size="11" font-weight="800">S5 競標25%壓力</text>
  <text x="438" y="404" fill="#64748B" font-size="9.5">26MW・回饋金拉高至25%</text>
  <rect x="625" y="378" width="67" height="13" rx="2" fill="#1D4ED8"/>
  <text x="698" y="389" fill="#1D4ED8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+3.03%</text>
  <rect x="625" y="394" width="100" height="13" rx="2" fill="#F59E0B"/>
  <text x="731" y="405" fill="#B45309" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">+4.55% (少賺1.77億)</text>

  <text x="438" y="462" fill="#0A1F44" font-size="10.5" font-weight="800">★ 投資紀律鐵律：回饋金每加碼 1%，20年現金流少 3,550 萬；絕對禁出逾 21.5% 標價！</text>
</svg>`,

  // SVG 6: 16天極限備標甘特圖與30個月完工併網懲罰紅線圖
  sprintPenaltyTimeline: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 470" role="img" aria-label="16天極限備標甘特圖與決標後30個月履約懲罰紅線圖">
  <rect width="960" height="470" rx="12" fill="#F8FAFC"/>
  <rect x="0" y="0" width="960" height="54" rx="12" fill="#0A1F44"/>
  <rect x="0" y="42" width="960" height="12" fill="#0A1F44"/>
  <text x="24" y="25" fill="#FDE68A" font-size="11" font-weight="700">專案時程控制｜115/12/17 17:00 截標（剩餘 16 天）× 決標後 36 個月履約違約紅線</text>
  <text x="24" y="44" fill="#FFFFFF" font-size="16" font-weight="800">12/11 投資委員會 (IC) 為最後止損點；得標後 30 個月須併網，逾期最高罰 6 個月租金並解約</text>

  <!-- 上半部：16 天極限備標甘特圖 -->
  <rect x="24" y="70" width="912" height="205" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="42" y="94" fill="#0A1F44" font-size="12.5" font-weight="800">第一階段：16 天備標衝刺甘特圖（2026/12/01 ～ 2026/12/17 17:00 寄達南港園管局）</text>

  <!-- 日期軸 -->
  <g font-size="10" font-family="JetBrains Mono, monospace" fill="#475569">
    <text x="240" y="114">12/01</text><text x="320" y="114">12/03</text><text x="400" y="114">12/05</text>
    <text x="480" y="114">12/07</text><text x="560" y="114">12/09</text><text x="640" y="114">12/11</text>
    <text x="720" y="114">12/13</text><text x="800" y="114">12/15</text><text x="874" y="114" fill="#DC2626" font-weight="800">12/17</text>
  </g>
  <line x1="240" y1="120" x2="912" y2="120" stroke="#CBD5E1"/>
  <!-- 垂直輔助線 -->
  <line x1="654" y1="120" x2="654" y2="262" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="890" y1="120" x2="890" y2="262" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>

  <!-- 工作條 -->
  <text x="42" y="142" fill="#1E293B" font-size="11" font-weight="700">1. 現勘＋便橋實測＋環評函詢</text>
  <rect x="242" y="129" width="160" height="18" rx="4" fill="#1D4ED8"/>
  <text x="250" y="142" fill="#FFFFFF" font-size="9.5" font-weight="700">A01 / A03 (12/01-04)</text>

  <text x="42" y="168" fill="#1E293B" font-size="11" font-weight="700">2. 泰源升壓站＆韋能商務訪談</text>
  <rect x="280" y="155" width="195" height="18" rx="4" fill="#7C3AED"/>
  <text x="288" y="168" fill="#FFFFFF" font-size="9.5" font-weight="700">A02 / A04 / A06 (12/02-06)</text>

  <text x="42" y="194" fill="#1E293B" font-size="11" font-weight="700">3. 39.5萬方搬石報價＆26MW設計</text>
  <rect x="330" y="181" width="240" height="18" rx="4" fill="#D97706"/>
  <text x="338" y="194" fill="#FFFFFF" font-size="9.5" font-weight="700">A05 / A07 / A08 (12/03-08)</text>

  <text x="42" y="220" fill="#1E293B" font-size="11" font-weight="700">4. CPPA意向＋銀行保函＋IC決議</text>
  <rect x="490" y="207" width="172" height="18" rx="4" fill="#059669"/>
  <text x="498" y="220" fill="#FFFFFF" font-size="9.5" font-weight="700">A09 / A10 / ★IC 12/11</text>

  <text x="42" y="246" fill="#991B1B" font-size="11" font-weight="800">5. 繳3%保證金＋12+15份雙掛號</text>
  <rect x="662" y="233" width="228" height="18" rx="4" fill="#DC2626"/>
  <text x="670" y="246" fill="#FFFFFF" font-size="9.5" font-weight="700">A12 封標用印 → 12/17 17:00 截標</text>

  <!-- 下半部：決標後 36 個月履約里程碑與懲罰紅線 -->
  <rect x="24" y="290" width="912" height="162" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="42" y="314" fill="#0A1F44" font-size="12.5" font-weight="800">第二階段：決標後關鍵履約時限與懲罰性違約金紅線（出租須知第 13~15 點）</text>

  <!-- 進度主軸 -->
  <line x1="72" y1="362" x2="880" y2="362" stroke="#0A1F44" stroke-width="4"/>

  <!-- 節點 1: T+0 決標 -->
  <circle cx="72" cy="362" r="9" fill="#0A1F44"/>
  <text x="72" y="344" text-anchor="middle" fill="#0A1F44" font-size="11" font-weight="800">T+0 決標</text>
  <text x="72" y="385" text-anchor="middle" fill="#475569" font-size="9.5">三階段開標</text>
  <text x="72" y="399" text-anchor="middle" fill="#475569" font-size="9.5">回饋金最高得標</text>

  <!-- 節點 2: T+3個月 簽約 -->
  <circle cx="255" cy="362" r="9" fill="#1D4ED8"/>
  <text x="255" y="344" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="800">T+3 個月</text>
  <text x="255" y="385" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="700">完成簽約＆繳款</text>
  <text x="255" y="400" text-anchor="middle" fill="#475569" font-size="9.5">繳擔保金+預繳2年租</text>
  <text x="255" y="415" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">逾期罰 2 個月租金</text>

  <!-- 節點 3: T+12個月 施工許可 -->
  <circle cx="465" cy="362" r="9" fill="#D97706"/>
  <text x="465" y="344" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">T+12 個月</text>
  <text x="465" y="385" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="700">取得施工許可</text>
  <text x="465" y="400" text-anchor="middle" fill="#475569" font-size="9.5">(若需環評1年內遞件)</text>
  <text x="465" y="415" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">逾期再罰 2 個月租金</text>

  <!-- 節點 4: T+30個月 完成併網 -->
  <circle cx="675" cy="362" r="10" fill="#DC2626"/>
  <text x="675" y="344" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="800">T+30 個月 (2.5年)</text>
  <text x="675" y="385" text-anchor="middle" fill="#991B1B" font-size="10" font-weight="800">完工並與台電併網</text>
  <text x="675" y="400" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">逾期再罰 2 個月(累計6個月)</text>
  <text x="675" y="415" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="700">準時併網可退施工許可罰款</text>

  <!-- 節點 5: T+36個月 電業執照 -->
  <circle cx="868" cy="362" r="10" fill="#059669"/>
  <text x="868" y="344" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">T+36 個月 (3年)</text>
  <text x="868" y="385" text-anchor="middle" fill="#065F46" font-size="10" font-weight="800">取得電業執照</text>
  <text x="868" y="400" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="700">✓ 享前 2 年免租金優惠</text>
  <text x="868" y="415" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">✕ 逾期沒收預繳2年租並解約</text>

  <text x="42" y="441" fill="#64748B" font-size="9.5">註：建置期間違反股權轉讓限制（變動 ≥30% 未核准，或電業籌備處新設公司轉讓股權），按月罰 2 個月租金，最高罰 2 年租金並終止租約。</text>
</svg>`
};
