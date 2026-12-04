import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
    {
        files: ["src/controllers/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        rules: {
            "no-restricted-imports": [
                "error",
                {
                    patterns: [
                        {
                            regex: "(^|/)(client|repository)(/|$)",
                            message:
                                "Controller에서 client 또는 repository를 직접 import하지 말고 service를 통해 사용하세요.",
                        },
                    ],
                },
            ],
        },
    },
    {
        files: ["src/services/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        rules: {
            "no-restricted-imports": [
                "error",
                {
                    patterns: [
                        {
                            group: [
                                "express",
                                "express-serve-static-core",
                                "@types/express",
                                "@types/express-serve-static-core",
                            ],
                            importNames: ["Request", "Response"],
                            message:
                                "Service에서 Express Request·Response 타입을 직접 사용하지 마세요.",
                        },
                    ],
                },
            ],
        },
    },
]);
