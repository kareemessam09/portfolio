import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.resolve(rootDir, "dist");
const ssrOutDir = path.resolve(rootDir, "dist-ssr");

async function prerender() {
  console.log("⚡ Pre-rendering portfolio for LLMs, SEO, and static web scrapers...");

  try {
    // 1. Build SSR bundle using Vite
    await build({
      root: rootDir,
      build: {
        ssr: path.resolve(rootDir, "src/entry-server.jsx"),
        outDir: ssrOutDir,
        emptyOutDir: true,
      },
    });

    // 2. Import the compiled server entry
    const entryServerPath = path.resolve(ssrOutDir, "entry-server.js");
    const { render } = await import(pathToFileURL(entryServerPath).href);

    // 3. Render the application to HTML string
    const { html: appHtml } = render();

    // 4. Read client-built dist/index.html
    const templatePath = path.resolve(distDir, "index.html");
    const template = await fs.readFile(templatePath, "utf-8");

    // 5. Inject pre-rendered HTML into <div id="root"></div>
    const rootTarget = '<div id="root"></div>';
    if (!template.includes(rootTarget)) {
      throw new Error(`Could not find "${rootTarget}" in dist/index.html`);
    }

    const finalHtml = template.replace(rootTarget, `<div id="root">${appHtml}</div>`);

    // 6. Write back pre-rendered HTML
    await fs.writeFile(templatePath, finalHtml, "utf-8");
    console.log("✅ Successfully pre-rendered full portfolio into dist/index.html");

    // 7. Clean up temporary SSR build output
    await fs.rm(ssrOutDir, { recursive: true, force: true });
    console.log("🧹 Cleaned up temporary SSR build artifacts.");
  } catch (error) {
    console.error("❌ Error during pre-rendering:", error);
    process.exit(1);
  }
}

prerender();
