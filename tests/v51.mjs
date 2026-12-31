import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const artifacts = "/opt/cursor/artifacts";
mkdirSync(artifacts, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".js": "text/javascript",
  ".css": "text/css",
};

function startServer() {
  const server = createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    let path = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = join(root, path);
    if (!file.startsWith(root) || !existsSync(file)) {
      res.writeHead(404);
      res.end("missing");
      return;
    }
    res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, origin: `http://127.0.0.1:${port}` });
    });
  });
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function baseSave(overrides = {}) {
  return {
    started: true,
    sound: false,
    screen: "town",
    characterId: "contractor",
    studentDebt: true,
    kidJob: false,
    authorizedUser: false,
    quitJob: false,
    cash: 80000,
    credit: 710,
    week: 1,
    actions: 4,
    rehabSkill: 74,
    dealSkill: 34,
    reputation: 10,
    deals: 0,
    doors: [],
    history: [80000],
    milestones: [],
    deal: null,
    hood: "rust",
    listingId: null,
    exit: null,
    scope: [1, 1, 1, 1, 1, 1, 1, 1, 1],
    preset: "med",
    notice: null,
    report: null,
    lead: false,
    showWhy: false,
    walked: false,
    contingency: 0.1,
    taps: 0,
    brokeReason: "",
    taken: [],
    dismissedWin: false,
    best: 0,
    worst: null,
    worstNote: "",
    ...overrides,
  };
}

function finishedDeal(overrides = {}) {
  return {
    listingId: "rail",
    exit: "brrrr",
    offer: 112000,
    rehabRetail: 20000,
    rehab: 20000,
    loan: 190000,
    rate: 0.11,
    payment: 1742,
    fundingId: "hard",
    points: 3800,
    progress: 1,
    walked: true,
    contingency: 0.1,
    surprisePaid: 0,
    seasonWeeks: 0,
    refi: 0,
    ...overrides,
  };
}

async function readState(page) {
  return page.evaluate(() => {
    const raw = localStorage.getItem("flipville-save-v3");
    let save = null;
    try {
      save = raw ? JSON.parse(raw) : null;
    } catch {
      save = null;
    }
    const screenEl = document.querySelector("[data-testid$='-screen']");
    const cashEl = document.querySelector("[data-testid='hud-cash']");
    return {
      screenTestId: screenEl?.getAttribute("data-testid") || null,
      hudCash: cashEl ? Number(cashEl.getAttribute("data-cash")) : null,
      continueVisible: !!document.querySelector("[data-testid='continue']"),
      saveNotice: !!document.querySelector("[data-testid='save-notice']"),
      version: document.querySelector("[data-testid='version']")?.textContent || null,
      save,
    };
  });
}

async function continueIfPresent(page) {
  const btn = page.locator("[data-testid='continue']");
  if (await btn.count()) await btn.click();
}

async function ensureActions(page) {
  const actions = await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem("flipville-save-v3") || "null");
    return save?.actions ?? 0;
  });
  if (actions > 0) return;
  if (await page.locator("[data-testid='nav-town']").count()) {
    await page.locator("[data-testid='nav-town']").click();
  }
  if (await page.locator("[data-testid='next-week']").count()) {
    await page.locator("[data-testid='next-week']").click();
  }
  if (await page.locator("[data-testid='resume-deal']").count()) {
    await page.locator("[data-testid='resume-deal']").click();
  }
}

async function enterHammer(page) {
  await ensureActions(page);
  if (await page.locator("[data-testid='rehab-screen']").count()) {
    await page.locator("[data-testid='start-hammer']").click();
  }
  await page.locator("[data-testid='hammer-screen']").waitFor();
}

async function assertReloadMatch(page, label) {
  const before = await readState(page);
  assert(before.save, `${label}: expected a save before reload`);
  if (before.hudCash != null) {
    assert(
      Math.round(before.save.cash) === before.hudCash,
      `${label}: on-screen cash ${before.hudCash} != saved cash ${before.save.cash}`,
    );
  }
  await page.reload({ waitUntil: "domcontentloaded" });
  const title = await readState(page);
  assert(title.continueVisible, `${label}: Continue missing after reload`);
  assert(!title.saveNotice, `${label}: valid save was rejected`);
  await continueIfPresent(page);
  const after = await readState(page);
  assert(after.save, `${label}: save missing after continue`);
  assert(
    Math.round(after.save.cash) === Math.round(before.save.cash),
    `${label}: cash ${before.save.cash} -> ${after.save.cash}`,
  );
  assert(
    JSON.stringify(after.save.deal) === JSON.stringify(before.save.deal),
    `${label}: deal changed across reload`,
  );
  assert(
    JSON.stringify(after.save.doors) === JSON.stringify(before.save.doors),
    `${label}: doors changed across reload`,
  );
  assert(
    after.save.screen === before.save.screen,
    `${label}: screen ${before.save.screen} -> ${after.save.screen}`,
  );
  if (before.hudCash != null && after.hudCash != null) {
    assert(
      after.hudCash === before.hudCash,
      `${label}: hud cash ${before.hudCash} -> ${after.hudCash}`,
    );
  }
  return after;
}

async function openGame(page, origin, { style, debug = false, save = null, viewport, touch = false } = {}) {
  await page.setViewportSize(viewport);
  const params = new URLSearchParams();
  if (style) params.set("style", style);
  if (debug) params.set("debug", "1");
  await page.goto(`${origin}/index.html?${params.toString()}`, { waitUntil: "domcontentloaded" });
  await page.evaluate((payload) => {
    localStorage.removeItem("flipville-save-v3");
    if (payload) localStorage.setItem("flipville-save-v3", JSON.stringify(payload));
  }, save);
  await page.reload({ waitUntil: "domcontentloaded" });
  if (touch) {
    // viewport already set; Playwright touch is enabled on the context
  }
}

async function runViewportSuite(browser, origin, label, viewport, touch, style) {
  const context = await browser.newContext({
    viewport,
    hasTouch: touch,
    isMobile: touch,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));

  await openGame(page, origin, { style, viewport, touch });
  const title = await readState(page);
  assert(title.version === "v5.1", `${label}: version ${title.version}`);
  assert(await page.locator("[data-testid='title-screen']").count(), `${label}: title missing`);
  await page.screenshot({ path: join(artifacts, `${style}-${touch ? "phone" : "desktop"}.png`), fullPage: true });

  await page.locator("[data-testid='new-game']").click();
  await page.locator("[data-testid='character-contractor']").click();
  await page.locator("[data-testid='start-career']").click();
  await page.locator("[data-testid='town-screen']").waitFor();
  await assertReloadMatch(page, `${label} after begin`);

  await page.locator("[data-testid='next-week']").click();
  await assertReloadMatch(page, `${label} after next week`);

  await page.locator("[data-testid='hood-rust']").click();
  await page.locator("[data-testid='lot-cinder'], [data-action='open'][data-id='cinder']").first().click();
  await page.locator("[data-action='exit'][data-id='wholesale']").click();
  await page.locator("[data-action='confirm-exit']").click();
  await page.locator("[data-testid='report-screen']").waitFor();
  await assertReloadMatch(page, `${label} after wholesale`);
  await page.locator("[data-testid='bank']").click();
  await assertReloadMatch(page, `${label} after wholesale bank`);

  // Buy + lender pick + each rehab step
  await page.locator("[data-testid='hood-rust']").click();
  await page.locator("[data-action='open'][data-id='rail']").click();
  await page.locator("[data-action='exit'][data-id='flip']").click();
  await page.locator("[data-action='confirm-exit']").click();
  await page.locator("[data-testid='lock-estimate']").click();
  await page.locator("[data-testid='capital-screen']").waitFor();
  await assertReloadMatch(page, `${label} after lender screen`);
  const lender = page.locator("[data-testid='lender-hard']");
  if (await lender.isEnabled()) await lender.click();
  else await page.locator("[data-testid='lender-cash']").click();
  await page.locator("[data-testid='rehab-screen']").waitFor();
  await assertReloadMatch(page, `${label} after buy`);

  await enterHammer(page);
  await assertReloadMatch(page, `${label} after rehab start`);
  await enterHammer(page);
  for (let i = 1; i <= 5; i += 1) {
    await page.locator("[data-testid='hammer-swing']").click();
    await page.waitForTimeout(60);
    await assertReloadMatch(page, `${label} after rehab step ${i}`);
    await enterHammer(page);
  }
  for (let i = 0; i < 6; i += 1) {
    await page.locator("[data-testid='hammer-swing']").click();
    await page.waitForTimeout(60);
  }
  await page.locator("[data-testid='sell-screen']").waitFor({ timeout: 5000 });
  await assertReloadMatch(page, `${label} after rehab finish`);
  await page.locator("[data-testid='sell-now']").click();
  await page.locator("[data-testid='report-screen']").waitFor();
  await assertReloadMatch(page, `${label} after sell`);
  await page.locator("[data-testid='bank']").click();

  // Rent path
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem("flipville-save-v3"));
    save.cash = 250000;
    save.credit = 740;
    save.reputation = 30;
    save.deal = null;
    save.screen = "town";
    save.taken = (save.taken || []).filter((id) => id !== "cattail");
    localStorage.setItem("flipville-save-v3", JSON.stringify(save));
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await continueIfPresent(page);
  await page.locator("[data-testid='hood-willow']").click();
  await page.locator("[data-action='open'][data-id='cattail']").click();
  await page.locator("[data-action='exit'][data-id='hold']").click();
  await page.locator("[data-action='confirm-exit']").click();
  await page.locator("[data-testid='lock-estimate']").click();
  const holdLender = page.locator("[data-testid='lender-cash']");
  if (await holdLender.isEnabled()) await holdLender.click();
  else await page.locator("[data-testid='lender-hard']").click();
  if (await page.locator("[data-testid='hold-screen']").count()) {
    await assertReloadMatch(page, `${label} after rent buy`);
    await page.locator("[data-testid='hire-pm']").click();
    await page.locator("[data-testid='report-screen']").waitFor();
    await assertReloadMatch(page, `${label} after rent`);
    await page.locator("[data-testid='bank']").click();
  }

  assert(errors.length === 0, `${label}: page errors ${errors.join(" | ")}`);
  await context.close();
}

async function runCallNote(browser, origin, style) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const save = baseSave({
    cash: 200000,
    week: 1,
    screen: "sell",
    characterId: "contractor",
    deal: finishedDeal(),
    listingId: "rail",
  });
  await openGame(page, origin, { style, debug: true, save, viewport: { width: 1280, height: 800 } });
  await continueIfPresent(page);
  await page.locator("[data-testid='season-refi']").waitFor();
  await page.evaluate(() => window.__flipville.forceCallNote());
  await page.locator("[data-testid='season-refi']").click();
  const afterAction = await readState(page);
  assert(afterAction.save, "call-note: save missing after season");
  assert(afterAction.save.deal == null, "call-note: deal should be cleared in the save");
  assert(afterAction.save.cash !== 200000, "call-note: cash penalty was not saved");
  assert(afterAction.save.screen === "town" || afterAction.save.screen === "broke", `call-note: bad screen ${afterAction.save.screen}`);
  assert(!(await page.locator("[data-testid='rehab-screen']").count()), "call-note: ghost rehab screen");
  const notice = await page.locator("text=called the note").count();
  assert(notice > 0, "call-note: notice missing");
  await page.reload({ waitUntil: "domcontentloaded" });
  await continueIfPresent(page);
  const afterReload = await readState(page);
  assert(afterReload.save.deal == null, "call-note: reload restored the old deal");
  assert(Math.round(afterReload.save.cash) === Math.round(afterAction.save.cash), "call-note: reload undid the cash penalty");
  assert(afterReload.save.screen === afterAction.save.screen, "call-note: screen changed after reload");
  await page.screenshot({ path: join(artifacts, "season-call-note-reload.png"), fullPage: true });
  await context.close();
}

async function runNaturalCallNote(browser, origin) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  const save = baseSave({
    cash: 200000,
    week: 1,
    screen: "rehab",
    deal: finishedDeal(),
    listingId: "rail",
  });
  await openGame(page, origin, { style: "cozy", save, viewport: { width: 390, height: 844 }, touch: true });
  await continueIfPresent(page);
  // Finished BRRRR resume goes to sell, which also has the season button.
  const season = page.locator("[data-testid='season-refi']");
  await season.waitFor();
  await season.click();
  const state = await readState(page);
  assert(state.save.deal == null, "natural call-note: deal still saved");
  assert(Math.round(state.save.cash) === state.hudCash || state.save.screen === "broke", "natural call-note: cash not saved");
  assert(state.save.screen !== "rehab", "natural call-note: still on rehab");
  await page.reload({ waitUntil: "domcontentloaded" });
  await continueIfPresent(page);
  const again = await readState(page);
  assert(again.save.deal == null, "natural call-note: reload restored deal");
  assert(Math.round(again.save.cash) === Math.round(state.save.cash), "natural call-note: reload restored cash");
  await context.close();
}

async function runFuzz(browser, origin) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const badSaves = [
    ["unknown-deal-id", baseSave({ deal: finishedDeal({ listingId: "no-such-house" }), screen: "rehab" })],
    ["unknown-door-id", baseSave({ doors: [{ listingId: "ghost-door", loan: 1, rate: 0.1, payment: 1, basis: 1, pm: false, fundingId: "cash", renovated: true }] })],
    ["missing-cash", (() => { const s = baseSave(); delete s.cash; return s; })()],
    ["missing-doors", (() => { const s = baseSave(); delete s.doors; return s; })()],
    ["wrong-cash-type", baseSave({ cash: "lots" })],
    ["wrong-deal-type", baseSave({ deal: "rail" })],
    ["wrong-doors-type", baseSave({ doors: { listingId: "rail" } })],
    ["started-false", baseSave({ started: false })],
    ["bad-character", baseSave({ characterId: "wizard" })],
    ["deal-missing-loan", baseSave({ deal: { listingId: "rail", offer: 1 } })],
  ];

  await openGame(page, origin, { style: "cozy", viewport: { width: 390, height: 844 } });
  for (const [name, save] of badSaves) {
    await page.evaluate((payload) => {
      localStorage.setItem("flipville-save-v3", JSON.stringify(payload));
    }, save);
    await page.reload({ waitUntil: "domcontentloaded" });
    const state = await readState(page);
    assert(!state.continueVisible, `${name}: Continue showed for a bad save`);
    assert(state.saveNotice, `${name}: missing bad-save notice`);
    const thrown = await page.evaluate(() => {
      try {
        document.querySelector("[data-testid='continue']")?.click();
        return null;
      } catch (err) {
        return String(err);
      }
    });
    assert(!thrown, `${name}: continue click threw ${thrown}`);
    assert(await page.locator("[data-testid='title-screen']").count(), `${name}: left the title screen`);
  }

  await page.evaluate(() => localStorage.setItem("flipville-save-v3", "{not json"));
  await page.reload({ waitUntil: "domcontentloaded" });
  let state = await readState(page);
  assert(!state.continueVisible, "invalid json: Continue showed");
  assert(state.saveNotice, "invalid json: missing notice");

  await page.evaluate((payload) => localStorage.setItem("flipville-save-v3", JSON.stringify(payload)), baseSave());
  await page.reload({ waitUntil: "domcontentloaded" });
  state = await readState(page);
  assert(state.continueVisible, "valid save: Continue missing");
  await continueIfPresent(page);
  assert(await page.locator("[data-testid='town-screen']").count(), "valid save: continue failed");
  await context.close();
}

async function runDebugGate(browser, origin) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  await openGame(page, origin, {
    style: "iso",
    save: baseSave({ cash: 50000, screen: "town" }),
    viewport: { width: 1280, height: 800 },
  });
  await continueIfPresent(page);
  assert(!(await page.locator("[data-testid='debug-cash']").count()), "debug buttons visible without ?debug=1");
  const before = await readState(page);
  await page.evaluate(() => {
    const btn = document.createElement("button");
    btn.dataset.action = "debug-cash";
    btn.dataset.testid = "injected-debug-cash";
    btn.textContent = "inject";
    document.getElementById("game").appendChild(btn);
  });
  await page.locator("[data-testid='injected-debug-cash']").click();
  const after = await readState(page);
  assert(Math.round(after.save.cash) === Math.round(before.save.cash), "debug handler ran without ?debug=1");

  await openGame(page, origin, {
    style: "iso",
    debug: true,
    save: baseSave({ cash: 50000, screen: "town" }),
    viewport: { width: 1280, height: 800 },
  });
  await continueIfPresent(page);
  await page.locator("[data-testid='debug-cash']").click();
  const debugged = await readState(page);
  assert(Math.round(debugged.save.cash) === 100000, "debug cash did not apply with ?debug=1");
  await context.close();
}

async function runStyleContrast(browser, origin) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  for (const style of ["cozy", "iso"]) {
    await openGame(page, origin, {
      style,
      save: baseSave({ screen: "town" }),
      viewport: { width: 1280, height: 800 },
    });
    await continueIfPresent(page);
    const colors = await page.evaluate(() => {
      const buttons = [...document.querySelectorAll(".hud .style-btn")];
      return buttons.map((btn) => {
        const cs = getComputedStyle(btn);
        return { text: btn.textContent, on: btn.classList.contains("on"), color: cs.color, bg: cs.backgroundColor };
      });
    });
    const off = colors.find((c) => !c.on);
    assert(off, `${style}: missing unselected style button`);
    const m = off.color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    assert(m, `${style}: could not parse color ${off.color}`);
    const [r, g, b] = m.slice(1).map(Number);
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    assert(luminance < 0.45, `${style}: unselected style label too faint (${off.color})`);
  }
  await page.screenshot({ path: join(artifacts, "desktop-style-switch.png"), fullPage: false });
  await context.close();
}

async function runSeasonSuccess(browser, origin) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const save = baseSave({
    cash: 200000,
    week: 14,
    screen: "sell",
    deal: finishedDeal({ loan: 80000, offer: 112000 }),
    listingId: "rail",
  });
  await openGame(page, origin, { style: "cozy", save, viewport: { width: 1280, height: 800 } });
  await continueIfPresent(page);
  await page.locator("[data-testid='season-refi']").click();
  const state = await readState(page);
  assert(state.save, "season success: save missing");
  await assertReloadMatch(page, "season/refi");
  await context.close();
}

const { server, origin } = await startServer();
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || "/usr/local/bin/google-chrome",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const results = [];
async function run(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log("PASS", name);
  } catch (err) {
    results.push({ name, ok: false, error: String(err) });
    console.error("FAIL", name, err);
  }
}

try {
  await run("phone cozy", () => runViewportSuite(browser, origin, "phone cozy", { width: 390, height: 844 }, true, "cozy"));
  await run("phone iso", () => runViewportSuite(browser, origin, "phone iso", { width: 390, height: 844 }, true, "iso"));
  await run("desktop cozy", () => runViewportSuite(browser, origin, "desktop cozy", { width: 1280, height: 800 }, false, "cozy"));
  await run("desktop iso", () => runViewportSuite(browser, origin, "desktop iso", { width: 1280, height: 800 }, false, "iso"));
  await run("forced call-note cozy", () => runCallNote(browser, origin, "cozy"));
  await run("forced call-note iso", () => runCallNote(browser, origin, "iso"));
  await run("natural call-note", () => runNaturalCallNote(browser, origin));
  await run("season/refi persist", () => runSeasonSuccess(browser, origin));
  await run("save fuzz", () => runFuzz(browser, origin));
  await run("debug gate", () => runDebugGate(browser, origin));
  await run("style contrast", () => runStyleContrast(browser, origin));
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.ok);
console.log(JSON.stringify({ passed: results.length - failed.length, failed: failed.length, results }, null, 2));
if (failed.length) process.exit(1);

copyFileSync(join(root, "index.html"), join(artifacts, "flipville-v5.1-index.html"));
copyFileSync(join(root, "index.html"), join(artifacts, "flipville.html"));
