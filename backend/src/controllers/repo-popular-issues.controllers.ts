import {
    repoPopularIssuesParamsSchema,
    repoPopularIssuesQuerySchema,
} from "../schema/zod/repo-popular-issues";
import type { Response } from "express";
import type { AuthRequest } from "../types/middlewares/auth";
import type { CommonResponse, ErrorStatus } from "../types/middlewares/common";
import type { GetRepoPopularIssuesData } from "../types/controllers/repo-popular-issues";
import repoPopularIssuesService from "../services/repo-popular-issues.services";
import CommonError from "../utils/common-error";

/** 인기 Issue의 수집·점수 집계 요청을 처리합니다. */
class RepoPopularIssuesControllers {
    public getRepoPopularIssues = async (req: AuthRequest, res: Response) => {
        const paramsResult = repoPopularIssuesParamsSchema.safeParse(req.params);
        const queryResult = repoPopularIssuesQuerySchema.safeParse(req.query);
        if (!paramsResult.success || !queryResult.success) {
            const errorResponse = CommonError.create400Error(
                "저장소 경로 또는 쿼리 파라미터가 올바르지 않습니다.",
            );

            return res.status(400).json(errorResponse);
        }
        const { owner, repo } = paramsResult.data;
        try {
            const data = await repoPopularIssuesService.getPopularIssues(
                owner,
                repo,
                req.user?.githubAccessToken,
            );
            const commonResponse: CommonResponse<GetRepoPopularIssuesData> = {
                success: true,
                status: 200,
                data,
            };
            res.set("Cache-Control", "private, no-store");
            return res.json(commonResponse);
        } catch (error) {
            const upstream =
                typeof error === "object" && error !== null && "status" in error
                    ? Number(error.status)
                    : 500;
            const status: ErrorStatus = [401, 403, 404, 429].includes(upstream)
                ? (upstream as ErrorStatus)
                : 503;

            const errorResponse = new CommonError({
                status,
                type: "about:blank",
                title: "GitHub 조회 실패",
                detail: "인기 Issue를 불러오지 못했습니다.",
            });

            return res.status(status).json(errorResponse);
        }
    };
}

export default new RepoPopularIssuesControllers();
