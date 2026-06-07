import { defineConfig } from "vite";
import { handleAnalyzeRequest } from "./server/analyze.mjs";

export default defineConfig({
  server: {
    port: 5173,
    open: true,
  },
  plugins: [
    {
      name: "api-analyze",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.split("?")[0] === "/api/analyze") {
            handleAnalyzeRequest(req, res);
            return;
          }
          next();
        });
      },
    },
  ],
});
