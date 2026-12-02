import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import { Rules } from "./eslint/eslint.type";
import naming from "./eslint/configs/naming";
import layers from "./eslint/configs/layers";
import syntax from "./eslint/configs/syntax";
import files from "./eslint/configs/files";
import exportsConfig from "./eslint/configs/exports";
import api from "./eslint/configs/api";

const rules: Rules = {
    "no-unused-vars": "warn",
    "no-undef": "warn",
};

export default defineConfig([
    { ...js.configs.recommended, files: ["**/*.js"] },
    {
        files: ["**/*.js"],
        plugins: {
            js,
        },
        extends: ["js/recommended"],
        rules: rules,
    },
    naming,
    layers,
    syntax,
    files,
    exportsConfig,
    api,
]);
