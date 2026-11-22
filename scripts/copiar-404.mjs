import { copyFile } from "node:fs/promises";

await copyFile("dist/index.html", "dist/404.html");

console.log("Se creó dist/404.html para las rutas de GitHub Pages.");