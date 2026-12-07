import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";
import exportsConfig from "../configs/exports";

describe("레이어 클래스 구조와 export 지침", () => {
    it.each([
        [
            "export const value = 1; export function run() {} export type Value = number; export enum Kind { A }",
            "src/routes/sample.routes.ts",
            [],
        ],
        [
            "const value = 1; export { value };",
            "src/routes/sample.routes.ts",
            ["project/inline-named-export"],
        ],
        [
            "type Value = number; export type { Value };",
            "src/utils/common/value.ts",
            ["project/inline-named-export"],
        ],
        [
            "const value = 1; export { value as alias };",
            "src/routes/sample.routes.ts",
            ["project/inline-named-export"],
        ],
        ["export { value } from './other';", "src/routes/sample.routes.ts", []],
        ["export * from './other';", "src/routes/sample.routes.ts", []],
        ["export class Value {}", "src/utils/common/value.ts", ["project/require-layer-class"]],
        [
            "export const Value = class {};",
            "src/utils/common/value.ts",
            ["project/require-layer-class"],
        ],
        ["export default function run() {}", "src/routes/sample.routes.ts", []],
        [
            "export default function run() {} const value = 1;",
            "src/routes/sample.routes.ts",
            ["project/default-export-last"],
        ],
        [
            "const value = 1; export default value; // trailing comment",
            "src/utils/common/value.ts",
            [],
        ],
        [
            "const value = 1; export default value; export type Value = number;",
            "src/utils/common/value.ts",
            ["project/default-export-last"],
        ],
        [
            "export const query = 'query GetUser { viewer { login } }';",
            "src/client/queries/github/user.query.ts",
            [],
        ],
        ["export interface Value { id: number }", "src/types/value.ts", []],
    ])("%s (%s)", async (code, filePath, expected) => {
        const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: exportsConfig });
        const [result] = await eslint.lintText(code, { filePath });
        // 검사 범위 밖 타입 파일의 ESLint 안내 메시지는 규칙 위반에 포함하지 않습니다.
        expect(
            result.messages
                .filter((message) => message.ruleId)
                .map((message) => message.ruleId)
                .sort(),
        ).toEqual([...expected].sort());
    });

    it.each([
        "src/controllers/sample.controllers.ts",
        "src/services/sample.services.ts",
        "src/services/sample.collection.ts",
        "src/client/nested/sample.client.ts",
        "src/repository/sample.repository.ts",
    ])("%s는 클래스 하나와 인스턴스 default export를 요구한다", async (filePath) => {
        const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: exportsConfig });
        const cases = [
            ["class Sample {} const sample = new Sample(); export default sample;", []],
            ["const Sample = class {}; export default new Sample();", []],
            [
                "export const value = 1;",
                ["project/require-default-class", "project/require-layer-class"],
            ],
            ["class Sample {} export default Sample;", ["project/require-default-class"]],
            [
                "class Sample {} class Extra {} export default new Sample();",
                ["project/require-layer-class"],
            ],
            [
                "class Sample { method() { return class Nested {}; } } export default new Sample();",
                ["project/require-layer-class"],
            ],
            [
                "class Sample {} export default new Sample(); const value = 1;",
                ["project/default-export-last"],
            ],
            [
                "class Sample {} const sample = new Sample(); export { sample as default };",
                ["project/inline-named-export", "project/require-default-class"],
            ],
        ] as const;
        for (const [code, expected] of cases) {
            const [result] = await eslint.lintText(code, { filePath });
            expect(result.messages.map((message) => message.ruleId).sort(), code).toEqual(
                [...expected].sort(),
            );
        }
    });

    it.each([
        "src/mappers/sample.mappers.ts",
        "src/processors/sample.processors.ts",
        "src/utils/routes/sample.utils.ts",
    ])("%s는 static 클래스의 default export를 허용한다", async (filePath) => {
        const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: exportsConfig });
        const [valid] = await eslint.lintText(
            "class Sample { public static run() {} } export default Sample;",
            { filePath },
        );
        expect(valid.messages).toEqual([]);
        const [missing] = await eslint.lintText("export function run() {}", { filePath });
        expect(missing.messages.map((message) => message.ruleId)).toEqual([
            "project/require-layer-class",
        ]);
        const [position] = await eslint.lintText(
            "class Sample {} export default Sample; const value = 1;",
            { filePath },
        );
        expect(position.messages.map((message) => message.ruleId)).toEqual([
            "project/default-export-last",
        ]);
    });
});
