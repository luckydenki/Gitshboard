import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import projectPlugin from "../plugin";

export default defineConfig([
    {
        files: [
            "src/{routes,controllers,services,client,repository,mappers,processors,utils}/**/*.ts",
        ],
        languageOptions: { parser: tseslint.parser },
        plugins: { project: projectPlugin },
        rules: {
            "project/inline-named-export": "error",
            "project/default-export-last": "error",
        },
    },
    {
        files: [
            "src/{controllers,services,client,repository,mappers,processors}/**/*.ts",
            "src/utils/routes/**/*.ts",
        ],
        // GraphQL 문서 파일은 클래스로 구성하는 API 레이어 모듈이 아닙니다.
        ignores: ["src/client/queries/**"],
        rules: {
            "project/require-layer-class": ["error", { mode: "single" }],
        },
    },
    {
        files: ["src/{controllers,services,client,repository}/**/*.ts"],
        ignores: ["src/client/queries/**"],
        rules: { "project/require-default-class": "error" },
    },
    {
        files: ["src/utils/common/**/*.ts"],
        rules: { "project/require-layer-class": ["error", { mode: "none" }] },
    },
]);
