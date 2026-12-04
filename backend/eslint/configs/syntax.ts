import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
    {
        files: ["src/types/controllers/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        rules: {
            "no-restricted-syntax": [
                "error",
                {
                    selector: "TSTypeReference > Identifier[name=/^(Pick|Omit)$/]",
                    message: "Controller DTO는 Pick·Omit 대신 필요한 필드를 직접 선언하세요.",
                },
            ],
        },
    },
    {
        files: ["src/utils/**/*.ts", "src/mappers/**/*.ts", "src/processors/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        rules: {
            "no-restricted-syntax": [
                "error",
                {
                    selector:
                        ":matches(MethodDefinition, TSAbstractMethodDefinition)[kind!='constructor']:matches([static!=true], [accessibility!='public'])",
                    message:
                        "utils·mappers·processors 클래스 메서드는 명시적으로 public static으로 선언하세요.",
                },
            ],
        },
    },
]);
