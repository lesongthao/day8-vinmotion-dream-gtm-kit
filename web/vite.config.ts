import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/day8-vinmotion-dream-gtm-kit/",
  plugins: [react(), tailwindcss()],
});
