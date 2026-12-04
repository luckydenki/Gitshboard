import { it, expect, vi } from "vitest";
import UserDevelopStyleServices from "../services/user-develop-style.services";
import GithubUserDevelopStyleClient from "../client/user-develop-style.client";
import CommonError from "../utils/common-error";
import UserDevelopStyleControllers from "../controllers/user-develop-style.controllers";
it("컨트롤러는 잘못된 사용자명을 서비스 호출 전에 400 오류로 거절", async () => {
    const spy = vi.spyOn(UserDevelopStyleServices, "getOverview");
    const res: any = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    await UserDevelopStyleControllers.getOverview(
        { params: { login: "bad--name" }, query: { timezone: "UTC" } } as any,
        res,
    );
    expect(res.status).toHaveBeenCalledWith(400);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
});
it("서비스는 클라이언트 공통 오류를 그대로 전달", async () => {
    const error = new CommonError({ status: 403, type: "GitHub API", title: "호출 제한" });
    const spy = vi
        .spyOn(GithubUserDevelopStyleClient, "listRepositories")
        .mockRejectedValueOnce(error);
    await expect(UserDevelopStyleServices.getOverview("octocat", "UTC")).rejects.toBe(error);
    spy.mockRestore();
});
it("컨트롤러는 하위 공통 오류를 그대로 응답", async () => {
    const error = new CommonError({ status: 429, type: "GitHub API", title: "호출 제한" });
    const spy = vi.spyOn(UserDevelopStyleServices, "getOverview").mockRejectedValueOnce(error);
    const res: any = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    await UserDevelopStyleControllers.getOverview(
        { params: { login: "octocat" }, query: {} } as any,
        res,
    );
    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith(error);
    spy.mockRestore();
});
