const STORAGE_KEY = "antigravity_new_pc_checklist_v1";

const LAYERS = [
  {
    id: "1",
    title: "一、新機起手必裝（第 1 層：環境、基礎連線與開工／收工）",
    desc: "先把環境快篩、跨電腦工作流與常用文書套件準備好。"
  },
  {
    id: "2",
    title: "二、語音輸入與語音回覆（第 2 層：提升對話效率）",
    desc: "用說話取代大量打字，並可讓 Agent 用台灣中文唸出結論。"
  },
  {
    id: "3",
    title: "三、外部知識庫與免費網站／資料庫（第 3 層：雲端連接器）",
    desc: "打通 NotebookLM 知識庫與免費的 Cloudflare 網頁託管＋D1 資料庫。"
  },
  {
    id: "4",
    title: "四、教學與專案實作加值包（第 4 層：依需求選裝）",
    desc: "涵蓋 YouTube 建庫、語音容錯規範、Gems 轉 Skill、GAS 與 Classroom 等實戰套件。"
  }
];

const PACKS = [
  {
    id: "antigravity-lazy-pack",
    layer: "1",
    priority: "must",
    priorityLabel: "必裝",
    name: "AntiGravity 專屬懶人包（精簡 6 合 1）",
    repo: "mathruffian-dot/antigravity-lazy-pack",
    url: "https://github.com/mathruffian-dot/antigravity-lazy-pack",
    desc: "整合 NotebookLM、GitHub、Firebase、生圖、工作流與 Obsidian 筆記（直接讀寫 Vault，不裝 MCPVault），適合快速打通日常必備服務。",
    prompt: "這是 AntiGravity 懶人包 https://github.com/mathruffian-dot/antigravity-lazy-pack，請讀取 repo 內容與 SKILL.md，列出所有可用懶人包並詢問我要安裝哪些。"
  },
  {
    id: "cross-device-agent-skills-antigravity2",
    layer: "1",
    priority: "must",
    priorityLabel: "必裝",
    name: "跨裝置管理三技能（AntiGravity 2 版）",
    repo: "mathruffian-dot/cross-device-agent-skills-antigravity2",
    url: "https://github.com/mathruffian-dot/cross-device-agent-skills-antigravity2",
    desc: "提供 project-init、startup、shutdown 三個專案層級技能，讓不同電腦與雲端 VM 間透過 AGENTS.md / handoff.md 無縫接續開發。",
    prompt: "請讀取 https://github.com/mathruffian-dot/cross-device-agent-skills-antigravity2，幫我把 project-init、startup、shutdown 三個跨裝置管理技能安裝到本專案的 .agents/skills/。"
  },
  {
    id: "codex-lazy-packs-antigravity2",
    layer: "1",
    priority: "rec",
    priorityLabel: "推薦",
    name: "AntiGravity 2 完整版懶人包（15 技能）",
    repo: "mathruffian-dot/codex-lazy-packs-antigravity2",
    url: "https://github.com/mathruffian-dot/codex-lazy-packs-antigravity2",
    desc: "涵蓋 00-env-setup（環境快篩）、GitHub、Obsidian、第二大腦、Supabase、Firebase、本機 Ollama、Gemini API 與 Chezmoi 跨機同步等 15 個獨立技能。",
    prompt: "請讀取 https://github.com/mathruffian-dot/codex-lazy-packs-antigravity2 的 README.md，先執行環境盤點，再依我目前任務建議需要安裝哪些技能。"
  },
  {
    id: "ai-agent-ep03",
    layer: "1",
    priority: "rec",
    priorityLabel: "推薦",
    name: "教師核心 Python 工具包（EP03）",
    repo: "mathruffian-dot/ai-agent-ep03",
    url: "https://github.com/mathruffian-dot/ai-agent-ep03",
    desc: "內含 Windows 一鍵腳本與安裝指南，以 Python 3.12 建立 .venv 並安裝 10 項處理 Word / PDF / Excel / 考卷的核心套件（避開易卡住的編譯地雷）。",
    prompt: "請讀取 https://github.com/mathruffian-dot/ai-agent-ep03 裡的 AGENT_SETUP_教學檔案處理工具包.md，只安裝裡面的核心工具，選用工具先不要裝。"
  },
  {
    id: "antigravity-tw-with-quota",
    layer: "1",
    priority: "rec",
    priorityLabel: "推薦",
    name: "Antigravity 台灣繁體中文化 ＋ 額度／上下文儀表（一鍵整合）",
    repo: "web500tw-boop/antigravity-tw-with-Quota",
    url: "https://github.com/web500tw-boop/antigravity-tw-with-Quota",
    desc: "Windows 專用一鍵整合包：同時完成 Antigravity 全介面台灣繁體中文化與額度／上下文 Token 用量儀表板，已處理 DOM 隔離與停用衝突簡中模組，並將儀表面板切為繁體中文；支援隔離乾跑預檢與一鍵還原官方原版（需 Node.js >= 22.12.0）。",
    prompt: "請幫我處理 https://github.com/web500tw-boop/antigravity-tw-with-Quota，依照裡面的 AI_INSTALL_GUIDE.md，幫我把 Antigravity 介面改成台灣繁體中文，同時保留右上角儀表功能並將儀表面板也設為繁體中文。請自動檢查並補齊 Node.js (>= 22.12.0) 環境，無法使用 Git 時改用 GitHub ZIP。先做隔離乾跑預檢與備份原檔，完成後告訴我結果與下一步。"
  },
  {
    id: "hex-zh-hant",
    layer: "2",
    priority: "must",
    priorityLabel: "必裝",
    name: "Hex 免費本地語音輸入（台灣繁中版）",
    repo: "mathruffian-dot/hex-zh-hant",
    url: "https://github.com/mathruffian-dot/hex-zh-hant",
    desc: "免費、美國團隊開發的本機語音聽寫工具，三師爸整合 OpenCC s2twp 轉成台灣繁體用語並避開 Windows 注音 Ctrl+Space 熱鍵衝突。",
    prompt: "請讀取 https://github.com/mathruffian-dot/hex-zh-hant 的 README.md 與 AGENTS.md，幫我在 Windows 安裝 Hex 與繁體中文轉換器，並執行三項驗證指令確認成功。"
  },
  {
    id: "agent-speak-skill",
    layer: "2",
    priority: "opt",
    priorityLabel: "選裝",
    name: "Agent 免費語音回覆技能（Edge-TTS）",
    repo: "mathruffian-dot/agent-speak-skill",
    url: "https://github.com/mathruffian-dot/agent-speak-skill",
    desc: "讓 AntiGravity 用台灣中文語音（預設 zh-TW-YunJheNeural）串流回覆結論與下一步，免 API Key、首聲約 1–2 秒、不跳播放器視窗。",
    prompt: "請讀取 https://github.com/mathruffian-dot/agent-speak-skill 的 README.md，幫我檢查環境並安裝 Edge-TTS 語音回覆技能。"
  },
  {
    id: "notebooklm-mcp-lazy-pack",
    layer: "3",
    priority: "rec",
    priorityLabel: "推薦",
    name: "NotebookLM MCP 懶人包（AntiGravity 版）",
    repo: "mathruffian-dot/notebooklm-mcp-lazy-pack",
    url: "https://github.com/mathruffian-dot/notebooklm-mcp-lazy-pack",
    desc: "讓 AntiGravity 直接操作 NotebookLM 建筆記本、加來源與提問，內附 Windows 繁中 cp950 避坑解法與桌面版／CLI 雙設定檔路徑（建議搭配 Python 3.12）。",
    prompt: "請照這份懶人包幫我安裝 NotebookLM MCP：https://github.com/mathruffian-dot/notebooklm-mcp-lazy-pack，注意使用 Python 3.12 並在需要 Google 登入時引導我操作。"
  },
  {
    id: "agent-connect-lazy-pack",
    layer: "3",
    priority: "rec",
    priorityLabel: "推薦",
    name: "Cloudflare Workers + D1 一句話連接包",
    repo: "mathruffian-dot/agent-connect-lazy-pack",
    url: "https://github.com/mathruffian-dot/agent-connect-lazy-pack",
    desc: "透過官方 OAuth 授權一次，即可免費擁有公開網頁託管（Workers）＋ SQL 資料庫（D1），適合快速上架課堂互動網頁與文字雲。",
    prompt: "請讀取 https://github.com/mathruffian-dot/agent-connect-lazy-pack 的 AGENTS.md，帶我完成 Cloudflare Workers 與 D1 資料庫連接與部署測試。"
  },
  {
    id: "sensebar-agent-knowledge-vault-builder",
    layer: "4",
    priority: "rec",
    priorityLabel: "推薦",
    name: "三師爸 × 令狐 AI Agent 影片每週自動轉 MD",
    repo: "mathruffian-dot/sensebar-agent-knowledge-vault-builder",
    url: "https://github.com/mathruffian-dot/sensebar-agent-knowledge-vault-builder",
    desc: "已建立定期任務：每週一上午 7:00 自動抓三師爸 Sense Bar 與令狐 AI 複利實驗室過去 7 天的 AI Agent 知識影片，有字幕取字幕、無字幕用 faster-whisper 辨識，轉繁體 MD 存入 Obsidian 的 Clippings（Google Drive 2ndbrain/Clippings）並更新索引、回報結果。",
    prompt: "請建立每週一上午 7:00（Asia/Taipei）的定期任務：用 yt-dlp 檢查三師爸 Sense Bar 與令狐 AI 複利實驗室過去 7 天的 AI Agent 知識影片（Agent、Codex、Claude Code、Antigravity、OpenCode、Skills、MCP、Obsidian 知識庫、Markdown 工單、自動化工作流），有字幕優先取字幕、無字幕下載音檔用 faster-whisper 辨識，轉繁體中文產出 Obsidian Clippings MD（frontmatter、重點摘要、時間戳逐字稿），檔名用「YYYY-MM-DD 頻道簡稱 影片標題 (影片ID).md」（例：2026-12-22 令狐 GitHub 到底有多強？這才是 AI 時代的正確打開方式！ (abvwGWXtSu4).md），存入 Google Drive 2ndbrain/Clippings（同名覆蓋不重複），更新索引並回報新增與略過清單。"
  },
  {
    id: "chatgpt-app-ai-agent-workshop-kit-antigravity2",
    layer: "4",
    priority: "rec",
    priorityLabel: "推薦",
    name: "教師研習綜合包（含語音容錯規則）",
    repo: "mathruffian-dot/chatgpt-app-ai-agent-workshop-kit-antigravity2",
    url: "https://github.com/mathruffian-dot/chatgpt-app-ai-agent-workshop-kit-antigravity2",
    desc: "包含 voice-input-normalization（語音輸入同音錯字容錯規範）、slide-setup、video-workflow 與最小專案規則範本。",
    prompt: "請讀取 https://github.com/mathruffian-dot/chatgpt-app-ai-agent-workshop-kit-antigravity2 的 README.md，列出可用技能並協助我把 voice-input-normalization 套用到專案或全域規則。"
  },
  {
    id: "gem-to-skill-kit",
    layer: "4",
    priority: "opt",
    priorityLabel: "選裝",
    name: "Gemini Gem 升級 Skill 工具包",
    repo: "mathruffian-dot/gem-to-skill-kit",
    url: "https://github.com/mathruffian-dot/gem-to-skill-kit",
    desc: "把存在 Google Drive / Gemini 裡的舊有 Gem 自動盤點並轉換成可攜帶、可自動執行的 Agent Skill（SKILL.md）。",
    prompt: "請讀取 https://github.com/mathruffian-dot/gem-to-skill-kit，依照五階段流程帶我盤點 Google Drive 裡的 Gem 並挑選升級成 Skill。"
  },
  {
    id: "clasp-gas-skill",
    layer: "4",
    priority: "opt",
    priorityLabel: "選裝",
    name: "GAS 自動化連線技能（clasp）",
    repo: "mathruffian-dot/clasp-gas-skill",
    url: "https://github.com/mathruffian-dot/clasp-gas-skill",
    desc: "透過 clasp 讓 Agent 直接拉取、修改並推送 Google Apps Script 程式碼至雲端，告別手動複製貼上。",
    prompt: "請讀取 https://github.com/mathruffian-dot/clasp-gas-skill 的 README.md，帶我完成 clasp 登入設定並測試同步 Google Apps Script。"
  },
  {
    id: "classroom-agent-kit-antigravity2",
    layer: "4",
    priority: "opt",
    priorityLabel: "選裝",
    name: "Google Classroom 自動化代理套件",
    repo: "mathruffian-dot/classroom-agent-kit-antigravity2",
    url: "https://github.com/mathruffian-dot/classroom-agent-kit-antigravity2",
    desc: "帶你設定 Google Classroom API、clasp 與權限同意流程，實現自動建課、派作業、收作業與輔助批改。",
    prompt: "請讀取 https://github.com/mathruffian-dot/classroom-agent-kit-antigravity2 的 README.md 與 docs/AGENT_PLAYBOOK.md，依導引帶我完成 Google Classroom 設定。"
  },
  {
    id: "rdq-skill",
    layer: "4",
    priority: "opt",
    priorityLabel: "選裝",
    name: "RDQ 需求探索四象限法",
    repo: "mathruffian-dot/rdq-skill",
    url: "https://github.com/mathruffian-dot/rdq-skill",
    desc: "在開發中大型專案或課程前，用四象限結構化訪談產出一頁規格卡，經確認後再動工，防止 AI 猜錯方向做白工。",
    prompt: "請讀取 https://github.com/mathruffian-dot/rdq-skill，幫我轉換並安裝成 AntiGravity 適配版的 rdq 技能至 .agents/skills/rdq/。"
  }
];

const state = {
  done: loadDoneState(),
  layer: "all",
  priority: "all",
  search: "",
  onlyPending: false
};

function loadDoneState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveDoneState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.done));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

async function copyText(text, triggerButton) {
  try {
    await navigator.clipboard.writeText(text);
    if (triggerButton) {
      const original = triggerButton.textContent;
      triggerButton.textContent = "已複製！";
      triggerButton.classList.add("copied");
      setTimeout(() => {
        triggerButton.textContent = original;
        triggerButton.classList.remove("copied");
      }, 1500);
    }
    showToast("已複製到剪貼簿");
  } catch {
    showToast("複製失敗，請手動選取文字複製");
  }
}

function updateProgress() {
  const total = PACKS.length;
  const completed = PACKS.filter((p) => Boolean(state.done[p.id])).length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("progress-text").textContent = `已完成 ${completed} / ${total} 項（${pct}%）`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-bar-role").setAttribute("aria-valuenow", String(pct));
}

function matchesFilter(pack) {
  if (state.layer !== "all" && pack.layer !== state.layer) return false;
  if (state.priority !== "all" && pack.priority !== state.priority) return false;
  if (state.onlyPending && state.done[pack.id]) return false;

  const q = state.search.trim().toLowerCase();
  if (!q) return true;
  return (
    pack.name.toLowerCase().includes(q) ||
    pack.desc.toLowerCase().includes(q) ||
    pack.repo.toLowerCase().includes(q)
  );
}

function renderCatalog() {
  const root = document.getElementById("catalog-root");
  root.innerHTML = "";

  let totalRendered = 0;

  for (const layer of LAYERS) {
    if (state.layer !== "all" && state.layer !== layer.id) continue;
    const items = PACKS.filter((p) => p.layer === layer.id && matchesFilter(p));
    if (items.length === 0) continue;

    totalRendered += items.length;

    const section = document.createElement("section");
    section.className = "section-block";

    const header = document.createElement("div");
    header.className = "section-header";
    header.innerHTML = `
      <h2 class="section-title">${layer.title}</h2>
      <p class="section-desc">${layer.desc}</p>
    `;
    section.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "cards-grid";

    for (const pack of items) {
      const isDone = Boolean(state.done[pack.id]);
      const card = document.createElement("article");
      card.className = `pack-card${isDone ? " is-done" : ""}`;

      const badgeClass =
        pack.priority === "must"
          ? "priority-must"
          : pack.priority === "rec"
          ? "priority-rec"
          : "priority-opt";

      card.innerHTML = `
        <div class="pack-top">
          <label class="pack-check-wrap">
            <input type="checkbox" class="pack-checkbox" data-id="${pack.id}" ${isDone ? "checked" : ""} />
            <span class="pack-title">${pack.name}</span>
          </label>
          <span class="priority-tag ${badgeClass}">${pack.priorityLabel}</span>
        </div>
        <p class="pack-desc">${pack.desc}</p>
        <div class="pack-repo">${pack.repo}</div>
        <div class="pack-actions">
          <button type="button" class="btn btn-copy" data-copy-id="${pack.id}">複製 Agent 安裝指令</button>
          <a class="btn btn-link" href="${pack.url}" target="_blank" rel="noopener noreferrer">開啟 GitHub</a>
        </div>
      `;
      grid.appendChild(card);
    }

    section.appendChild(grid);
    root.appendChild(section);
  }

  if (totalRendered === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "沒有符合目前搜尋或篩選條件的懶人包。";
    root.appendChild(empty);
  }

  updateProgress();
}

function buildMarkdownExport() {
  const lines = [
    "# AntiGravity 2 新機安裝進度紀錄",
    "",
    `- 匯出時間：${new Date().toLocaleString("zh-TW")}`,
    ""
  ];
  for (const layer of LAYERS) {
    lines.push(`## ${layer.title}`);
    for (const p of PACKS.filter((item) => item.layer === layer.id)) {
      const mark = state.done[p.id] ? "x" : " ";
      lines.push(`- [${mark}] **${p.name}**（${p.priorityLabel}）— [${p.repo}](${p.url})`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function initEvents() {
  document.getElementById("catalog-root").addEventListener("change", (event) => {
    const checkbox = event.target.closest(".pack-checkbox");
    if (!checkbox) return;
    const id = checkbox.dataset.id;
    state.done[id] = checkbox.checked;
    saveDoneState();
    renderCatalog();
  });

  document.getElementById("catalog-root").addEventListener("click", (event) => {
    const copyBtn = event.target.closest("[data-copy-id]");
    if (!copyBtn) return;
    const pack = PACKS.find((p) => p.id === copyBtn.dataset.copyId);
    if (pack) copyText(pack.prompt, copyBtn);
  });

  document.getElementById("search-input").addEventListener("input", (event) => {
    state.search = event.target.value;
    renderCatalog();
  });

  document.getElementById("layer-filters").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-layer]");
    if (!chip) return;
    state.layer = chip.dataset.layer;
    document.querySelectorAll("#layer-filters .chip").forEach((el) => el.classList.remove("active"));
    chip.classList.add("active");
    renderCatalog();
  });

  document.getElementById("priority-filters").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-priority]");
    if (!chip) return;
    state.priority = chip.dataset.priority;
    document.querySelectorAll("#priority-filters .chip").forEach((el) => el.classList.remove("active"));
    chip.classList.add("active");
    renderCatalog();
  });

  document.getElementById("only-pending-toggle").addEventListener("change", (event) => {
    state.onlyPending = event.target.checked;
    renderCatalog();
  });

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    state.done = {};
    saveDoneState();
    renderCatalog();
    showToast("已重設所有勾選進度");
  });

  document.getElementById("export-md-btn").addEventListener("click", (event) => {
    copyText(buildMarkdownExport(), event.currentTarget);
  });

  document.getElementById("copy-vault-prompt-btn").addEventListener("click", (event) => {
    const vaultPack = PACKS.find((p) => p.id === "sensebar-agent-knowledge-vault-builder");
    if (vaultPack) copyText(vaultPack.prompt, event.currentTarget);
  });
}

initEvents();
renderCatalog();
