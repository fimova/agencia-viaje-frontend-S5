import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  // en el desarrollo local se usa "/"
  // en GitHub Pages se usa la subruta del repositorio
  base: command === "build" ? "/agencia-viaje-frontend-S5/" : "/",

  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    environmentOptions: {
      jsdom: { url: 'http://localhost:5173/' }
    },
    setupFiles: ['./src/test/setup.js'],
    coverage: {
      provider: 'v8',
      include: ["src/**/*.{js,jsx}"],
      exclude: [
        "src/test/**",
        "src/**/*.test.{js,jsx}",
        "src/**/*.spec.{js,jsx}",
      ],
      reporter: ["text", "html"],

      // vitest falla si alguna de estas coberturas queda bajo el 50%:
      thresholds: {
        statements: 90,
        functions: 90,
        lines: 90,
      }
    }
  }

}));