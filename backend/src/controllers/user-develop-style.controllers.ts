import type { Request, Response } from "express";
import type { CommonResponse, CommonErrorResponse } from "../types/middlewares/common";
import type { UserDevelopStyle } from "../types/response/user-develop-style";
import UserDevelopStyleServices from "../services/user-develop-style.services";
import CommonError from "../utils/common-error";
import {
    userDevelopStyleParamsSchema,
    userDevelopStyleQuerySchema,
    userDevelopStyleTimezoneSchema,
} from "../schema/zod/user-develop-style";

class UserDevelopStyleControllers {
    private services = UserDevelopStyleServices;
    public getOverview = async (req: Request, res: Response) => {
        try {
            const paramsResult = userDevelopStyleParamsSchema.safeParse(req.params);
            const queryResult = userDevelopStyleQuerySchema.safeParse(req.query);
            if (!paramsResult.success || !queryResult.success) {
                throw new CommonError({
                    status: 400,
                    type: "Validation",
                    title: "사용자명 또는 시간대가 올바르지 않습니다.",
                });
            }
            const timezoneResult = userDevelopStyleTimezoneSchema.safeParse(
                queryResult.data.timezone,
            );
            if (!timezoneResult.success) {
                throw new CommonError({
                    status: 400,
                    type: "Validation",
                    title: "지원하지 않는 시간대입니다.",
                });
            }
            const { login } = paramsResult.data;
            const timezone = timezoneResult.data;
            const data = await this.services.getOverview(login, timezone);
            const commonResponse: CommonResponse<UserDevelopStyle> = {
                status: 200,
                success: true,
                data,
            };
            res.set("Cache-Control", "public, max-age=300").json(commonResponse);
        } catch (error) {
            const commonResponse: CommonErrorResponse =
                error instanceof CommonError
                    ? error
                    : {
                          status: 500,
                          type: "Server Error",
                          title: "개발 성향 정보를 처리하지 못했습니다.",
                          instance: req.originalUrl,
                      };
            res.status(commonResponse.status).json(commonResponse);
        }
    };
}

const instance = new UserDevelopStyleControllers();
export default instance;
