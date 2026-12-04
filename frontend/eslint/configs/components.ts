import { defineConfig } from "eslint/config";
import type { Rules } from "../eslint.type";

const rules: Rules = {
    "project/component-default-export": "error",
    "project/component-named-export": "error",
    "project/component-props": "error",
};

export default defineConfig({
    files: ["app/components/**/*.{ts,tsx}", "app/routes/**/*.tsx", "app/root.tsx"],
    ignores: ["app/components/**/group/**"],
    rules,
});
