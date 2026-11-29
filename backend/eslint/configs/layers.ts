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
]);
