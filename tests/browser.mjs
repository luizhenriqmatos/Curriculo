import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";
const root = path.resolve("out");
const types = { ".html": "text/html", ".css": "text/css", ".js": "application/javascript", ".txt": "text/plain", ".json": "application/json" };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const file = path.resolve(root, "." + (pathname.endsWith("/") ? pathname + "index.html" : pathname));
    if (!file.startsWith(root + path.sep)) { res.writeHead(404); return res.end(); }
    const buf = await readFile(file);
    res.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
    res.end(buf);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const base = "http://127.0.0.1:" + server.address().port;
let browser;
try {
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH, args: ["--no-sandbox"] });
  const robots = process.env.VERCEL_ENV === "production" ? "index, follow" : "noindex, follow";
  for (const [width, height] of [[1440, 1000], [390, 844], [320, 700]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    const response = await page.goto(base + "/", { waitUntil: "networkidle" });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.equal(await page.locator("h1").innerText(), "Building software for real workflows.");
    assert.equal(await page.locator("meta[name='robots']").getAttribute("content"), robots);
    assert.equal(await page.locator("link[rel='canonical']").getAttribute("href"), "https://luizmatos.vercel.app/");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.getByRole("link", { name: "Explore the work" }).click();
    assert.match(page.url(), /#work$/);
    assert.equal(await page.locator("a[href*='52575199647']").count(), 1);
    assert.equal(await page.locator("a[href*='case-studies/round1.md']").count(), 1);
    await page.getByRole("link", { name: "PT", exact: true }).click();
    await page.waitForURL("**/pt/");
    assert.equal(await page.locator("html").getAttribute("lang"), "pt-BR");
    assert.equal(await page.locator("h1").innerText(), "Software para problemas de verdade.");
    assert.equal(await page.locator("link[rel='canonical']").getAttribute("href"), "https://luizmatos.vercel.app/pt/");
    assert.equal(await page.locator("meta[name='robots']").getAttribute("content"), robots);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.getByRole("link", { name: "EN", exact: true }).click();
    await page.waitForURL("**/en/");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.deepEqual(errors, []);
    console.log(width + "px: EN/PT, anchors, evidence, canonical/robots, no overflow/errors PASS");
    await page.close();
  }
  const page = await browser.newPage();
  for (const route of ["projects", "about", "contact"]) {
    const response = await page.goto(base + "/" + route + "/");
    assert.equal(response.status(), 200);
    assert.equal(await page.locator("meta[name='robots']").getAttribute("content"), "noindex, follow");
    await page.locator("main a").click();
    await page.waitForURL("**/en/#*");
    console.log("Legacy " + route + " PASS");
  }
  await page.close();
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
