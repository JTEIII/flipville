import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const game = readFileSync(join(root, "src/game.js"), "utf8");
const css = readFileSync(join(root, "src/styles.css"), "utf8");

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, viewport-fit=cover"
    />
    <meta name="theme-color" content="#87c7e8" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="description" content="Flipville — a Phoenix house-flipping career game" />
    <title>Flipville</title>
    <link
      rel="icon"
      href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23e07a3d'/%3E%3Crect x='14' y='13' width='4' height='13' rx='1' fill='%23f3e6c8'/%3E%3Crect x='7' y='8' width='18' height='7' rx='1.5' fill='%234a5258'/%3E%3C/svg%3E"
    />
    <script type="module" crossorigin>${game}</script>
    <style>${css}</style>
  </head>
  <body>
    <div id="desk"></div>
    <div id="game"></div>
  </body>
</html>
`;

writeFileSync(join(root, "index.html"), html);
console.log("wrote index.html", html.length);
