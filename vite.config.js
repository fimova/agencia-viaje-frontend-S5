import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  // en el desarrollo local se usa "/"
  // en GitHub Pages se usa la subruta del repositorio
  base: command === "build" ? "/agencia-viaje-frontend-S5/" : "/",

  plugins: [react(), tailwindcss()],
}));