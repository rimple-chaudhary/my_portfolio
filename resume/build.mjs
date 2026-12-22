// Renders each résumé HTML in this folder to a PDF next to it, and copies the
// full-stack version to public/files/Rimple_Chaudhary_Resume.pdf (the file the site serves).
// Needs Playwright with Chromium: `npm i -D playwright && npx playwright install chromium`,
// or point NODE_PATH at a global install: `NODE_PATH=$(npm root -g) node resume/build.mjs`.
import { readdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

// require() rather than import so a globally installed Playwright (NODE_PATH) also works.
const { chromium } = createRequire(import.meta.url)("playwright");

const here = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage();
for (const file of readdirSync(here).filter((f) => f.endsWith(".html"))) {
  const pdf = join(here, file.replace(/\.html$/, ".pdf"));
  await page.goto(pathToFileURL(join(here, file)).href, { waitUntil: "load" });
  await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true });
  console.log("wrote", pdf);
}
await browser.close();
copyFileSync(join(here, "Rimple_Chaudhary_Full_Stack.pdf"), join(here, "..", "public", "files", "Rimple_Chaudhary_Resume.pdf"));
console.log("copied Rimple_Chaudhary_Full_Stack.pdf -> public/files/Rimple_Chaudhary_Resume.pdf");
