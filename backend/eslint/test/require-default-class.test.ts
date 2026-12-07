import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import { describe, expect, it } from "vitest";
import requireDefaultClass from "../rules/require-default-class";
import naming from "../configs/naming";
import exportsConfig from "../configs/exports";

describe("Controller·Service의 클래스 default export", () => {
    it("명명 설정과 함께 적용해도 플러그인 등록이 충돌하지 않는다", async () => {
        const eslint = new ESLint({
            overrideConfigFile: true,
            overrideConfig: [...naming, ...exportsConfig],
        });
        const [valid] = await eslint.lintText(
            "class RepoControllers {} export default new RepoControllers();",
            {
                filePath: "src/controllers/repo.controllers.ts",
            },
        );
        expect(valid.messages).toEqual([]);
        const [invalid] = await eslint.lintText("export const data = {};", {
            filePath: "src/services/repo.services.ts",
        });
        expect(invalid.messages.map((message) => message.ruleId)).toEqual([
            "project/require-default-class",
            "project/require-layer-class",
        ]);
    });
    it.each([
        ["export default class RepoController {}", 1],
        ["class RepoController {} export default RepoController;", 1],
        ["class RepoController {} export default new RepoController();", 0],
        [
            "class RepoController {} const controller = new RepoController(); export default controller;",
            0,
        ],
        ["const Controller = class {}; export default Controller;", 1],
        ["class Controller {} export { Controller as default };", 1],
        ["const Controller = class {}; export default new Controller();", 0],
        [
            "class Controller {} const instance = new Controller(); const alias = instance; export default alias;",
            0,
        ],
        ["class Controller {} const alias = Controller; export default alias;", 1],
        [
            "class Controller {} const instance = new Controller(); export default instance satisfies Controller;",
            0,
        ],
        [
            "class Controller {} const instance = new Controller(); export default instance as Controller;",
            0,
        ],
        ["class Controller {} const a = b; const b = a; export default a;", 1],
        ["import Controller from './controller'; export default new Controller();", 1],
        ["export class Controller {}", 1],
        ["export default function handler() {}", 1],
        ["export default {};", 1],
        ["class Controller {} export default {};", 1],
        ["import Controller from './controller'; export default Controller;", 1],
        ["export { default } from './controller';", 1],
        [
            "class Controller {} let controller = new Controller(); controller = {}; export default controller;",
            1,
        ],
    ])("%s", async (code, errors) => {
        const eslint = new ESLint({
            overrideConfigFile: true,
            overrideConfig: [
                {
                    files: ["**/*.ts"],
                    languageOptions: { parser: tseslint.parser },
                    plugins: {
                        project: { rules: { "require-default-class": requireDefaultClass } },
                    },
                    rules: { "project/require-default-class": "error" },
                },
            ],
        });
        const [result] = await eslint.lintText(code, { filePath: "sample.ts" });
        expect(result.messages).toHaveLength(errors);
        if (errors) {
            expect(result.messages[0].ruleId).toBe("project/require-default-class");
            expect(result.messages[0].message).toContain("default export");
        }
    });
});
