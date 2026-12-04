import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import tsconfigPaths from "vite-tsconfig-paths";
import eslintTests from "./eslint/vitest.config";

const dirname =
    typeof __dirname !== "undefined" ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
    plugins: [tsconfigPaths()],
    test: {
        projects: [
            eslintTests,
            {
                extends: true,
                test: {
                    name: "frontend",
                    environment: "jsdom",
                    include: ["test/**/*.test.{ts,tsx}"], //test이하 모든 폴더의 ts, tsx 파일을 테스트
                    exclude: ["test/**/*.except.test.{ts,tsx}"], //test이하 폴더 중 except 키워드가 붙었다면 테스트에서 제외합니다.
                },
            },

            {
                extends: true,
                plugins: [
                    // The plugin will run tests for the stories defined in your Storybook config
                    // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
                    storybookTest({
                        configDir: path.join(dirname, ".storybook"),
                    }),
                ],
                test: {
                    name: "storybook",
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright({}),
                        instances: [
                            {
                                browser: "chromium",
                            },
                        ],
                    },
                },
            },
        ],
    },
});
