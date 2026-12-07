import { z } from "zod";
import type { ZodOpenApiPathsObject } from "zod-openapi";
import { errorContent, optionalSession } from "../common";
import { GetApiUsersLoginOrganizationsResponse } from "../../schema/zod/user";

export const userPaths = {
    "/api/users/{login}/organizations": {
        get: {
            operationId: "getUserOrganizations",
            tags: ["Users"],
            summary: "사용자의 공개 조직 목록 조회",
            description:
                "사용자의 공개 조직을 모두 조회한 뒤 조직별 공개 프로필 정보를 반환합니다. 비공개 조직 멤버십은 포함하지 않습니다. 쿼리나 요청 본문은 없습니다. 유효한 로그인 쿠키가 있으면 방문자의 GitHub 토큰을 사용하고, 없으면 서버 PUBLIC_API_TOKEN을 사용합니다. 원본: backend/src/routes/user.routes.ts, 응답 타입: backend/src/types/response/user-organizations.ts. GitHub REST: GET /users/{login}/orgs, GET /orgs/{org}.",
            security: optionalSession,
            requestParams: {
                path: z.object({
                    login: z
                        .string()
                        .regex(/^[a-z\d][a-z\d-]{0,38}$/i)
                        .meta({
                            description:
                                "GitHub 사용자 로그인 이름. 영문·숫자로 시작하며 나머지는 영문·숫자·하이픈, 최대 39자입니다.",
                            example: "octocat",
                        }),
                }),
            },
            responses: {
                "200": {
                    description:
                        "공개 조직 목록. 공개 조직이 없으면 orgs는 빈 배열, totalOrgCount는 0입니다.",
                    content: {
                        "application/json": {
                            schema: GetApiUsersLoginOrganizationsResponse,
                            examples: {
                                organizations: {
                                    summary: "공개 조직이 있는 경우 (설명용)",
                                    value: {
                                        success: true,
                                        status: 200,
                                        data: {
                                            orgs: [
                                                {
                                                    avatarurl: "https://github.com/github.png",
                                                    id: 9919,
                                                    name: "GitHub",
                                                    login: "github",
                                                    followers: 100,
                                                    public_repo: 10,
                                                    url: "https://github.com/github",
                                                    description: "Example organization",
                                                },
                                            ],
                                            totalOrgCount: 1,
                                        },
                                    },
                                },
                                empty: {
                                    summary: "공개 조직이 없는 경우",
                                    value: {
                                        success: true,
                                        status: 200,
                                        data: { orgs: [], totalOrgCount: 0 },
                                    },
                                },
                            },
                        },
                    },
                },
                "400": {
                    description: "GitHub 로그인 이름 형식이 올바르지 않습니다.",
                    content: errorContent,
                },
                "404": {
                    description: "GitHub 사용자를 찾을 수 없습니다.",
                    content: errorContent,
                },
                "500": {
                    description:
                        "사용자 인증 처리, GitHub 조직 목록 또는 조직 상세 조회 실패. 이 라우트는 GitHub의 404 외 요청 오류(인증·권한·호출 제한 포함)를 500으로 변환합니다.",
                    content: errorContent,
                },
            },
        },
    },
} satisfies ZodOpenApiPathsObject;
