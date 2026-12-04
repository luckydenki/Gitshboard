import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdtemp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import rule from "../rules/require-common-error-response";

const cases = [
    [
        "인라인 에러 객체의 리터럴 타입 유지",
        'res.status(400).json({status: 400, type: "about:blank", title: "오류"});',
        0,
    ],
    [
        "인라인 선택 필드 타입 검사",
        'res.status(400).json({status: 400, type: "about:blank", title: "오류", detail: 123});',
        1,
    ],
    [
        "이전 에러 분기 상태가 성공 응답으로 새지 않음",
        'declare const failed: boolean; if (failed) {res.status(400).json({status: 400, type: "about:blank", title: "오류"} satisfies CommonErrorResponse);} res.json({status: 200, success: true});',
        0,
    ],
    [
        "try 블록의 성공 응답에 외부 분기 상태가 새지 않음",
        'declare const failed: boolean; if (failed) {res.status(400).json({status: 400, type: "about:blank", title: "오류"} satisfies CommonErrorResponse);} try {res.json({status: 200, success: true});} catch {}',
        0,
    ],
    [
        "정상 에러 타입",
        'const body: CommonErrorResponse = {status: 400, type: "about:blank", title: "오류"}; res.status(400).json(body);',
        0,
    ],
    ["필수 필드 누락", 'res.status(400).json({error: "오류"});', 1],
    [
        "잘못된 필드 타입",
        'res.status(400).json({status: 400, type: 1, title: "오류"} as const);',
        1,
    ],
    [
        "허용하지 않은 상태",
        'res.status(402).json({status: 402, type: "about:blank", title: "오류"} as const);',
        1,
    ],
    ["any 거부", "declare const body: any; res.status(400).json(body);", 1],
    ["unknown 거부", "declare const body: unknown; res.status(400).json(body);", 1],
    [
        "필드 any 거부",
        'declare const value: any; res.status(400).json({status: 400, type: value, title: "오류"} as const);',
        1,
    ],
    ["성공 응답 제외", "res.status(200).json({success: true, data: {}});", 0],
    ["HTTP 상태 없는 에러 본문", 'res.json({status: 400, error: "오류"} as const);', 1],
    ["HTTP 상태 없는 성공 본문", "res.json({status: 200, success: true});", 0],
    ["SVG 제외", 'res.status(404).type("image/svg+xml").send("<svg/>");', 0],
    [
        "네트워크 Response 제외",
        "declare const response: {json(): Promise<unknown>}; response.json();",
        0,
    ],
    [
        "동적 HTTP 상태",
        'declare const status: number; res.status(status).json({error: "오류"});',
        1,
    ],
    ["따로 설정한 HTTP 상태", 'res.status(400); res.json({error: "오류"});', 1],
    [
        "satisfies 허용",
        'res.status(400).json({status: 400, type: "about:blank", title: "오류"} satisfies CommonErrorResponse);',
        0,
    ],
    [
        "CommonError 구조 허용",
        'class CommonError extends Error implements CommonErrorResponse {status = 400 as const; type = "about:blank"; title = "오류";} res.status(400).json(new CommonError());',
        0,
    ],
] as const;

describe("JSON 에러 응답 타입 계약", () => {
    it("실제 ESLint 설정에서 Controller의 에러 타입을 검사한다", async () => {
        const actual = new ESLint();
        const [result] = await actual.lintText(
            'import type {Response} from "express"; class AuthControllers { public handle(res: Response) {res.status(400).json({error: "오류"});}} export default new AuthControllers();',
            {
                filePath: "src/controllers/auth.controllers.ts",
            },
        );
        expect(result.messages.map((message) => message.ruleId)).toEqual([
            "project/require-common-error-response",
        ]);
    }, 15000);
    let directory: string;
    let eslint: ESLint;
    beforeAll(async () => {
        directory = await mkdtemp(path.join(tmpdir(), "gitshboard-eslint-"));
        await mkdir(path.join(directory, "src/types/middlewares"), { recursive: true });
        await writeFile(
            path.join(directory, "src/types/middlewares/common.ts"),
            await readFile("src/types/middlewares/common.ts", "utf8"),
        );
        await writeFile(
            path.join(directory, "tsconfig.json"),
            JSON.stringify({
                compilerOptions: {
                    strict: true,
                    target: "ES2022",
                    module: "commonjs",
                    esModuleInterop: true,
                    skipLibCheck: true,
                    baseUrl: directory,
                    paths: { express: [path.resolve("node_modules/@types/express/index.d.ts")] },
                },
                include: ["src/**/*.ts"],
            }),
        );
        for (const [index, [, code]] of cases.entries()) {
            await writeFile(
                path.join(directory, `src/case-${index}.ts`),
                `import type {Response} from "express"; import type {CommonErrorResponse} from "./types/middlewares/common"; declare const res: Response; ${code}`,
            );
        }
        eslint = new ESLint({
            cwd: directory,
            overrideConfigFile: true,
            overrideConfig: [
                {
                    files: ["**/*.ts"],
                    languageOptions: {
                        parser: tseslint.parser,
                        parserOptions: { project: "./tsconfig.json", tsconfigRootDir: directory },
                    },
                    plugins: { project: { rules: { "require-common-error-response": rule } } },
                    rules: { "project/require-common-error-response": "error" },
                },
            ],
        });
    });
    afterAll(async () => {
        if (
            directory &&
            path.dirname(directory) === path.resolve(tmpdir()) &&
            path.basename(directory).startsWith("gitshboard-eslint-")
        ) {
            await rm(directory, { recursive: true, force: true });
        }
    });
    it.each(cases.map(([name, , errors], index) => ({ name, errors, index })))(
        "$name",
        async ({ errors, index }) => {
            const [result] = await eslint.lintFiles([`src/case-${index}.ts`]);
            expect(result.messages).toHaveLength(errors);
            for (const message of result.messages)
                expect(message.ruleId).toBe("project/require-common-error-response");
        },
    );
});
