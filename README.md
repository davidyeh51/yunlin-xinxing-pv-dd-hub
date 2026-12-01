# 雲林離島式基礎產業園區新興區東二區（新興段 286-9）太陽光電招租案｜投資盡職調查・決策暨行動方案追蹤平台

本專案為針對經濟部產業園區管理局 115 年 11 月 17 日 `經園營二字第 1150108946A 號`（[官方公告連結](https://www.bip.gov.tw/News_Content/5489/167307)）所建立的**全繁體中文麥肯錫架構投資盡職調查（DD）與決策追蹤平台**，部署於 **GitHub Pages** 並整合 **Supabase PostgreSQL（RLS 行級安全）**。

## 核心模組

1. **首頁決策主控台 (`index.html`)**：
   - 麥肯錫 SCQA 核心定調：**有條件參與（Conditional-Go）**與四道 Go/No-Go 決策關卡。
   - **可擴充會議簡報中心**：首頁直連 `M01` 完整簡報，預留 `M02`、`M03` 會議卡位，並支援透過 UI 與 Supabase 持續新增 `M04+` 會議簡報。
   - **三大指定焦點專題深潛**：
     - 環評法 2025/12/1 新制（40MW/40ha 及 20m 相鄰合併計算）✕ 海岸管理法 ✕ 中華白海豚棲地。
     - 上一案法人外資（BlackRock / GIP 旗下新加坡韋能能源 Vena Energy / 碩力光能 271.968 MW）與便橋維護權競合。
     - 附近距離最近升壓站評比（碩力場內 0.4km / 台西 D/S 3.28km 餘 66MW / **泰源共同升壓站 3.5km 餘 49MW 首選** / 台區 R/S 11.5km 排除）。
   - **互動 20 年 DCF / IRR 壓力測試模擬器**：即時調整容量、CPPA 比例與電價、競標回饋金、併網與搬石成本、續租年限。
   - **全域即時關鍵字檢索引擎 (`Ctrl+K`)**：跨 14 頁簡報投影片與講稿、法律/財務/技術條文、關卡、行動與團隊紀要毫秒檢索。

2. **麥肯錫 10 分鐘執行簡報 (`briefings/m01-dd-executive-briefing.html`)**：
   - 14 頁行動結論標題簡報（含 10:00 倒數計時器、三段式顧問講稿備忘錄、簡報內搜尋、全螢幕與列印全冊）。
   - 內嵌並獨立匯出 **6 張原創重繪高精度 SVG 圖表**（`assets/svg/`）。

3. **Supabase 安全整合 (`supabase/schema.sql`)**：
   - 純前端僅暴露公開 `SUPABASE_URL` 與 `Publishable Key`，**絕不含 `service_role` 私鑰**。
   - 4 張資料表（`yl_pv_dd_gates`、`yl_pv_dd_actions`、`yl_pv_dd_meetings`、`yl_pv_dd_notes`）全面啟用 PostgreSQL RLS，僅限經 Supabase Auth 驗證之團隊成員讀寫。
