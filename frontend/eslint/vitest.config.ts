import { defineConfig } from "vitest/config";

export default defineConfig({
    test: { name: "eslint", environment: "node", include: ["eslint/test/**/*.test.ts"] },
});
