// Temporary viewer measurement. Not for merge.
import { appendFileSync, mkdirSync } from "node:fs";
import { type Page, test } from "@playwright/test";

test.use({
  launchOptions: {
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--enable-precise-memory-info"],
  },
});
const OUT = "test-results/sienna";
mkdirSync(OUT, { recursive: true });
const log = (o: unknown) => {
  console.log(`MEASURE ${JSON.stringify(o)}`);
  appendFileSync(`${OUT}/results.jsonl`, `${JSON.stringify(o)}\n`);
};

async function instrument(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __gl: { calls: number; tris: number; lost: number } };
    w.__gl = { calls: 0, tris: 0, lost: 0 };
    const P = WebGL2RenderingContext.prototype as unknown as Record<string, (...a: number[]) => void>;
    for (const [n, inst] of [["drawElements", 0], ["drawElementsInstanced", 4], ["drawArrays", 0], ["drawArraysInstanced", 3]] as const) {
      const f = P[n];
      P[n] = function (...a: number[]) {
        w.__gl.calls++;
        const count = n.startsWith("drawElements") ? a[1] : a[2];
        if (a[0] === 4) w.__gl.tris += (count / 3) * (inst ? a[inst] : 1);
        return f.apply(this, a);
      };
    }
    window.addEventListener("webglcontextlost", () => { w.__gl.lost++; }, true);
  });
}
async function open(page: Page, slug: string) {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => errors.push(`pageerror ${e.message.slice(0, 200)}`));
  await instrument(page);
  const t = Date.now();
  await page.goto(`/projects?project=${slug}`);
  const state = page.locator("[data-model-state]").first();
  await state.scrollIntoViewIfNeeded().catch(() => undefined);
  let ready = true;
  await page.locator('[data-model-state="ready"]').waitFor({ timeout: 300_000 }).catch(() => { ready = false; });
  return { ready, ms: Date.now() - t, errors };
}
/** Forces one redraw by a tiny drag and returns draw stats plus time. */
async function drag(page: Page, dx: number, dy = 0) {
  const box = await page.locator("canvas").first().boundingBox();
  if (!box) return null;
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx, y + dy, { steps: 2 }); await page.mouse.up();
  return page.evaluate(() => new Promise((r) => {
    const w = window as unknown as { __gl: { calls: number; tris: number } };
    const times: number[] = []; let last = performance.now(), n = 0;
    const s = { ...w.__gl };
    const f = () => { const now = performance.now(); times.push(now - last); last = now; if (++n < 6) requestAnimationFrame(f); else {
      times.sort((a, b) => a - b); r({ medianFrameMs: Math.round(times[3]), calls: w.__gl.calls - s.calls, tris: Math.round(w.__gl.tris - s.tris) }); } };
    requestAnimationFrame(f);
  }));
}
const heap = (page: Page) => page.evaluate(() => Math.round(((performance as unknown as { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize ?? 0) / 1e6));

for (const slug of ["houston-high-rise", "sienna-point-home"]) {
  test(`desktop ${slug}`, async ({ page }) => {
    test.setTimeout(900_000);
    const target = slug === "houston-high-rise" ? "high-rise-tower" : slug;
    await page.setViewportSize({ width: 1280, height: 900 });
    const r = await open(page, target);
    const canvas = page.locator("canvas").first();
    log({ case: "desktop", project: target, ...r, heapMB: await heap(page), gl: await page.evaluate(() => (window as unknown as { __gl: unknown }).__gl) });
    if (!r.ready) { await page.screenshot({ path: `${OUT}/${target}-fail.png` }); return; }
    await page.waitForTimeout(3000);
    await canvas.screenshot({ path: `${OUT}/${target}-default.png`, timeout: 120_000 });
    log({ project: target, orbit: await drag(page, 40) });
    if (target !== "sienna-point-home") return;
    for (let i = 0; i < 4; i++) { await drag(page, 6); await page.waitForTimeout(2500); await canvas.screenshot({ path: `${OUT}/orbit-${i}.png`, timeout: 120_000 }); }
    for (const label of ["Front View", "Entry", "Garage & Solar", "Rear Terrace", "Pool Deck", "Pool Aerial"]) {
      const b = page.getByRole("button", { name: label, exact: true }).first();
      const ok = await b.click({ timeout: 60_000 }).then(() => true).catch(() => false);
      await page.waitForTimeout(12_000);
      await canvas.screenshot({ path: `${OUT}/preset-${label.replace(/\W+/g, "-")}.png`, timeout: 120_000 });
      log({ preset: label, clicked: ok });
    }
    await page.screenshot({ path: `${OUT}/page-desktop.png`, timeout: 120_000 });
  });
}
test("sienna video, images and status", async ({ page }) => {
  test.setTimeout(400_000);
  await page.setViewportSize({ width: 1280, height: 900 });
  const r = await open(page, "sienna-point-home");
  await page.getByRole("button", { name: /video/i }).first().click({ timeout: 60_000 }).catch((e) => log({ videoClick: String(e).slice(0, 200) }));
  await page.waitForTimeout(6000);
  const v = await page.evaluate(() => { const e = document.querySelector("video"); return e && { t: e.currentTime, d: e.duration, w: e.videoWidth, err: e.error?.message ?? null, src: e.currentSrc }; });
  log({ case: "video", ready: r.ready, v, text: (await page.locator("main").innerText()).slice(0, 1500), thumbs: await page.getByRole("button", { name: /image/i }).count() });
  await page.screenshot({ path: `${OUT}/page-video.png` });
});
test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  test("phone sienna", async ({ page }) => {
    test.setTimeout(600_000);
    const r = await open(page, "sienna-point-home");
    log({ case: "phone-emulated", ...r, heapMB: await heap(page), gl: await page.evaluate(() => (window as unknown as { __gl: unknown }).__gl) });
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `${OUT}/phone.png`, timeout: 120_000 });
  });
});
