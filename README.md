# AntiGravity 2 新機安裝懶人包與 YouTube 知識庫建置建議清單

> 線上互動版清單（可勾選安裝進度、搜尋篩選、一鍵複製給 AI Agent 的提示詞）：  
> **https://eduworksmart-boop.github.io/antigravity-new-pc-guide/**

在一台**全新電腦安裝完 Google Antigravity 2 之後**，建議採用「**先基礎環境與工作流 → 再語音輸入與雲端連線 → 最後依教學需求選裝**」的順序安裝，避免一次裝太多用不到的外部服務而卡關。

---

## 一、新機起手必裝（第 1 層：環境、基礎連線與開工／收工）

| 優先度 | 名稱 | 用途說明 | GitHub 連結 |
| :---: | :--- | :--- | :--- |
| ⭐⭐⭐ 必裝 | **AntiGravity 專屬懶人包（精簡 6 合 1）** | 整合 NotebookLM、GitHub、Firebase、生圖、工作流與 Obsidian 筆記（直接讀寫 vault，不裝 MCPVault）。交給 Agent 讀 `SKILL.md` 即可挑選安裝。 | [mathruffian-dot/antigravity-lazy-pack](https://github.com/mathruffian-dot/antigravity-lazy-pack) |
| ⭐⭐⭐ 必裝 | **跨裝置管理三技能（AntiGravity 2 版）** | 提供 `project-init`、`startup`、`shutdown` 三個技能，讓不同電腦與雲端 VM 之間能無縫接續專案進度與 Git 同步。 | [mathruffian-dot/cross-device-agent-skills-antigravity2](https://github.com/mathruffian-dot/cross-device-agent-skills-antigravity2) |
| ⭐⭐ 推薦 | **AntiGravity 2 完整版懶人包（15 技能）** | 涵蓋 `00-env-setup`（環境快篩）、`02-essentials`、GitHub、Obsidian、第二大腦、Supabase、Firebase、本機 Ollama、Gemini API、Chezmoi 跨機同步等 15 個獨立技能，建議按需挑選。 | [mathruffian-dot/codex-lazy-packs-antigravity2](https://github.com/mathruffian-dot/codex-lazy-packs-antigravity2) |
| ⭐⭐ 推薦 | **教師核心 Python 工具包（EP03）** | 內含 Windows 一鍵腳本與 `AGENT_SETUP_教學檔案處理工具包.md`，自動建 Python 3.12 `.venv` 並裝好 10 項處理 Word / PDF / Excel / 考卷的核心套件（刻意避開易卡住的編譯地雷）。 | [mathruffian-dot/ai-agent-ep03](https://github.com/mathruffian-dot/ai-agent-ep03) |
| ⭐⭐ 推薦 | **Antigravity 台灣繁體中文化 ＋ 額度／上下文儀表（一鍵整合）** | Windows 專用一鍵整合包：同時完成 Antigravity 全介面台灣繁體中文化與額度／上下文 Token 用量儀表板，已處理 DOM 隔離與簡繁衝突並將儀表面板切為繁中，內建 `AI_INSTALL_GUIDE.md`、隔離乾跑預檢與一鍵還原原版（需 Node.js >= 22.12.0）。 | [web500tw-boop/antigravity-tw-with-Quota](https://github.com/web500tw-boop/antigravity-tw-with-Quota) |

---

## 二、語音輸入與語音回覆（第 2 層：提升對話效率）

| 優先度 | 名稱 | 用途說明 | GitHub 連結 |
| :---: | :--- | :--- | :--- |
| ⭐⭐⭐ 必裝 | **Hex 免費本地語音輸入（台灣繁中版）** | 免費、美國團隊開發的本機語音聽寫工具，三師爸已整合 OpenCC `s2twp`（自動轉台灣繁體用語）並避開 Windows 注音 `Ctrl+Space` 熱鍵衝突，Windows 一行即可安裝。 | [mathruffian-dot/hex-zh-hant](https://github.com/mathruffian-dot/hex-zh-hant) |
| ⭐ 選裝 | **Agent 免費語音回覆技能（Edge-TTS）** | 讓 AntiGravity 用台灣中文語音（預設 `zh-TW-YunJheNeural`）直接唸出結論與下一步，免 API Key、首聲約 1–2 秒、行內播放不跳視窗。 | [mathruffian-dot/agent-speak-skill](https://github.com/mathruffian-dot/agent-speak-skill) |

---

## 三、外部知識庫與免費網站／資料庫（第 3 層：雲端連接器）

| 優先度 | 名稱 | 用途說明 | GitHub 連結 |
| :---: | :--- | :--- | :--- |
| ⭐⭐ 推薦 | **NotebookLM MCP 懶人包（AntiGravity 版）** | 讓 AntiGravity 直接建立筆記本、加來源、提問與生成簡報／音訊；內附 Windows 繁中 `cp950` 避坑指南與桌面版／CLI 雙設定檔路徑說明（需注意應使用 `--python 3.12`）。 | [mathruffian-dot/notebooklm-mcp-lazy-pack](https://github.com/mathruffian-dot/notebooklm-mcp-lazy-pack) |
| ⭐⭐ 推薦 | **Cloudflare Workers + D1 一句話連接包** | 透過瀏覽器 OAuth 授權一次，即可免費擁有公開網頁託管（Workers）＋ SQL 資料庫（D1），適合快速上架課堂互動網頁與文字雲。 | [mathruffian-dot/agent-connect-lazy-pack](https://github.com/mathruffian-dot/agent-connect-lazy-pack) |

---

## 四、教學與專案實作加值包（第 4 層：依需求選裝）

| 優先度 | 名稱 | 用途說明 | GitHub 連結 |
| :---: | :--- | :--- | :--- |
| ⭐⭐ 推薦 | **三師爸 × 令狐 AI Agent 影片每週自動轉 MD** | 已建立定期任務：每週一上午 7:00 自動抓三師爸 Sense Bar 與令狐 AI 複利實驗室過去 7 天的 AI Agent 知識影片，轉繁體 MD 存入 Obsidian 的 Clippings 並更新索引（詳細流程見第五節）。 | [mathruffian-dot/sensebar-agent-knowledge-vault-builder](https://github.com/mathruffian-dot/sensebar-agent-knowledge-vault-builder) |
| ⭐⭐ 推薦 | **教師研習綜合包（含語音容錯規則）** | 內含 `voice-input-normalization`（語音輸入錯字與音譯容錯規則）、`slide-setup`、`video-workflow` 等可搬移的 `.agents/skills/` 技能與最小專案規則範本。 | [mathruffian-dot/chatgpt-app-ai-agent-workshop-kit-antigravity2](https://github.com/mathruffian-dot/chatgpt-app-ai-agent-workshop-kit-antigravity2) |
| ⭐ 選裝 | **Gemini Gem 升級 Skill 工具包** | 把原本存在 Google Drive / Gemini 裡的舊有 Gem 自動盤點並升級成可攜帶的 Agent Skill（`SKILL.md`）。 | [mathruffian-dot/gem-to-skill-kit](https://github.com/mathruffian-dot/gem-to-skill-kit) |
| ⭐ 選裝 | **GAS 與 Google Classroom 自動化套件** | 透過 `clasp` 讓 Agent 直接讀寫與部署 Google Apps Script（不用再手動複製貼上），或代理 Google Classroom 派發／批改作業。 | [mathruffian-dot/clasp-gas-skill](https://github.com/mathruffian-dot/clasp-gas-skill)<br>[mathruffian-dot/classroom-agent-kit-antigravity2](https://github.com/mathruffian-dot/classroom-agent-kit-antigravity2) |
| ⭐ 選裝 | **RDQ 需求探索四象限法** | 在動工大型專案前用結構化訪談產出一頁規格卡，防止 AI 猜錯需求做白工。 | [mathruffian-dot/rdq-skill](https://github.com/mathruffian-dot/rdq-skill) |

---

## 五、每週一自動抓「三師爸 × 令狐」AI Agent 影片轉 MD 作業流程

定期任務已建立：**每週一上午 7:00（Asia/Taipei）**自動檢查「三師爸 Sense Bar」與「令狐 AI 複利實驗室」過去 7 天新上傳的 AI Agent 知識影片，轉成 Markdown 存入 Obsidian 的 Clippings，不必再手動搜尋與匯入。

```mermaid
flowchart TD
    A["1. 每週一 07:00 掃描兩頻道<br/>過去 7 天新片"] --> B["2. AI Agent 主題篩選<br/>無關影片略過並列理由"]
    B --> C["3. 取字幕或 faster-whisper 辨識<br/>轉繁體 MD"]
    C --> D["4. 存入 2ndbrain/Clippings<br/>同名覆蓋、更新索引"]
    D --> E["5. 回報新增與略過清單<br/>沒新影片也回報"]
```

1. **掃描範圍**：三師爸 Sense Bar 與令狐 AI 複利實驗室過去 7 天上傳的影片（含直播）；已處理過的影片自動略過、不重做。
2. **主題篩選**：只收 AI Agent 知識相關——Agent、Codex、Claude Code、Antigravity、OpenCode、Skills、MCP、Obsidian 知識庫、Markdown 工單、自動化工作流、AI 教學應用工具；純生圖模型對決等無關影片略過，並在回報中列出理由。
3. **轉檔方式**：用 `yt-dlp` 取得新片，有字幕優先取字幕，沒有字幕就下載音檔用 `faster-whisper` 語音辨識；逐字稿轉繁體中文，產出含 frontmatter、重點摘要與時間戳逐字稿（可點選跳回影片對應秒數）的 Obsidian Clippings MD，檔名為 `YYYY-MM-DD 頻道簡稱 影片標題 (影片ID).md`（例：`2026-12-22 令狐 GitHub 到底有多強？這才是 AI 時代的正確打開方式！ (abvwGWXtSu4).md`），檔名要看得出標題內容；標題中的檔名不允許字元換成全形。
4. **存放位置**：存入 Google Drive `2ndbrain/Clippings`，同名檔案覆蓋更新、不重複建檔，並同步更新索引頁。在 Obsidian 開啟 `2ndbrain` 筆記庫的 `Clippings` 資料夾即可閱讀。
5. **回報**：每週執行完在聊天室回報新增與略過的影片；沒有符合的新影片也會回報一聲，不會默默跳過。

---

## Obsidian：Google Drive 與 iPhone 交接

以下以 Google Drive 為電腦主筆記庫，iPhone 使用獨立本機筆記庫：

1. 在 Google Drive 的「我的雲端硬碟」建立 `2ndbrain`，用 Obsidian 的「開啟資料夾作為筆記庫」開啟。新增測試筆記，確認雲端出現檔案；設定離線可用並等待同步完成。磁碟代號依電腦而異。
2. 如有既有 iCloud 筆記庫，先確認來源已下載並保留原檔，複製筆記與附件後逐檔核對，再確認雲端上傳及手機閱讀；避免直接覆蓋新庫的 `.obsidian` 設定。
3. iPhone 的 Obsidian 可建立不使用 iCloud 的本機筆記庫，選用 [GSync 社群外掛](https://community.obsidian.md/plugins/gsync)。依外掛說明建立 Google Cloud OAuth 用戶端、登入並指定完全一致的 Google Drive 資料夾名稱。
4. GSync 要求完整 Google Drive 存取權，請審閱權限；同步是雙向的，可關閉刪除同步。電腦端若由 Google Drive 桌面版同步，勿在同一電腦對該筆記庫再啟用 GSync。OAuth 測試狀態可能約七天後需要重新授權；不要公開密鑰或權杖。
5. 驗證測試筆記、既有筆記及附件後，將各專案駕駛艙與開工／收工設定改指新庫。iCloud 舊庫不會自動跟新庫更新；同步不等於獨立版本備份。

實作中已測通電腦上傳及 iPhone 開啟筆記；完整檔案與附件仍需逐項驗證。Google Drive 不是 Obsidian 在 iOS 上官方支援的同步方式，請參考 [Obsidian 官方同步說明](https://obsidian.md/help/sync-notes)。

### 筆記與附件位置

在「設定 → 檔案與連結」中，新建筆記可先設為儲存庫根目錄，之後再分類。若想集中附件，先建立 `附件` 資料夾，再將「新附件的預設位置」設為指定資料夾，路徑填 `附件`；這不會自動搬移既有附件。內部連結格式可保留最短形式；「始終更新內部連結」可依是否希望重新命名或移動時自動更新來選擇。

- **Web Clipper 範本與標籤一致**：官方預設資料夾為 `Clippings`、預設標籤為 `clippings`；資料夾直接用預設的 `Clippings`、標籤用預設的 `clippings`，不必改擴充設定，剪藏進來就落在正確位置。

### LLM Wiki 與極簡資料夾架構

- **根目錄極簡結構**：只保留 `Clippings/`（Raw 只讀來源）、`知識庫/`（Wiki 編譯區）、`創作庫/`（Output 原創產出）、`附件/`、`專案/`（已結案移入 `專案/_已歸檔/`），以及全域入口檔（`AGENTS.md`、`筆記整理工作台.md`、技能總覽 MOC）。
- **LLM Wiki 三大操作（`AGENTS.md` + `LLM_Wiki_索引.md`）**：
  - **Ingest（編纂）**：自 `Clippings/` 擷取重點與時間戳增量更新 `知識庫/`，補齊 YAML Frontmatter 與 `[[雙向連結]]`，並更新全庫索引與維護日誌。
  - **Query（問答）**：先讀總索引再查主題頁，標註來源連結並區分「來源所述」、「跨來源推論」與「尚待查證」。
  - **Lint（健檢）**：定期掃描斷鏈、孤立頁、未編纂來源與同名檔歧義；同名檔（如 `專案工作流程.md`）一律用完整庫內路徑連結。
- **筆記整理工作台（Obsidian Base）**：透過 `筆記整理工作台.md` 的動態表格切換「收件箱、卡片盒、創作庫、專案駕駛艙、每日紀錄、根目錄筆記」，不再依賴深層資料夾樹。
- **搬移與防斷鏈**：搬移專案資料夾至 `專案/` 或 `專案/_已歸檔/` 時，須同步更新庫內 `[[...]]` 連結與外部工作區 `AGENTS.md` / `handoff.md` 的駕駛艙路徑，並驗證舊路徑殘留為零。

### 每週一自動抓影片轉 MD

定期任務已建立：每週一上午 7:00（Asia/Taipei）自動檢查 [三師爸 Sense Bar](https://www.youtube.com/@sensebar/videos) 與令狐 AI 複利實驗室過去 7 天的 AI Agent 知識影片，有字幕取字幕、無字幕用 `faster-whisper` 辨識，轉繁體 MD 存入 Google Drive `2ndbrain/Clippings` 並更新索引，執行完回報新增與略過清單（流程見第五節）。

---

## 💡 新機安裝小提醒

1. **怎麼裝最省事？** 在 AntiGravity 開新對話把 Repo 網址貼給它，請它 **「先讀裡面的 `README.md` / `AGENTS.md` / `SKILL.md`，檢查環境後再帶我一步步安裝」** 即可。
2. **基礎環境工具先備齊**：新電腦建議先裝好 **Git**、**GitHub CLI (`gh`)**、**Node.js** 與 **`uv`（搭配 Python 3.12）**。
3. **Antigravity 起手設定**：桌面版模式建議選 **`Software Engineering`**、權限依習慣設 `Auto`、開啟內建瀏覽器（`Built-in Browser`）方便跑 OAuth 授權；同時切記**不要把任何 API Key、Token、Cookie 或學生個資放進公開 GitHub Repo**。




## Muse 專案開發流程（v0.2，2026-12-24，Rocky 改寫併入）

在 Muse 環境開發專案的新手指南已併入本指南第六章：連接帳號授權、AGENTS.md＋HANDOFF.md、建置驗證、部署發布、開工／收工約定、手機找回專案、桌機專案 Muse 接手實例、版本與改寫者註明。
