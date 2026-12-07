import { defineConfig } from "eslint/config";
import type { Rules } from "../eslint.type";

const rules: Rules = { "project/component-api-location": "error" };

export default defineConfig({
    files: ["app/components/**/*.{ts,tsx}", "app/routes/**/*.tsx", "app/root.tsx"],
    rules,
});
