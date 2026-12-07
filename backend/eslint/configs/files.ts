import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import checkFile from "eslint-plugin-check-file";

export default defineConfig([
    {
        files: ["src/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        plugins: { "check-file": checkFile },
        rules: {
            "check-file/filename-naming-convention": [
                "error",
                {
                    "src/routes/**/*.ts": "+([a-z0-9])*(-+([a-z0-9])).routes",
                    "src/controllers/**/*.ts": "+([a-z0-9])*(-+([a-z0-9])).controllers",
                    "src/services/**/*.services.ts": "+([a-z0-9])*(-+([a-z0-9])).services",
                    "src/client/*.ts": "+([a-z0-9])*(-+([a-z0-9])).client",
                    "src/mappers/**/*.ts": "+([a-z0-9])*(-+([a-z0-9])).mappers",
                    "src/processors/**/*.ts": "+([a-z0-9])*(-+([a-z0-9])).processors",
                    "src/utils/routes/**/*.ts": "+([a-z0-9])*(-+([a-z0-9])).utils",
                    "src/client/queries/github/**/*.ts":
                        "+([a-z0-9])*(-+([a-z0-9])).@(query|mutation)",
                    "src/types/github/rest/**/*.ts": "KEBAB_CASE",
                },
            ],
            "check-file/folder-match-with-fex": [
                "error",
                {
                    "*.routes.ts": "**/src/routes/**/",
                    "*.controllers.ts": "**/src/controllers/**/",
                    "*.services.ts": "**/src/services/**/",
                    "*.client.ts": "**/src/client/**/",
                    "*.mappers.ts": "**/src/mappers/**/",
                    "*.processors.ts": "**/src/processors/**/",
                    "*.utils.ts": "**/src/utils/routes/**/",
                    "*.@(query|mutation).ts": "**/src/client/queries/github/**/",
                },
            ],
        },
    },
]);
