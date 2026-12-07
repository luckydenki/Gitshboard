import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Response } from "express";
import type { AuthRequest } from "../types/middlewares/auth";
import CommonError from "../utils/common-error";

const mocks = vi.hoisted(() => ({ contribution: vi.fn(), get: vi.fn(), set: vi.fn() }));
vi.mock("../services/contribution.services", () => ({
    default: { getCommitActivity: mocks.contribution },
}));
vi.mock("../infra/redis/redisClient", () => ({ redisClient: { get: mocks.get, set: mocks.set } }));
vi.mock("../middlewares/auth.middleware", () => ({
    authToken: vi.fn(),
    authUser: vi.fn(),
    checkToken: vi.fn(),
    checkUser: vi.fn(),
}));
vi.mock("../controllers/auth.controllers", () => ({
    default: { check: vi.fn(), getGithubUser: vi.fn(), logoutUser: vi.fn() },
}));
vi.mock("../controllers/user-develop-style.controllers", () => ({
    default: { getOverview: vi.fn() },
}));
vi.mock("../client/repo.client", () => ({ GithubGraphqlFetch: vi.fn() }));
vi.mock("@octokit/rest", () => ({ Octokit: class {} }));

import contribution from "../controllers/contribution.controllers";
import auth from "../routes/auth.routes";
import blog from "../routes/githubblog.routes";
import testing from "../routes/testing.routes";
import users from "../routes/user.routes";

type Handler = (request: AuthRequest, response: Response) => unknown;
type Layer = { route?: { path: string; stack: { handle: Handler }[] }; handle: Handler };

/**
 * routeHandler: 서버를 열지 않고 등록된 최종 요청 처리기를 가져옵니다.
 * @param surface Express Router 또는 Express 앱.
 * @param route 요청 경로. 생략하면 마지막 fallback 미들웨어를 사용합니다.
 * @returns 테스트에서 호출할 최종 처리기.
 * @example routeHandler(blog, "/blog/thumbnails")
 * @see backend/src/test/common-error-http-responses.test.ts
 */
function routeHandler(surface: unknown, route?: string): Handler {
    const router = surface as { stack?: Layer[]; router?: { stack: Layer[] } };
    const stack = router.stack ?? router.router!.stack;
    if (!route) return stack[stack.length - 1].handle;
    const layer = stack.find((item) => item.route?.path === route);
    if (!layer?.route) throw new Error(`테스트 라우트가 없습니다: ${route}`);
    return layer.route.stack[layer.route.stack.length - 1].handle;
}

describe("HTTP 공통 에러 응답", () => {
    const request = {
        params: { login: "octocat" },
        query: { from: "2026-01-01T00:00:00Z", to: "2026-02-01T00:00:00Z" },
        user: { githubUsername: "octocat", githubAccessToken: "fixture-token" },
    } as unknown as AuthRequest;
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.get.mockReset().mockResolvedValue(null);
        mocks.set.mockReset().mockResolvedValue("OK");
        mocks.contribution.mockReset();
        vi.spyOn(console, "error").mockImplementation(() => {});
    });
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it.each([
        ["잘못된 요청", "contribution-invalid", undefined, 400],
        ["기여도 일반 예외", "contribution", new Error("failure"), 500],
        ["기여도 null 예외", "contribution", null, 500],
        ["기여도 문자열 예외", "contribution", "failure", 500],
        ["기여도 불완전한 객체", "contribution", { status: 404 }, 500],
        ["기여도 공통 에러 보존", "contribution", CommonError.create404Error("사용자 없음"), 404],
        ["인증 fallback", "auth", undefined, 404],
        ["블로그 일반 예외", "blog", new Error("failure"), 500],
        ["블로그 공통 에러 보존", "blog", CommonError.create401Error("인증 필요"), 401],
        ["Redis 저장 실패", "redis-set", new Error("failure"), 500],
        ["Redis 조회 실패", "redis-get", new Error("failure"), 500],
        ["저장소 null 예외", "users", null, 500],
        ["저장소 문자열 예외", "users", "failure", 500],
    ])("%s", async (_name, scenario, error, status) => {
        const response = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn(),
            set: vi.fn(),
        } as unknown as Response;
        if (scenario === "auth") await routeHandler(auth)(request, response);
        else if (scenario === "blog") {
            vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
            await routeHandler(blog, "/blog/thumbnails")(request, response);
        } else if (scenario === "redis-set" || scenario === "redis-get") {
            (scenario === "redis-set" ? mocks.set : mocks.get).mockRejectedValue(error);
            await routeHandler(testing, "/redis")(request, response);
        } else if (scenario === "users") {
            vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
            await routeHandler(users, "/repos")(request, response);
        } else {
            mocks.contribution.mockRejectedValue(error);
            await contribution.getCommitActivity(
                scenario === "contribution-invalid"
                    ? ({ ...request, params: { login: "" } } as unknown as AuthRequest)
                    : request,
                response,
            );
        }
        expect(response.status).toHaveBeenCalledWith(status);
        const body = vi.mocked(response.json).mock.calls[0]?.[0];
        expect(body).toEqual(
            expect.objectContaining({
                status,
                type: expect.any(String),
                title: expect.any(String),
            }),
        );
        expect(body).not.toHaveProperty("errorResponse");
        if (error instanceof CommonError) expect(body).toBe(error);
    });

    it("GitHub에서 거절한 저장소 조회의 상태를 보존한다", async () => {
        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 403 }));
        const response = { status: vi.fn().mockReturnThis(), json: vi.fn() } as unknown as Response;
        await routeHandler(users, "/repos")(request, response);
        expect(response.status).toHaveBeenCalledWith(403);
        expect(vi.mocked(response.json).mock.calls[0][0]).toEqual(
            expect.objectContaining({
                status: 403,
                type: expect.any(String),
                title: expect.any(String),
            }),
        );
    });
});
