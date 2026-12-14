import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { visualizer } from "rollup-plugin-visualizer";

// USE_VITE_PROXY=false npx vercel dev --listen 5173

export default defineConfig(() => {
    const useViteProxy = process.env.USE_VITE_PROXY !== "false";
   // console.log(`USE_VITE_PROXY=${useViteProxy}`);

    return {
        plugins: [tailwindcss(), reactRouter(), tsconfigPaths(), visualizer({
            template : "treemap-v2",
            gzipSize : true,
            filename : "result/treemap/stats.html",
            open : true
        }), visualizer({
            open : true,
            filename : "result/network/stats.html",
            template : "network",
        })],
        resolve: {},
        server: {
            host: "0.0.0.0",
            port: Number(process.env.PORT) || 5173,
            proxy: useViteProxy
                ? {
                      "/api": {
                          target: process.env.GITSHBOARD_DEV_API_TARGET ?? "http://localhost:3000",
                          changeOrigin: true,
                      },
                  }
                : undefined,
        },
        preview: {
            host : "0.0.0.0",
            port : 3001,
            strictPort : true,
            //proxy를 생략하면, server.proxy를 상속한다.
        }
    };
});
