import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const content = readFileSync(new URL("../content/portfolio.ts", import.meta.url), "utf8");
const component = readFileSync(new URL("../components/Portfolio.tsx", import.meta.url), "utf8");
test("real public evidence and release anchor", () => {
  assert.match(content, /round1scout\.vercel\.app/);
  assert.match(content, /52575199647/);
  assert.match(content, /7f6c939e7ef777f7a3c1129d821b555e2e7fca42/);
  assert.doesNotMatch(content, /example\.com|Quantum Dashboard|97%|115 tests|Seu Nome/);
});
test("explicit beta and prototype limitations in both languages", () => {
  assert.match(content, /public beta/);
  assert.match(content, /beta pública/);
  assert.match(content, /source code and reproducible benchmarks are not yet published/);
  assert.match(content, /código-fonte e benchmarks reproduzíveis ainda não estão publicados/);
});
test("internal sections and language destinations exist", () => {
  for (const section of ["work", "focus", "contact"]) {
    assert.ok(component.includes('id="' + section + '"'));
    assert.ok(component.includes('"#' + section + '"'));
  }
  for (const locale of ["/en/", "/pt/"]) assert.ok(component.includes('href="' + locale + '"'));
});

test("Vercel builds the exported directory and redirects only the old host", () => {
  const vercel = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
  assert.equal(vercel.outputDirectory, "out");
  assert.equal(vercel.installCommand, "npm ci");
  const redirect = vercel.redirects[0];
  assert.equal(redirect.source, "/:path*");
  assert.equal(redirect.destination, "https://luizmatos.vercel.app/:path*");
  const pattern = new RegExp("^" + redirect.has[0].value + "$");
  assert.ok(pattern.test("curriculo-ten-alpha.vercel.app"));
  assert.ok(!pattern.test("luizmatos.vercel.app"));
  assert.ok(!pattern.test("curriculo-preview.vercel.app"));
  assert.equal(redirect.permanent, true);
});
