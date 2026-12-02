import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import projectPlugin from "../plugin";

export default defineConfig([
    {
        files: ["src/controllers/**/*.controllers.ts", "src/services/**/*.services.ts"],
        languageOptions: { parser: tseslint.parser },
        plugins: { project: projectPlugin },
        rules: { "project/require-default-class": "error" },
    },
]);
