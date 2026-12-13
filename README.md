# 紅筆阿Sir · HKDSE Paper 3 Integrated Skills 毒舌批改助手

專為香港中學生同英文老師而設嘅 **Mobile-First Web App / PWA**。學生用手機影低自己寫嘅 **Paper 3 Part B 作文**、**Marking Scheme** 同 **Data File**，由 **Google Gemini 4 Hydrogen / 3.5 Flash-Lite 免費視覺模型**自動批改四大評分標準，並以地道香港廣東話、風趣幽默諷刺但**嚴格零粗口**嘅語氣串醒學生知錯邊度同點樣執返分！

## 核心功能

- **手機即影即改（PWA）**：支援手機直接開相機影多頁作文、Marking Scheme 同 Data File，自動喺瀏覽器端壓縮相片，可「加入主畫面」當 App 用。
- **HKDSE Paper 3 四大準則完整分析**：
  - **Task Completion (TC)**：逐點核對 Marking Scheme 同 Data File 陷阱（漏點、計錯數、寫一半）並教返點補分。
  - **Language (L)**：自動捉出 wholesale lifting（照抄 Data File）同中式英文，提供原文 vs 改靚逐句示範。
  - **Coherence & Organization (C)**：檢查分段、副標題、Topic Sentence 同連接詞流暢度。
  - **Appropriacy (A)**：檢查 Format（Proposal / Formal Email / Letter / Speech / Article 等）同語氣 Register 清單。
  - **Level 5\*\* 升級示範**：抽出學生最弱段落，阿Sir 親自改寫成 5\*\* 級示範兼講解技巧。
- **三級毒舌辣度調節（全程零粗口）**：
  - `微辣 · 溫柔暗串`
  - `中辣 · 毒舌補習名師`
  - `特辣 · 改到懷疑人生`
- **一鍵複製 WhatsApp 評語 & 列印紅筆報告 PDF**。
- **內置真實感 DSE Paper 3 範例 Demo**：未入 API Key 都可以即時試玩同切換三級辣度！

## 本地啟動

```bash
npm install
cp .env.example .env.local
# 喺 .env.local 填入你嘅 GEMINI_API_KEY（或留空直接喺網頁右上角「設定」輸入）
npm run dev
```

開啟瀏覽器前往 `http://localhost:3000`。

## 部署去 Vercel（推薦俾學生直接用）

1. 將此專案推上 GitHub Repo。
2. 登入 [Vercel](https://vercel.com/) 匯入該 Repo。
3. 喺 **Project Settings -> Environment Variables** 加入：
   - `GEMINI_API_KEY`：喺 [Google AI Studio](https://aistudio.google.com/apikey) 申請嘅 API Key
   - `GEMINI_MODEL`（選填）：預設 `gemini-4-hydrogen`（最新免費推薦），如多人使用追求更高每日免費額度可改為 `gemini-3.5-flash-lite`
4. 按 **Deploy** 完成後，將網址發俾學生用手機瀏覽器打開即可使用（iOS Safari / Android Chrome 可「加入主畫面」安裝為 PWA）。
