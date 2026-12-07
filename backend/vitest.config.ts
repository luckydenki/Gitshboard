import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        name: "backend",
        environment: "node",
        include: ["src/test/*.test.ts", "eslint/test/**/*.test.ts"],
    },
});
