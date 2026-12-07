import { createRequire } from "node:module";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const requirePackage = createRequire(resolve("package.json"));
const { buildSchema, parse } = requirePackage("graphql") as typeof import("graphql");
const { plugin } = requirePackage("./codegen/operation-validation-schema.cjs");

describe("GraphQL 응답 스키마 생성 어댑터", () => {
    it("오퍼레이션명의 약어를 플러그인이 변환해도 응답 스키마를 유지한다", async () => {
        const result = await plugin(
            buildSchema("type Query { value: String! }"),
            [{ document: parse("query GetURL { value }") }],
            { typesPrefix: "GithubGQL" },
        );
        expect(result.content).toMatch(/export function \w+QuerySchema\(\)/);
    });

    it("오퍼레이션이 없으면 입력 객체 스키마를 남기지 않는다", async () => {
        const result = await plugin(
            buildSchema(
                "input Filter { value: String } type Query { value(filter: Filter): String }",
            ),
            [],
            {},
        );
        expect(result.content).not.toContain("export function");
    });

    it("입력 객체 스키마는 제외하고 오퍼레이션 스키마와 필요한 enum을 유지한다", async () => {
        const schema = buildSchema(`
            enum State { OPEN CLOSED }
            input NestedFilter { label: String }
            input Filter { nested: NestedFilter }
            type Item { id: ID! state: State! }
            type Query { item(filter: Filter): Item }
            type Mutation { closeItem: Item }
        `);
        const documents = [
            {
                document: parse(
                    `query GetItem { item { id state } } mutation CloseItem { closeItem { id state } }`,
                ),
            },
        ];
        const result = await plugin(schema, documents, {
            typesPrefix: "GithubGQL",
            schema: "zodv4",
            withOperationType: true,
        });
        expect(result.content).toContain("function GithubGQLGetItemQuerySchema()");
        expect(result.content).toContain("function GithubGQLCloseItemMutationSchema()");
        expect(result.content).toContain("GithubGQLStateSchema");
        expect(result.content).not.toContain("function GithubGQLFilterSchema");
        expect(result.content).not.toContain("function GithubGQLNestedFilterSchema");
    });
});
