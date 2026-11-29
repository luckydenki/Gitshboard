import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import { describe, expect, it } from "vitest";
import namingConvention from "../rules/naming-convention";

describe("한글 명명 규칙 메시지", () => {
    it.each([
        ["RepoControllers", { suffix: ["Controllers"] }, null],
        ["RepoController", { suffix: ["Controllers"] }, "접미사"],
        ["RepoClient", { prefix: ["Github"] }, "접두사"],
        ["repoControllers", { suffix: ["Controllers"] }, "PascalCase"],
    ])("%s의 검사 결과와 메시지", async (name, options, expected) => {
        const eslint = new ESLint({
            overrideConfigFile: true,
            overrideConfig: [
                {
                    files: ["**/*.ts"],
                    languageOptions: { parser: tseslint.parser },
                    plugins: { project: { rules: { "naming-convention": namingConvention } } },
                    rules: {
                        "project/naming-convention": [
                            "error",
                            {
                                selector: "class",
                                format: ["PascalCase"],
                                ...options,
                            },
                        ],
                    },
                },
            ],
        });
        const [result] = await eslint.lintText(`class ${name} {}`, { filePath: "sample.ts" });
        if (expected === null) {
            expect(result.messages).toEqual([]);
        } else {
            expect(result.messages).toHaveLength(1);
            expect(result.messages[0].ruleId).toBe("project/naming-convention");
            expect(result.messages[0].message).toContain(name);
            expect(result.messages[0].message).toContain(expected);
            expect(result.messages[0].message).toContain("수정");
        }
    });
});
