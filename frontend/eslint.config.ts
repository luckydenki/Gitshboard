import { defineConfig } from "eslint/config";
import type { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import project from "./eslint/plugin";
import components from "./eslint/configs/components";
import api from "./eslint/configs/api";
import groups from "./eslint/configs/groups";

export default defineConfig([
    { ignores: ["node_modules/**", "build/**", ".react-router/**", "app/old/**"] },
    {
        files: ["app/**/*.{ts,tsx}"],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: { project: "./tsconfig.json", tsconfigRootDir: import.meta.dirname },
        },
        plugins: { project: project as unknown as ESLint.Plugin },
    },
    components,
    api,
    groups,
]);
