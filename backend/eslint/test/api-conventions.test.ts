import { ESLint } from "eslint";
import tseslint from "typescript-eslint";
import { describe, expect, it } from "vitest";
import graphqlOperationName from "../rules/graphql-operation-name";
import graphqlComment from "../rules/require-graphql-comment";
import routeJsdoc from "../rules/require-route-jsdoc";

describe("API 문서와 GraphQL 규칙", () => {
    it("실제 ESLint 설정에 GraphQL 규칙이 연결된다", async () => {
        const eslint = new ESLint();
        const [result] = await eslint.lintText(
            "export const query = `query User { user { id } }`;",
            {
                filePath: "src/client/queries/github/repo-activity.query.ts",
            },
        );
        expect(result.messages.map((message) => message.ruleId).sort()).toEqual([
            "project/graphql-operation-name",
            "project/require-graphql-comment",
        ]);
    });
    it.each([
        [
            "require-route-jsdoc",
            'import {Router} from "express"; const router = Router(); function unrelated(router: Map<string, string>) {router.get("key");}',
            0,
        ],
        [
            "require-graphql-comment",
            "const q = gql /* GraphQL */ `query GetUser { user { id } }`;",
            0,
        ],
        ["graphql-operation-name", "const q = `mutation UpdateIssue { updateIssue { id } }`;", 0],
        ["graphql-operation-name", "const q = `mutation DeleteIssue { deleteIssue { id } }`;", 0],
        [
            "graphql-operation-name",
            "const q = `query GetUser { user { id } } query BadName { viewer { id } }`;",
            1,
        ],
        [
            "require-route-jsdoc",
            'import {Router} from "express"; const router = Router();\n/** 説明 */\nrouter["get"]("/", handler);',
            0,
        ],
        ["graphql-operation-name", "const q = `query GetUser { user { id } }`;", 0],
        ["graphql-operation-name", "const q = `query User { user { id } }`;", 1],
        ["graphql-operation-name", "const q = `query getUser { user { id } }`;", 1],
        ["graphql-operation-name", "const q = `mutation CreateIssue { createIssue { id } }`;", 0],
        ["graphql-operation-name", "const q = `mutation CloseIssue { closeIssue { id } }`;", 0],
        ["graphql-operation-name", "const q = `mutation GetIssue { closeIssue { id } }`;", 1],
        ["graphql-operation-name", "const q = `query { user { id } }`;", 1],
        ["graphql-operation-name", "const q = `query GetUser {`;", 1],
        ["graphql-operation-name", "const q = `query GetUser { ${fields} }`;", 1],
        ["graphql-operation-name", "const q = 'query GetUser { user { id } }';", 0],
        ["graphql-operation-name", "const q = `ordinary text`;", 0],
        ["require-graphql-comment", "const q = /* GraphQL */ `query GetUser { user { id } }`;", 0],
        ["require-graphql-comment", "const q = `query GetUser { user { id } }`;", 1],
        ["require-graphql-comment", "/* GraphQL */ const q = `query GetUser { user { id } }`;", 1],
        ["require-graphql-comment", "const q = /* GraphQL */ 'query GetUser { user { id } }';", 0],
        [
            "require-graphql-comment",
            "const q = /* GraphQL */ gql`query GetUser { user { id } }`;",
            0,
        ],
        ["require-graphql-comment", "const q = `ordinary text`;", 0],
        [
            "require-route-jsdoc",
            'import {Router} from "express"; const router = Router();\n/** 설명 */\nrouter.get("/", handler);',
            0,
        ],
        [
            "require-route-jsdoc",
            'import {Router as R} from "express"; const router = R(); router.post("/", handler);',
            1,
        ],
        [
            "require-route-jsdoc",
            'import {Router} from "express"; const router = Router();\n// 설명\nrouter.get("/", handler);',
            1,
        ],
        [
            "require-route-jsdoc",
            'import {Router} from "express"; const router = Router();\n/** 설명 */\nconst unrelated = 1; router.get("/", handler);',
            1,
        ],
        [
            "require-route-jsdoc",
            'import express from "express"; const router = express.Router();\n/** 설명 */\nrouter.route("/").get(handler).post(handler);',
            0,
        ],
        [
            "require-route-jsdoc",
            'import express from "express"; const router = express.Router(); router.route("/").get(handler);',
            1,
        ],
        ["require-route-jsdoc", 'cache.get("key");', 0],
        [
            "require-route-jsdoc",
            'import {Router} from "express"; const router = Router(); router.use(middleware);',
            0,
        ],
    ])("%s: %s", async (name, code, errors) => {
        const eslint = new ESLint({
            overrideConfigFile: true,
            overrideConfig: [
                {
                    files: ["**/*.ts"],
                    languageOptions: { parser: tseslint.parser },
                    plugins: {
                        project: {
                            rules: {
                                "graphql-operation-name": graphqlOperationName,
                                "require-graphql-comment": graphqlComment,
                                "require-route-jsdoc": routeJsdoc,
                            },
                        },
                    },
                    rules: { [`project/${name}`]: "error" },
                },
            ],
        });
        const [result] = await eslint.lintText(code, { filePath: "sample.ts" });
        expect(result.messages).toHaveLength(errors);
        for (const message of result.messages) expect(message.ruleId).toBe(`project/${name}`);
    });
});
