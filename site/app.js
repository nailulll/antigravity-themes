const REPO_URL = "https://github.com/nailulll/antigravity-themes";

const state = {
  themes: [],
  filtered: [],
  activeIndex: 0,
  mode: "dark",
  view: "home",
};

const CHAT_SAMPLES = [
  {
    diffFiles: "2 files changed",
    diffAdd: "+42",
    diffDel: "-8",
    diffTime: "8m ago",
    prompt: "Add a sliding-window rate limiter to the public API middleware",
    worked: "Worked for 11s",
    trace: "Ran unit tests (6/6 passed)",
    prose: `Added an in-memory sliding-window limiter with configurable burst limits and <code class="inline-code">Retry-After</code> response headers.`,
    bullets: [
      `<strong>Header spec:</strong> returns standard quota metadata per <a class="themed-link" href="#rate-limit" onclick="return false;">HTTP 429 guidelines</a> and resets cleanly on window expiry.`,
      `<strong>Status states:</strong> <span class="sem-ok">allowed</span> · <span class="sem-warn">throttled</span> · <span class="sem-err">blocked</span>`,
    ],
    filename: "src/middleware/rateLimit.ts",
    foot: "6 tests passing",
    code: [
      `<span class="tok-comment">// Sliding-window request limiter</span>`,
      `<span class="tok-kw">const</span> <span class="tok-const">WINDOW_MS</span> <span class="tok-op">=</span> <span class="tok-num">60_000</span><span class="tok-punct">;</span>`,
      `<span class="tok-kw">export function</span> <span class="tok-fn">allowRequest</span><span class="tok-punct">(</span><span class="tok-var">hits</span><span class="tok-punct">:</span> <span class="tok-class">number</span><span class="tok-punct">[],</span> <span class="tok-var">limit</span> <span class="tok-op">=</span> <span class="tok-num">30</span><span class="tok-punct">)</span> <span class="tok-punct">{</span>`,
      `  <span class="tok-kw">const</span> <span class="tok-var">cutoff</span> <span class="tok-op">=</span> <span class="tok-builtin">Date</span><span class="tok-punct">.</span><span class="tok-fn">now</span><span class="tok-punct">()</span> <span class="tok-op">-</span> <span class="tok-const">WINDOW_MS</span><span class="tok-punct">;</span>`,
      `  <span class="tok-kw">const</span> <span class="tok-var">recent</span> <span class="tok-op">=</span> <span class="tok-var">hits</span><span class="tok-punct">.</span><span class="tok-fn">filter</span><span class="tok-punct">((</span><span class="tok-var">t</span><span class="tok-punct">)</span> <span class="tok-op">=&gt;</span> <span class="tok-var">t</span> <span class="tok-op">&gt;</span> <span class="tok-var">cutoff</span><span class="tok-punct">);</span>`,
      `  <span class="tok-kw">const</span> <span class="tok-var">ok</span> <span class="tok-op">=</span> <span class="tok-var">recent</span><span class="tok-punct">.</span><span class="tok-prop">length</span> <span class="tok-op">&lt;</span> <span class="tok-var">limit</span><span class="tok-punct">;</span>`,
      `  <span class="tok-kw">return</span> <span class="tok-punct">{</span> <span class="tok-prop">ok</span><span class="tok-punct">,</span> <span class="tok-prop">remaining</span><span class="tok-punct">:</span> <span class="tok-builtin">Math</span><span class="tok-punct">.</span><span class="tok-fn">max</span><span class="tok-punct">(</span><span class="tok-num">0</span><span class="tok-punct">,</span> <span class="tok-var">limit</span> <span class="tok-op">-</span> <span class="tok-var">recent</span><span class="tok-punct">.</span><span class="tok-prop">length</span><span class="tok-punct">)</span> <span class="tok-punct">};</span>`,
      `<span class="tok-punct">}</span>`,
    ].join("\n"),
  },
  {
    diffFiles: "1 file changed",
    diffAdd: "+36",
    diffDel: "-4",
    diffTime: "14m ago",
    prompt: "Write a small exponential backoff helper for flaky fetch calls",
    worked: "Worked for 9s",
    trace: "Verified TypeScript build",
    prose: `Created a typed retry wrapper that retries transient <code class="inline-code">5xx</code> errors with exponential backoff and skips client errors.`,
    bullets: [
      `<strong>Network behavior:</strong> honors <a class="themed-link" href="#retry-policy" onclick="return false;">idempotent retry policy</a> and caps maximum delay.`,
      `<strong>Outcome states:</strong> <span class="sem-ok">resolved</span> · <span class="sem-warn">retrying</span> · <span class="sem-err">exhausted</span>`,
    ],
    filename: "src/utils/retry.ts",
    foot: "tsc --noEmit exited 0",
    code: [
      `<span class="tok-comment">// Exponential backoff with jitter</span>`,
      `<span class="tok-kw">const</span> <span class="tok-const">RETRY_STATUS</span> <span class="tok-op">=</span> <span class="tok-regex">/^5\d{2}$/</span><span class="tok-punct">;</span>`,
      `<span class="tok-kw">export async function</span> <span class="tok-fn">withRetry</span><span class="tok-punct">&lt;</span><span class="tok-class">T</span><span class="tok-punct">&gt;(</span><span class="tok-var">fn</span><span class="tok-punct">:</span> <span class="tok-punct">()</span> <span class="tok-op">=&gt;</span> <span class="tok-class">Promise</span><span class="tok-punct">&lt;</span><span class="tok-class">T</span><span class="tok-punct">&gt;,</span> <span class="tok-var">tries</span> <span class="tok-op">=</span> <span class="tok-num">3</span><span class="tok-punct">)</span> <span class="tok-punct">{</span>`,
      `  <span class="tok-kw">for</span> <span class="tok-punct">(</span><span class="tok-kw">let</span> <span class="tok-var">i</span> <span class="tok-op">=</span> <span class="tok-num">0</span><span class="tok-punct">;</span> <span class="tok-var">i</span> <span class="tok-op">&lt;</span> <span class="tok-var">tries</span><span class="tok-punct">;</span> <span class="tok-var">i</span><span class="tok-op">++</span><span class="tok-punct">)</span> <span class="tok-punct">{</span>`,
      `    <span class="tok-kw">try</span> <span class="tok-punct">{</span> <span class="tok-kw">return await</span> <span class="tok-fn">fn</span><span class="tok-punct">();</span> <span class="tok-punct">}</span> <span class="tok-kw">catch</span> <span class="tok-punct">(</span><span class="tok-var">err</span><span class="tok-punct">)</span> <span class="tok-punct">{</span>`,
      `      <span class="tok-kw">if</span> <span class="tok-punct">(</span><span class="tok-var">i</span> <span class="tok-op">===</span> <span class="tok-var">tries</span> <span class="tok-op">-</span> <span class="tok-num">1</span><span class="tok-punct">)</span> <span class="tok-kw">throw</span> <span class="tok-var">err</span><span class="tok-punct">;</span>`,
      `      <span class="tok-kw">await</span> <span class="tok-fn">sleep</span><span class="tok-punct">(</span><span class="tok-num">200</span> <span class="tok-op">*</span> <span class="tok-num">2</span> <span class="tok-op">**</span> <span class="tok-var">i</span><span class="tok-punct">);</span>`,
      `    <span class="tok-punct">}</span>`,
      `  <span class="tok-punct">}</span>`,
      `<span class="tok-punct">}</span>`,
    ].join("\n"),
  },
  {
    diffFiles: "2 files changed",
    diffAdd: "+28",
    diffDel: "-3",
    diffTime: "22m ago",
    prompt: "Create a lightweight debounce hook for the live search input",
    worked: "Worked for 7s",
    trace: "Linted changed files",
    prose: `Added a tiny <code class="inline-code">useDebounce</code> hook that clears pending timers on input changes so stale requests never fire.`,
    bullets: [
      `<strong>Integration:</strong> drop it into <a class="themed-link" href="#search-bar" onclick="return false;">SearchBar.tsx</a> with a 180ms default delay.`,
      `<strong>Timer states:</strong> <span class="sem-ok">synced</span> · <span class="sem-warn">pending</span> · <span class="sem-err">cancelled</span>`,
    ],
    filename: "src/hooks/useDebounce.ts",
    foot: "0 lint warnings",
    code: [
      `<span class="tok-comment">// Debounce rapidly changing values</span>`,
      `<span class="tok-kw">import</span> <span class="tok-punct">{</span> <span class="tok-var">useEffect</span><span class="tok-punct">,</span> <span class="tok-var">useState</span> <span class="tok-punct">}</span> <span class="tok-kw">from</span> <span class="tok-str">"react"</span><span class="tok-punct">;</span>`,
      `<span class="tok-kw">export function</span> <span class="tok-fn">useDebounce</span><span class="tok-punct">&lt;</span><span class="tok-class">T</span><span class="tok-punct">&gt;(</span><span class="tok-var">value</span><span class="tok-punct">:</span> <span class="tok-class">T</span><span class="tok-punct">,</span> <span class="tok-var">ms</span> <span class="tok-op">=</span> <span class="tok-num">180</span><span class="tok-punct">):</span> <span class="tok-class">T</span> <span class="tok-punct">{</span>`,
      `  <span class="tok-kw">const</span> <span class="tok-punct">[</span><span class="tok-var">debounced</span><span class="tok-punct">,</span> <span class="tok-var">setDebounced</span><span class="tok-punct">]</span> <span class="tok-op">=</span> <span class="tok-fn">useState</span><span class="tok-punct">(</span><span class="tok-var">value</span><span class="tok-punct">);</span>`,
      `  <span class="tok-fn">useEffect</span><span class="tok-punct">(()</span> <span class="tok-op">=&gt;</span> <span class="tok-punct">{</span>`,
      `    <span class="tok-kw">const</span> <span class="tok-var">id</span> <span class="tok-op">=</span> <span class="tok-builtin">setTimeout</span><span class="tok-punct">(()</span> <span class="tok-op">=&gt;</span> <span class="tok-fn">setDebounced</span><span class="tok-punct">(</span><span class="tok-var">value</span><span class="tok-punct">),</span> <span class="tok-var">ms</span><span class="tok-punct">);</span>`,
      `    <span class="tok-kw">return</span> <span class="tok-punct">()</span> <span class="tok-op">=&gt;</span> <span class="tok-builtin">clearTimeout</span><span class="tok-punct">(</span><span class="tok-var">id</span><span class="tok-punct">);</span>`,
      `  <span class="tok-punct">},</span> <span class="tok-punct">[</span><span class="tok-var">value</span><span class="tok-punct">,</span> <span class="tok-var">ms</span><span class="tok-punct">]);</span>`,
      `  <span class="tok-kw">return</span> <span class="tok-var">debounced</span><span class="tok-punct">;</span>`,
      `<span class="tok-punct">}</span>`,
    ].join("\n"),
  },
];

const els = {
  shell: document.querySelector(".shell"),
  body: document.body,
  sidebar: document.getElementById("sidebar"),
  backdrop: document.getElementById("sidebarBackdrop"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  collapseSidebarBtn: document.getElementById("collapseSidebarBtn"),
  focusSearchBtn: document.getElementById("focusSearchBtn"),
  searchWrap: document.getElementById("searchWrap"),
  searchInput: document.getElementById("searchInput"),
  themeCount: document.getElementById("themeCount"),
  themeList: document.getElementById("themeList"),
  activeLogo: document.getElementById("activeLogo"),
  activeTitle: document.getElementById("activeTitle"),
  wpHome: document.getElementById("wpHome"),
  wpChat: document.getElementById("wpChat"),
  wpChatColumn: document.getElementById("wpChatColumn"),
  homeView: document.getElementById("homeView"),
  chatView: document.getElementById("chatView"),
  homeGreeting: document.getElementById("homeGreeting"),
  metaModeLabel: document.getElementById("metaModeLabel"),
  metaFolderLabel: document.getElementById("metaFolderLabel"),
  metaThemeChip: document.getElementById("metaThemeChip"),
  metaRepoChip: document.getElementById("metaRepoChip"),
  homeModelBtn: document.getElementById("homeModelBtn"),
  homeSendBtn: document.getElementById("homeSendBtn"),
  diffFiles: document.getElementById("diffFiles"),
  diffAdd: document.getElementById("diffAdd"),
  diffDel: document.getElementById("diffDel"),
  diffTime: document.getElementById("diffTime"),
  userPromptText: document.getElementById("userPromptText"),
  workedLine: document.getElementById("workedLine"),
  traceLineText: document.getElementById("traceLineText"),
  assistantProse: document.getElementById("assistantProse"),
  assistantBullets: document.getElementById("assistantBullets"),
  assistantFoot: document.getElementById("assistantFoot"),
  codeFilename: document.getElementById("codeFilename"),
  syntaxPreview: document.getElementById("syntaxPreview"),
  newConvBtn: document.getElementById("newConvBtn"),
  navHomeBtn: document.getElementById("navHomeBtn"),
  navChatBtn: document.getElementById("navChatBtn"),
  navPluginsBtn: document.getElementById("navPluginsBtn"),
  settingsPaletteBtn: document.getElementById("settingsPaletteBtn"),
  chatPaletteTrigger: document.getElementById("chatPaletteTrigger"),
  copyInstallBtn: document.getElementById("copyInstallBtn"),
  copyAllBtn: document.getElementById("copyAllBtn"),
  paletteBtn: document.getElementById("paletteBtn"),
  paletteDrawer: document.getElementById("paletteDrawer"),
  closePaletteBtn: document.getElementById("closePaletteBtn"),
  swatchGrid: document.getElementById("swatchGrid"),
  syntaxGrid: document.getElementById("syntaxGrid"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2000);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function setCssVar(name, value) {
  if (value) document.documentElement.style.setProperty(name, value);
}

function applyThemeTokens(modeData) {
  const s = modeData.seeds || {};
  const map = {
    "--bg": s.background,
    "--fg": s.foreground,
    "--primary": s.primary,
    "--primary-fg": s.primaryForeground,
    "--code-fg": s.codeForeground,
    "--sidebar": s.sidebar || s.background,
    "--sidebar-strong": s.sidebarStrong || s.card || s.background,
    "--card": s.card || s.background,
    "--card-strong": s.cardStrong || s.card || s.background,
    "--home-glow": s.homeGlow || "transparent",
    "--border": s.border || "rgba(128,128,128,0.16)",
    "--border-strong": s.borderStrong || s.border || "rgba(128,128,128,0.26)",
    "--card-border": s.cardBorder || s.border || "rgba(128,128,128,0.14)",
    "--card-border-strong": s.cardBorderStrong || s.borderStrong || "rgba(128,128,128,0.24)",
    "--link": s.link || s.primary,
    "--success": s.success || "#4ade80",
    "--warning": s.warning || "#fbbf24",
    "--error": s.error || "#f87171",
  };
  for (const [k, v] of Object.entries(map)) setCssVar(k, v);

  const syn = modeData.syntax || {};
  const synMap = {
    "--syn-comment": syn.comment,
    "--syn-punctuation": syn.punctuation,
    "--syn-property": syn.property,
    "--syn-deleted": syn.deleted,
    "--syn-inserted": syn.inserted,
    "--syn-tag": syn.tag,
    "--syn-constant": syn.constant,
    "--syn-number": syn.number,
    "--syn-string": syn.string,
    "--syn-attrName": syn.attrName,
    "--syn-builtin": syn.builtin,
    "--syn-operator": syn.operator,
    "--syn-variable": syn.variable,
    "--syn-attrValue": syn.attrValue,
    "--syn-keyword": syn.keyword,
    "--syn-function": syn.function,
    "--syn-className": syn.className,
    "--syn-regex": syn.regex,
  };
  for (const [k, v] of Object.entries(synMap)) if (v) setCssVar(k, v);
}

function applyWallpaper(el, spec, opacityVar) {
  if (!spec || !spec.src) {
    el.style.backgroundImage = "none";
    el.style.imageRendering = "auto";
    document.documentElement.style.setProperty(opacityVar, "0");
    return;
  }
  el.style.backgroundImage = `url("${spec.src}")`;
  el.style.imageRendering = spec.rendering === "pixelated" ? "pixelated" : "auto";
  document.documentElement.style.setProperty(opacityVar, String(spec.opacity ?? 1));
}

function renderChatSample(index) {
  const sample = CHAT_SAMPLES[index % CHAT_SAMPLES.length];
  els.diffFiles.textContent = sample.diffFiles;
  els.diffAdd.textContent = sample.diffAdd;
  els.diffDel.textContent = sample.diffDel;
  els.diffTime.textContent = sample.diffTime;
  els.userPromptText.textContent = sample.prompt;
  els.workedLine.innerHTML = `${escapeHtml(sample.worked)} <span class="trace-chev">›</span>`;
  els.traceLineText.textContent = sample.trace;
  els.assistantProse.innerHTML = sample.prose;
  els.assistantBullets.innerHTML = sample.bullets.map((b) => `<li>${b}</li>`).join("");
  els.codeFilename.textContent = sample.filename;
  els.syntaxPreview.innerHTML = sample.code;
  els.assistantFoot.textContent = sample.foot;
}

function renderSwatches(container, obj) {
  container.innerHTML = "";
  for (const [key, value] of Object.entries(obj || {})) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "swatch-item";
    item.title = `Copy ${value}`;
    item.innerHTML = `
      <span class="swatch-left">
        <span class="swatch-chip" style="background:${escapeHtml(value)}"></span>
        <span>${escapeHtml(key)}</span>
      </span>
      <span class="swatch-hex">${escapeHtml(value)}</span>
    `;
    item.addEventListener("click", () => copyText(value, `Copied ${key}: ${value}`));
    container.appendChild(item);
  }
}

function renderSidebar() {
  els.themeCount.textContent = String(state.filtered.length);
  els.themeList.innerHTML = "";
  state.filtered.forEach((theme) => {
    const idx = state.themes.indexOf(theme);
    const isActive = idx === state.activeIndex;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-item" + (isActive ? " active" : "");

    const cleanName = theme.displayName.split(" (")[0];
    const modeLabel = Object.keys(theme.modes).length === 2 ? "Dark · Light" : Object.keys(theme.modes)[0];
    const logoHtml = theme.logo
      ? `<img class="theme-item-logo" src="${escapeHtml(theme.logo)}" alt="" />`
      : "";

    btn.innerHTML = `
      <span class="theme-item-left">
        <span class="theme-item-name">${escapeHtml(cleanName)}</span>
        <span class="theme-item-meta">${logoHtml}<span>${escapeHtml(theme.folder)}</span></span>
      </span>
      <span class="theme-item-right">${isActive ? "now" : escapeHtml(modeLabel === "Dark · Light" ? "2" : "1")}</span>
    `;
    btn.addEventListener("click", () => {
      state.activeIndex = idx;
      closeMobileSidebar();
      render();
    });
    els.themeList.appendChild(btn);
  });
}

function updateHash() {
  const theme = state.themes[state.activeIndex];
  if (!theme) return;
  const target = `#${theme.folder}/${state.mode}/${state.view}`;
  if (location.hash !== target) history.replaceState(null, "", target);
}

function render() {
  const theme = state.themes[state.activeIndex];
  if (!theme) return;

  if (!theme.modes[state.mode]) {
    state.mode = Object.keys(theme.modes)[0];
  }
  const modeData = theme.modes[state.mode];
  const cleanName = theme.displayName.split(" (")[0];

  els.body.dataset.view = state.view;
  els.body.dataset.mode = state.mode;

  document.querySelectorAll("[data-view-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.viewBtn === state.view);
  });
  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    const m = btn.dataset.modeBtn;
    btn.disabled = !theme.modes[m];
    btn.classList.toggle("active", m === state.mode);
  });

  els.homeView.hidden = state.view !== "home";
  els.chatView.hidden = state.view !== "chat";

  els.activeTitle.textContent = cleanName;
  if (theme.logo) {
    els.activeLogo.src = theme.logo;
    els.activeLogo.hidden = false;
  } else {
    els.activeLogo.hidden = true;
  }

  els.homeGreeting.textContent = `Hey, what should we build today?`;
  els.metaModeLabel.textContent = state.mode === "dark" ? "Dark" : "Light";
  els.metaFolderLabel.textContent = theme.folder;

  applyThemeTokens(modeData);
  applyWallpaper(els.wpHome, modeData.wallpapers?.home, "--wp-home-opacity");
  applyWallpaper(els.wpChat, modeData.wallpapers?.chat, "--wp-chat-opacity");
  applyWallpaper(els.wpChatColumn, modeData.wallpapers?.chatColumn, "--wp-chat-col-opacity");

  renderChatSample(state.activeIndex);
  renderSwatches(els.swatchGrid, modeData.seeds);
  renderSwatches(els.syntaxGrid, modeData.syntax);
  renderSidebar();
  updateHash();
}

function togglePalette(force) {
  const open = typeof force === "boolean" ? force : els.paletteDrawer.hidden;
  els.paletteDrawer.hidden = !open;
  els.paletteBtn.setAttribute("aria-expanded", String(open));
}

async function copyText(text, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMsg);
  } catch {
    showToast("Could not access clipboard");
  }
}

function closeMobileSidebar() {
  els.sidebar.classList.remove("open");
  els.backdrop.classList.remove("open");
}

function bindEvents() {
  document.querySelectorAll("[data-view-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.viewBtn;
      render();
    });
  });

  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.modeBtn;
      render();
    });
  });

  els.newConvBtn.addEventListener("click", () => {
    state.view = "home";
    render();
  });
  els.navHomeBtn.addEventListener("click", () => {
    state.view = "home";
    closeMobileSidebar();
    render();
  });
  els.navChatBtn.addEventListener("click", () => {
    state.view = "chat";
    closeMobileSidebar();
    render();
  });
  els.navPluginsBtn.addEventListener("click", () => togglePalette());
  els.settingsPaletteBtn.addEventListener("click", () => togglePalette());
  els.chatPaletteTrigger.addEventListener("click", () => togglePalette(true));

  els.metaThemeChip.addEventListener("click", () => {
    state.mode = state.mode === "dark" ? "light" : "dark";
    render();
  });
  els.metaRepoChip.addEventListener("click", () => {
    state.view = "chat";
    render();
  });
  els.homeModelBtn.addEventListener("click", () => {
    state.view = "chat";
    render();
  });
  els.homeSendBtn.addEventListener("click", () => {
    state.view = "chat";
    render();
  });

  els.collapseSidebarBtn.addEventListener("click", () => {
    els.shell.classList.toggle("sidebar-collapsed");
  });

  els.focusSearchBtn.addEventListener("click", () => {
    els.searchWrap.hidden = !els.searchWrap.hidden;
    if (!els.searchWrap.hidden) els.searchInput.focus();
  });

  els.searchInput.addEventListener("input", () => {
    const q = els.searchInput.value.trim().toLowerCase();
    state.filtered = state.themes.filter(
      (t) =>
        t.displayName.toLowerCase().includes(q) ||
        t.folder.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
    renderSidebar();
  });

  els.copyInstallBtn.addEventListener("click", () => {
    const theme = state.themes[state.activeIndex];
    if (!theme) return;
    const prompt = `Install only the "${theme.folder}" theme from ${REPO_URL} into my global Antigravity plugins directory (~/.gemini/config/plugins/ or %USERPROFILE%\\.gemini\\config\\plugins\\).`;
    copyText(prompt, `Copied install prompt for ${theme.folder}`);
  });

  els.copyAllBtn.addEventListener("click", () => {
    const prompt = `Install the Antigravity themes from ${REPO_URL} into my global plugins directory (~/.gemini/config/plugins/ on macOS/Linux, or %USERPROFILE%\\.gemini\\config\\plugins\\ on Windows). Copy only the theme folders inside plugins/ (do not nest extra folders).`;
    copyText(prompt, "Copied install prompt for all themes");
  });

  els.paletteBtn.addEventListener("click", () => togglePalette());
  els.closePaletteBtn.addEventListener("click", () => togglePalette(false));

  els.mobileMenuBtn.addEventListener("click", () => {
    els.sidebar.classList.add("open");
    els.backdrop.classList.add("open");
  });
  els.backdrop.addEventListener("click", closeMobileSidebar);

  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      state.activeIndex = (state.activeIndex + 1) % state.themes.length;
      render();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      state.activeIndex = (state.activeIndex - 1 + state.themes.length) % state.themes.length;
      render();
    } else if (e.key.toLowerCase() === "m") {
      state.view = state.view === "home" ? "chat" : "home";
      render();
    } else if (e.key.toLowerCase() === "t") {
      state.mode = state.mode === "dark" ? "light" : "dark";
      render();
    }
  });
}

function applyInitialHash() {
  const parts = location.hash.replace(/^#/, "").split("/");
  if (parts[0]) {
    const idx = state.themes.findIndex((t) => t.folder === parts[0]);
    if (idx >= 0) state.activeIndex = idx;
  }
  if (parts[1] === "dark" || parts[1] === "light") state.mode = parts[1];
  if (parts[2] === "home" || parts[2] === "chat") state.view = parts[2];
}

async function init() {
  try {
    const res = await fetch("themes.json");
    const data = await res.json();
    state.themes = data.themes || [];
    state.filtered = [...state.themes];
    applyInitialHash();
    bindEvents();
    render();
  } catch (err) {
    els.activeTitle.textContent = "Failed to load themes.json";
  }
}

init();
