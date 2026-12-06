/**
 * Renderiza scripts/og.html em public/og.jpg (1200×630) com o Chrome instalado.
 * Uso: node scripts/generate-og.mjs  (precisa de `npx puppeteer-core` ou do pacote instalado; CHROME_PATH opcional)
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const chrome = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const b = await puppeteer.launch({ executablePath: chrome, headless: true });
const pg = await b.newPage();
await pg.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await pg.goto(pathToFileURL(path.resolve("scripts/og.html")).href, { waitUntil: "networkidle0" });
await pg.evaluate(() => document.fonts.ready);
const png = await pg.screenshot({ type: "png" });
await b.close();
await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile("public/og.jpg");
console.log("public/og.jpg gerado");
