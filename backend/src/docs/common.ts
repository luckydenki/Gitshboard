import type { ZodOpenApiComponentsObject } from "zod-openapi";
import { CommonErrorResponse } from "../schema/zod/common";

export const errorContent = { "application/json": { schema: CommonErrorResponse } };
export const optionalSession: Record<string, string[]>[] = [{}, { appToken: [] }];

export const commonComponents = {
    securitySchemes: {
        appToken: {
            type: "apiKey",
            in: "cookie",
            name: "app_token",
            description:
                "선택적인 Gitshboard 로그인 JWT 쿠키입니다. GitHub PAT를 직접 넣는 필드가 아닙니다. 브라우저는 쿠키를 직접 설정하는 데 제약이 있으므로 로그인 세션 또는 curl의 --cookie 옵션을 사용합니다.",
        },
    },
} satisfies ZodOpenApiComponentsObject;
