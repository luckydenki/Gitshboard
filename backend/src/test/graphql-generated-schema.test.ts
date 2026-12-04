import { describe, expect, it } from "vitest";
import {
    GithubGQLGetUserQuerySchema,
    GithubGQLGetRepoProjectDeploymentsQuerySchema,
} from "../schema/zod/github/operations.generated";

describe("Codegen이 생성한 GitHub GraphQL 응답 검증", () => {
    it("쿼리에서 선택한 필드만 있는 응답과 nullable 사용자를 허용한다", () => {
        const schema = GithubGQLGetUserQuerySchema();
        const response = { user: { login: "octocat", avatarUrl: "https://github.com/avatar.png" } };
        expect(schema.parse(response)).toEqual(response);
        expect(schema.safeParse({ user: null }).success).toBe(true);
    });

    it.each([
        { user: { avatarUrl: "https://github.com/avatar.png" } },
        { user: { login: 123, avatarUrl: "https://github.com/avatar.png" } },
        { user: { login: "octocat", avatarUrl: null } },
    ])("필수 필드 누락과 잘못된 스칼라 값을 거절한다: %j", (response) => {
        expect(GithubGQLGetUserQuerySchema().safeParse(response).success).toBe(false);
    });

    it("중첩 배열 안의 enum과 DateTime의 문자열 타입을 검사한다", () => {
        const schema = GithubGQLGetRepoProjectDeploymentsQuerySchema();
        const response = {
            repository: {
                visibility: "PUBLIC",
                deployments: {
                    pageInfo: { hasNextPage: false, endCursor: null },
                    nodes: [
                        {
                            id: "deployment-1",
                            createdAt: "2026-12-04T00:00:00Z",
                            statuses: {
                                pageInfo: { hasNextPage: false, endCursor: null },
                                nodes: [
                                    {
                                        id: "status-1",
                                        state: "SUCCESS",
                                        createdAt: "2026-12-04T00:00:00Z",
                                    },
                                ],
                            },
                        },
                    ],
                },
            },
        };
        expect(schema.safeParse(response).success).toBe(true);
        const invalidEnum = structuredClone(response);
        invalidEnum.repository.deployments.nodes[0].statuses.nodes[0].state = "INVALID";
        expect(schema.safeParse(invalidEnum).success).toBe(false);
        const invalidScalar = {
            repository: {
                ...response.repository,
                deployments: {
                    ...response.repository.deployments,
                    nodes: [{ ...response.repository.deployments.nodes[0], createdAt: 123 }],
                },
            },
        };
        expect(schema.safeParse(invalidScalar).success).toBe(false);
    });
});
