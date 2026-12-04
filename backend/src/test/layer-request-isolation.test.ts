import { afterEach, describe, expect, it, vi } from "vitest";

const calls = vi.hoisted(() => ({ repository: vi.fn(), issues: vi.fn() }));
vi.mock("@octokit/rest", () => ({
    Octokit: class {
        rest;
        constructor(options: { auth?: string }) {
            this.rest = {
                repos: { get: (params: object) => calls.repository(options.auth, params) },
                issues: { listForRepo: (params: object) => calls.issues(options.auth, params) },
            };
        }
    },
}));
vi.mock("../client/repo.client", () => ({ GithubGraphqlFetch: vi.fn() }));
import communicationClient from "../client/repo-communication.client";
import prIssueClient from "../client/repo-pr-issue.client";

afterEach(() => {
    vi.useRealTimers();
    vi.resetAllMocks();
});

describe("싱글턴 Client의 요청 상태 격리", () => {
    it("PR·Issue 세션은 요청 저장소를 조회하고 비공개 저장소를 거절한다", async () => {
        const session = prIssueClient.forRepository("owner", "repo", "token");
        calls.repository.mockResolvedValueOnce({ data: { private: false, visibility: "public" } });
        await expect(session.verifyPublicRepository()).resolves.toBeUndefined();
        expect(calls.repository).toHaveBeenCalledWith("token", { owner: "owner", repo: "repo" });
        calls.repository.mockResolvedValueOnce({ data: { private: true } });
        await expect(session.verifyPublicRepository()).rejects.toMatchObject({ status: 404 });
    });

    it("다른 저장소 세션을 만든 뒤에도 먼저 만든 세션의 저장소와 토큰을 보존한다", async () => {
        calls.repository.mockResolvedValue({ data: {} });
        const first = communicationClient.forRepository("first", "one", "token-one");
        const second = communicationClient.forRepository("second", "two", "token-two");
        expect(first).not.toBe(second);
        await Promise.all([first.repository(), second.repository()]);
        expect(calls.repository.mock.calls).toEqual([
            ["token-one", { owner: "first", repo: "one" }],
            ["token-two", { owner: "second", repo: "two" }],
        ]);
    });

    it("한 요청의 수집 마감이 지나도 다음 요청은 새 마감과 별도 인증으로 수집한다", async () => {
        vi.useFakeTimers({ toFake: ["Date"] });
        vi.setSystemTime(new Date("2026-12-04T00:00:00Z"));
        calls.issues.mockResolvedValue({ data: [], headers: {} });
        const first = prIssueClient.forRepository("first", "one", "token-one");
        vi.setSystemTime(new Date("2026-12-04T00:00:40.001Z"));
        const second = prIssueClient.forRepository("second", "two", "token-two");
        expect(await first.issues()).toEqual({ items: [], complete: false });
        expect(await second.issues()).toEqual({ items: [], complete: true });
        expect(calls.issues).toHaveBeenCalledExactlyOnceWith(
            "token-two",
            expect.objectContaining({ owner: "second", repo: "two" }),
        );
    });
});
