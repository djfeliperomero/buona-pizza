import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // lo que empieza con /api se manda al backend
    proxy: { "/api": "http://localhost:3000" },
  },
});