import { contributionParamsSchema, contributionQuerySchema } from "../schema/zod/contribution";
import contributionService from "../services/contribution.services";
import { AuthRequest } from "../types/middlewares/auth";
import { CommonErrorResponse, CommonResponse } from "../types/middlewares/common";
import { Response } from "express";
import CommonError from "../utils/common-error";

class ContributionControllers {
    public getCommitActivity = async (req: AuthRequest, res: Response) => {
        res.set("Cache-Control", "private, no-store");
        try {
            const paramsResult = contributionParamsSchema.safeParse(req.params);
            const queryResult = contributionQuerySchema.safeParse(req.query);
            if (!paramsResult.success || !queryResult.success) {
                const errorResponse = CommonError.create400Error(
                    "유효한 사용자 이름과 ISO 8601 날짜 범위가 필요합니다.",
                );
                return res.status(errorResponse.status).json(errorResponse);
            }

            const { login: username } = paramsResult.data;
            const { from, to } = queryResult.data;

            const data = await contributionService.getCommitActivity(
                req.user?.githubAccessToken,
                username,
                from,
                to,
                true,
            );

            //typeof data -> data의 타입이 꽤 자주 변할 수가 있기 때문에 의존성을 줄이려고 의도적으로 사용함.
            const response: CommonResponse<typeof data> = {
                success: true,
                status: 200,
                data: data,
            };

            // console.log("contribute data", data);
            res.status(200).json(response);
        } catch (error: unknown) {
            console.error("Error in /commitActivity route:", error);

            const errorResponse: CommonErrorResponse =
                error instanceof CommonError
                    ? error
                    : CommonError.create500Error(
                          error instanceof Error
                              ? error.message
                              : "알 수 없는 오류가 발생했습니다.",
                          "/graphql",
                      );
            return res.status(errorResponse.status).json(errorResponse);
        }
    };
}

const contributionController = new ContributionControllers();
export default contributionController;
