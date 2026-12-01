import type { Response } from "express";
import { z } from "zod";
import type { AuthRequest } from "../types/middlewares/auth";
import type { CommonErrorResponse, CommonResponse } from "../types/middlewares/common";
import RepoCommunicationServices from "../services/repo-communication.services";
import CommonError from "../utils/common-error";

const repoCommunicationParamsSchema = z.object({
    owner: z
        .string()
        .regex(/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i)
        .refine((value) => !value.includes("--")),
    repo: z
        .string()
        .regex(/^[a-z0-9_.-]{1,100}$/i)
        .refine((value) => ![".", ".."].includes(value)),
    endpoint: z.string(),
});

const repoCommunicationEndpointSchema = z.enum([
    "contributors",
    "onboarding",
    "discussions",
    "releases",
]);

const repoCommunicationQuerySchema = z.object({}).strict();

class RepoCommunicationController {
    public get = async (req: AuthRequest, res: Response) => {
        res.set("Cache-Control", "private, no-store");
        try {
            const paramsResult = repoCommunicationParamsSchema.safeParse(req.params);
            const queryResult = repoCommunicationQuerySchema.safeParse(req.query);
            if (!paramsResult.success || !queryResult.success)
                throw CommonError.create400Error("저장소 주소 또는 쿼리가 잘못됐습니다.");

            const endpointResult = repoCommunicationEndpointSchema.safeParse(
                paramsResult.data.endpoint,
            );
            if (!endpointResult.success)
                throw CommonError.create404Error("조회 항목을 찾을 수 없습니다.");

            const { owner, repo } = paramsResult.data;
            const endpoint = endpointResult.data;
            const token = req.user?.githubAccessToken ?? process.env.PUBLIC_API_TOKEN;
            const data = await new RepoCommunicationServices(
                owner,
                repo,
                token,
                !!token && !req.user?.githubAccessToken,
            ).get(endpoint);
            const commonResponse: CommonResponse<typeof data> = {
                status: 200,
                success: true,
                data,
            };
            return res.json(commonResponse);
        } catch (error) {
            const raw = error as {
                status?: number;
                response?: { headers?: Record<string, string> };
                message?: string;
            };
            const limited =
                raw.status === 429 ||
                (raw.status === 403 &&
                    (raw.response?.headers?.["x-ratelimit-remaining"] === "0" ||
                        raw.response?.headers?.["retry-after"] ||
                        /rate limit/i.test(raw.message ?? "")));
            const status =
                error instanceof CommonError
                    ? error.status
                    : limited
                      ? 429
                      : raw.status === 401 || raw.status === 403 || raw.status === 404
                        ? raw.status
                        : 503;
            const response: CommonErrorResponse = {
                status,
                title: "커뮤니케이션 조회 실패",
                type: "about:blank",
                detail:
                    error instanceof CommonError
                        ? error.detail
                        : "GitHub 커뮤니케이션 데이터를 가져오지 못했습니다.",
            };
            return res.status(status).json(response);
        }
    };
}
export default new RepoCommunicationController();
