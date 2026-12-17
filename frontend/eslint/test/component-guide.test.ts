import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import { describe, expect, it } from "vitest";
import path from "node:path";
import project from "../plugin";
import config from "../../eslint.config";

const root = path.resolve(import.meta.dirname, "fixtures");
const component = "app/components/Sample.tsx";
const group = "app/components/page/sample/group/Sample.tsx";
const helperImport =
    'import Card, { Loading, QueryState, formatCount, FakeComponent, numericValue, unknownValue, typedComponent } from "../../../../../helpers";';

/**
 * lint: 테스트용 TypeScript 프로젝트에서 규칙 하나를 실행한다.
 * @param rule 검사할 project 규칙 이름.
 * @param code 검사할 TSX 소스.
 * @param filePath fixtures 기준 파일 경로. 기본값은 일반 컴포넌트 파일이다.
 * @returns 파싱 오류를 포함한 ESLint 메시지 목록.
 * @example await lint("component-props", "export default function Card() { return <div/>; }");
 * @see frontend/eslint/test/component-guide.test.ts
 */
async function lint(rule: keyof typeof project.rules, code: string, filePath = component) {
    const eslint = new ESLint({
        cwd: root,
        overrideConfigFile: true,
        overrideConfig: [
            {
                files: ["**/*.tsx"],
                languageOptions: {
                    parser: tseslint.parser,
                    parserOptions: {
                        project: "./tsconfig.json",
                        tsconfigRootDir: root,
                        // Repeated lintText calls need updated source and resolved imports in CI.
                        disallowAutomaticSingleRunInference: true,
                    },
                },
                plugins: { project: project as unknown as ESLint.Plugin },
                rules: { [`project/${rule}`]: "error" },
            },
        ],
    });
    const [result] = await eslint.lintText(code, { filePath });
    return result.messages;
}

describe("컴포넌트 가이드 정적 규칙", () => {
    it.each([
        ["component-default-export", "export default function Card() { return <div/>; }", 0],
        ["component-default-export", "export default () => <div/>;", 1],
        ["component-default-export", "export default function () { return <div/>; }", 1],
        ["component-default-export", "const Card = () => <div/>; export default Card;", 1],
        ["component-default-export", "export const Card = () => <div/>;", 1],
        ["component-default-export", "const Card = () => <div/>; export default {};", 1],
        [
            "component-default-export",
            "export const count = 1; export function format(n: number) { return String(n); }",
            0,
        ],
        ["component-named-export", "export const Loading = () => <div/>;", 0],
        ["component-named-export", "export function Loading() { return <div/>; }", 1],
        ["component-named-export", "export let Loading = () => <div/>;", 1],
        ["component-named-export", "const Loading = () => <div/>; export { Loading };", 1],
        ["component-named-export", "export const Loading = function () { return <div/>; };", 1],
        [
            "component-named-export",
            "export const count = 1; export function format(n: number) { return String(n); }",
            0,
        ],
        ["component-named-export", "export function noop() { return null; }", 0],
        [
            "component-props",
            "interface CardProps { label: string } export default function Card(p: CardProps) { return <div>{p.label}</div>; }",
            0,
        ],
        [
            "component-props",
            "type CardProps = { label: string }; export const Card = (p: CardProps) => <div>{p.label}</div>;",
            0,
        ],
        [
            "component-props",
            "export default function Card(p: {label:string}) { return <div>{p.label}</div>; }",
            1,
        ],
        [
            "component-props",
            "interface Props { label:string } export const Card = (p: Props) => <div/>;",
            1,
        ],
        [
            "component-props",
            'import type { ExternalProps as CardProps } from "../../helpers"; export const Card = (p: CardProps) => <div/>;',
            1,
        ],
        ["component-props", "export default function Card() { return <div/>; }", 0],
        ["component-props", "export function format(p: {value:number}) { return p.value; }", 0],
        [
            "component-props",
            "type OtherProps = {}; export function Card(p: OtherProps) { return <div/>; }",
            1,
        ],
        [
            "component-props",
            "type CardProps<T> = { value: T }; export function Card<T>(p: CardProps<T>) { return <div/>; }",
            0,
        ],
        [
            "component-props",
            "type CardProps = {}; type LoadingProps = {}; export function Card(p: CardProps) { return <div/>; } export const Loading = (p: LoadingProps) => <span/>;",
            0,
        ],
        [
            "component-props",
            "export default function Card() { return [1].map((p: number) => <span>{p}</span>); }",
            0,
        ],
        ["component-api-location", "fetch('/api/test');", 1],
        ["component-api-location", "window.fetch('/api/test'); globalThis.fetch('/api/test');", 2],
        [
            "component-api-location",
            'import { useQuery as query } from "@tanstack/react-query"; query({});',
            1,
        ],
        [
            "component-api-location",
            'import * as Query from "@tanstack/react-query"; Query.useInfiniteQuery({});',
            1,
        ],
        [
            "component-api-location",
            'import { useQueryClient } from "@tanstack/react-query"; useQueryClient();',
            0,
        ],
        [
            "component-api-location",
            'import useProfile from "~/hooks/api/useProfile"; useProfile();',
            0,
        ],
        [
            "component-api-location",
            "function run(fetch: (url:string)=>void) { fetch('/local'); }",
            0,
        ],
        ["component-api-location", "const local = { fetch() {} }; local.fetch();", 0],
        [
            "component-api-location",
            'import { fetch as request } from "dench-fetch"; request("/api/test");',
            1,
        ],
        [
            "component-api-location",
            'import * as Query from "@tanstack/react-query"; function test(Query: { useQuery(): void }) { Query.useQuery(); }',
            0,
        ],
    ] as const)("%s: %s", async (rule, code, count) => {
        const messages = await lint(rule, code);
        expect(messages.filter((m) => m.fatal)).toEqual([]);
        expect(messages).toHaveLength(count);
        for (const message of messages) expect(message.ruleId).toBe(`project/${rule}`);
    });
});

describe("페이지 그룹 규칙", () => {
    it.each([
        ["group-export", "export const SampleGroup = {};", 0],
        ["group-export", "export const WrongGroup = {};", 1],
        ["group-export", "export default {};", 1],
        ["group-export", "const SampleGroup = {}; export { SampleGroup };", 0],
        ["group-export", "export let SampleGroup = {};", 1],
        [
            "group-structure",
            `${helperImport} export const SampleGroup = { Profile: { Card, Loading } };`,
            0,
        ],
        ["group-structure", `${helperImport} export const SampleGroup = { Card } as const;`, 0],
        [
            "group-structure",
            `${helperImport} export const SampleGroup = { get Card() { return Card; } };`,
            1,
        ],
        [
            "group-structure",
            `${helperImport} export const SampleGroup = { Card: () => <div/> };`,
            1,
        ],
        ["group-structure", `${helperImport} export const SampleGroup = { Card: makeCard() };`, 1],
        ["group-structure", `${helperImport} export const SampleGroup = { ...OtherGroup };`, 1],
        [
            "group-structure",
            `${helperImport} const Local = () => <div/>; export const SampleGroup = { Local };`,
            1,
        ],
        [
            "group-component-values",
            `${helperImport} export const SampleGroup = { Profile: { Card, Loading, typedComponent } };`,
            0,
        ],
        ["group-component-values", `${helperImport} export const SampleGroup = { QueryState };`, 0],
        [
            "group-component-values",
            'import { MemoCard, ForwardCard, LazyCard, ChildrenOnly } from "../../../../../helpers"; export const SampleGroup = { MemoCard, ForwardCard, LazyCard, ChildrenOnly };',
            0,
        ],
        [
            "group-component-values",
            `${helperImport} export const SampleGroup = { formatCount };`,
            1,
        ],
        [
            "group-component-values",
            `${helperImport} export const SampleGroup = { FakeComponent };`,
            1,
        ],
        [
            "group-component-values",
            `${helperImport} export const SampleGroup = { numericValue };`,
            1,
        ],
        [
            "group-component-values",
            `${helperImport} export const SampleGroup = { unknownValue };`,
            1,
        ],
        [
            "group-component-values",
            'import type { ExternalProps } from "../../../../../helpers"; export const SampleGroup = { ExternalProps };',
            1,
        ],
    ] as const)("%s: %s", async (rule, code, count) => {
        const messages = await lint(rule, code, group);
        expect(messages.filter((m) => m.fatal)).toEqual([]);
        expect(messages).toHaveLength(count);
        for (const message of messages) expect(message.ruleId).toBe(`project/${rule}`);
    });

    it("페이지명과 그룹 파일명이 다르면 오류를 보고한다", async () => {
        const messages = await lint(
            "group-export",
            "export const SampleGroup = {};",
            "app/components/page/sample/group/Wrong.tsx",
        );
        expect(messages).toHaveLength(1);
        expect(messages[0].ruleId).toBe("project/group-export");
    });

    it.each([
        ["SampleReadme", "SampleReadmeGroup", 0],
        ["SampleProjectStatus", "SampleProjectStatusGroup", 0],
        ["SampleReadme", "SampleGroup", 1],
        ["WrongReadme", "WrongReadmeGroup", 1],
        ["Sampled", "SampledGroup", 1],
    ] as const)("화면별 그룹 %s의 export를 검사한다", async (filename, exported, count) => {
        const messages = await lint(
            "group-export",
            `export const ${exported} = {};`,
            `app/components/page/sample/group/${filename}.tsx`,
        );
        expect(messages.filter((message) => message.fatal)).toEqual([]);
        expect(messages).toHaveLength(count);
    });
});

describe("실제 ESLint 설정 범위", () => {
    const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config });
    it.each([
        ["app/components/page/home/SearchBar.tsx", "project/component-props", true],
        ["app/routes/home.tsx", "project/component-default-export", true],
        ["app/components/page/home/group/Home.tsx", "project/group-export", true],
        ["app/components/page/home/group/Home.tsx", "project/component-default-export", false],
        ["app/hooks/api/useProfile.ts", "project/component-api-location", false],
        ["app/utils/example.ts", "project/component-props", false],
        ["app/types/example.ts", "project/component-default-export", false],
    ])("%s의 %s 활성화: %s", async (filePath, rule, enabled) => {
        const resolved = await eslint.calculateConfigForFile(filePath);
        expect(!!resolved?.rules?.[rule]?.[0]).toBe(enabled);
    });
});
