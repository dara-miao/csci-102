import puppeteer from "puppeteer-core";
import fs from "node:fs";

const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage();
page.setDefaultTimeout(20000);
const errors = [];
page.on("pageerror", (error) => errors.push(String(error)));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

const failed = [];
page.on("requestfailed", (request) => failed.push(request.url()));
page.on("response", (response) => {
  if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
});

await page.goto("http://127.0.0.1:4721/#/", { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.innerText.includes("Study these first"));
await page.screenshot({ path: `${outDir}/roadmap.png`, fullPage: true });

await page.goto("http://127.0.0.1:4721/#/search?q=bubble%20sort", { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.innerText.includes("Lecture 25"));
const first = await page.$eval("main a", (node) => ({ text: node.textContent, href: node.getAttribute("href") }));
await page.screenshot({ path: `${outDir}/search.png` });

await page.click("main a");
await page.waitForFunction(() => {
  const label = document.body.innerText;
  const canvas = document.querySelector("canvas");
  if (!canvas || !/of \d+/.test(label)) return false;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  const sample = ctx.getImageData(20, 20, 80, 80).data;
  for (let i = 0; i < sample.length; i += 4) {
    if (sample[i] < 245 || sample[i + 1] < 245 || sample[i + 2] < 245) return true;
  }
  return false;
});
const pageField = await page.$eval("#pdf-page", (node) => node.value);
const heading = await page.$eval("h1", (node) => node.textContent);
await page.screenshot({ path: `${outDir}/slide-view.png` });

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await page.goto("http://127.0.0.1:4721/#/", { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.innerText.includes("THH 101"));
await page.screenshot({ path: `${outDir}/roadmap-mobile.png` });

console.log(JSON.stringify({ first, pageField, heading, errors, failed }, null, 2));
await browser.close();
