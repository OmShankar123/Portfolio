import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/Portfolio-NextGen/" : "/",
  plugins: [
    react(),
    // Force correct filename when downloading resume.pdf
    {
      name: "pdf-headers",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === "/resume.pdf") {
            res.setHeader("Content-Type", "application/pdf");
            res.setHeader(
              "Content-Disposition",
              'attachment; filename="Om_Shankar_ReactNative.pdf"',
            );
          }
          next();
        });
      },
    },
  ],
}));
