import type { Response } from "express";
import repoCommitStatusService from "../services/repo-commit-status.services";
import type {
    GetRepoCommitStatusOverviewData,
    GetRepoCommitStatusRecordsData,
} from "../types/controllers/repo-commit-status";
import type { AuthRequest } from "../types/middlewares/auth";
import type { CommonErrorResponse, CommonResponse } from "../types/middlewares/common";
import CommonError from "../utils/common-error";
import { repoParamsSchema } from "../schema/zod/repo";
import {
    repoCommitStatusScopeSchema,
    repoCommitStatusTimezoneSchema,
} from "../schema/zod/repo-commit-status";

/** 저장소 커밋 현황의 요청과 응답을 처리합니다. */
class RepoCommitStatusControllers {
    public getOverview = async (req: AuthRequest, res: Response) => {
        res.set("Cache-Control", "private, no-store");
        try {
            const paramsResult = repoParamsSchema.safeParse(req.params);
            if (!paramsResult.success) {
                throw CommonError.create400Error("저장소 주소 또는 시간대가 잘못되었습니다.");
            }
            const timezoneResult = repoCommitStatusTimezoneSchema.safeParse(req.query.timezone);
            if (!timezoneResult.success) {
                throw CommonError.create400Error(timezoneResult.error.issues[0].message);
            }
            const { owner, repo } = paramsResult.data;
            const timezone = timezoneResult.data;
            const data = await repoCommitStatusService.getOverview({
                owner,
                repo,
                timezone,
                token: req.user?.githubAccessToken,
            });
            const commonResponse: CommonResponse<GetRepoCommitStatusOverviewData> = {
                success: true,
                status: 200,
                data,
            };
            res.json(commonResponse);
        } catch (error) {
            const errorResponse: CommonErrorResponse =
                error instanceof CommonError
                    ? error
                    : CommonError.create500Error("커밋 현황을 불러오지 못했습니다.");
            res.status(errorResponse.status).json(errorResponse);
        }
    };

    public getRecords = async (req: AuthRequest, res: Response) => {
        res.set("Cache-Control", "private, no-store");
        try {
            const paramsResult = repoParamsSchema.safeParse(req.params);
            if (!paramsResult.success) {
                throw CommonError.create400Error("저장소 주소 또는 시간대가 잘못되었습니다.");
            }
            const timezoneResult = repoCommitStatusTimezoneSchema.safeParse(req.query.timezone);
            if (!timezoneResult.success) {
                throw CommonError.create400Error(timezoneResult.error.issues[0].message);
            }
            const { owner, repo } = paramsResult.data;
            const timezone = timezoneResult.data;
            const scopeResult = repoCommitStatusScopeSchema.safeParse(req.query.scope);
            if (!scopeResult.success) {
                throw CommonError.create400Error(scopeResult.error.issues[0].message);
            }
            const scope = scopeResult.data;
            const data = await repoCommitStatusService.getRecords({
                owner,
                repo,
                timezone,
                scope,
                token: req.user?.githubAccessToken,
            });
            const commonResponse: CommonResponse<GetRepoCommitStatusRecordsData> = {
                success: true,
                status: 200,
                data,
            };
            res.json(commonResponse);
        } catch (error) {
            const errorResponse: CommonErrorResponse =
                error instanceof CommonError
                    ? error
                    : CommonError.create500Error("커밋 전적을 불러오지 못했습니다.");
            res.status(errorResponse.status).json(errorResponse);
        }
    };
}

export default new RepoCommitStatusControllers();
