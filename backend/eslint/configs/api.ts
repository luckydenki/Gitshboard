import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import projectPlugin from "../plugin";

export default defineConfig([
    {
        files: ["src/client/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        plugins: { project: projectPlugin },
        rules: {
            "project/graphql-operation-name": "error",
            "project/require-graphql-comment": "error",
        },
    },
    {
        files: ["src/routes/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        plugins: { project: projectPlugin },
        rules: { "project/require-route-jsdoc": "error" },
    },
    {
        files: [
            "src/controllers/**/*.ts",
            "src/routes/**/*.ts",
            "src/middlewares/**/*.ts",
            "src/utils/**/*.ts",
        ],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname + "/../..",
            },
        },
        plugins: { project: projectPlugin },
        rules: { "project/require-common-error-response": "error" },
    },
]);
