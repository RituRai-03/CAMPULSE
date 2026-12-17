
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://campulse-in4q.onrender.com",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
