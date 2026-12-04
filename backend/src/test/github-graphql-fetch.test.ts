import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ZodError } from "zod";
import { GithubGQLGetUserQuerySchema } from "../schema/zod/github/operations.generated";

const github = vi.hoisted(() => ({ graphql: vi.fn(), options: vi.fn() }));
vi.mock("@octokit/rest", () => ({
    Octokit: class {
        graphql = github.graphql;
        constructor(options: object) {
            github.options(options);
        }
    },
}));
import { GithubGraphqlFetch } from "../client/repo.client";
import { userHeaderQuery } from "../client/queries/github/user-header.query";

describe("GraphQL 호출 경계의 Zod 응답 검증", () => {
    beforeEach(() => {
        vi.resetAllMocks();
        vi.spyOn(console, "error").mockImplementation(() => {});
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(console, "warn").mockImplementation(() => {});
    });
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllEnvs();
    });

    it("검증된 응답을 반환하고 사용자 토큰과 쿼리 변수를 유지한다", async () => {
        const data = { user: { login: "octocat", avatarUrl: "https://github.com/avatar.png" } };
        github.graphql.mockResolvedValue(data);
        const variables = { login: "octocat" };
        await expect(
            GithubGraphqlFetch(
                "user-token",
                userHeaderQuery,
                variables,
                GithubGQLGetUserQuerySchema(),
            ),
        ).resolves.toEqual(data);
        expect(github.options).toHaveBeenCalledWith({ auth: "user-token" });
        expect(github.graphql).toHaveBeenCalledExactlyOnceWith(userHeaderQuery, variables);
    });

    it("잘못된 응답 구조를 ZodError로 거절한다", async () => {
        github.graphql.mockResolvedValue({ user: { login: 123, avatarUrl: "url" } });
        await expect(
            GithubGraphqlFetch(
                "token",
                userHeaderQuery,
                { login: "octocat" },
                GithubGQLGetUserQuerySchema(),
            ),
        ).rejects.toBeInstanceOf(ZodError);
    });

    it("nullable 응답과 서버 토큰 fallback을 유지한다", async () => {
        vi.stubEnv("PUBLIC_API_TOKEN", "server-token");
        github.graphql.mockResolvedValue({ user: null });
        await expect(
            GithubGraphqlFetch(
                undefined,
                userHeaderQuery,
                { login: "missing" },
                GithubGQLGetUserQuerySchema(),
            ),
        ).resolves.toEqual({ user: null });
        expect(github.options).toHaveBeenCalledWith({ auth: "server-token" });
    });

    it("GitHub 오류의 상태와 객체를 변형하지 않고 전달한다", async () => {
        const error = Object.assign(new Error("rate limit"), { status: 403 });
        github.graphql.mockRejectedValue(error);
        await expect(
            GithubGraphqlFetch(
                "token",
                userHeaderQuery,
                { login: "octocat" },
                GithubGQLGetUserQuerySchema(),
            ),
        ).rejects.toBe(error);
    });
});
