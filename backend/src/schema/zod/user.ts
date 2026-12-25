import { z } from "zod";
import type { GetUserOrganizationsDto } from "../../types/response/user-organizations";
import type { CommonResponse } from "../../types/middlewares/common";

export const GetApiUsersLoginOrganizationsResponse = z.object({
    success: z.literal(true),
    status: z.literal(200),
    data: z.object({
        orgs: z.array(
            z.object({
                avatarurl: z.string().describe("조직 아바타 URL."),
                id: z.number().describe("GitHub 조직 ID."),
                name: z.string().nullable().describe("조직 표시 이름."),
                login: z.string().describe("조직 로그인 이름."),
                followers: z.number().describe("조직 팔로워 수."),
                public_repo: z.number().describe("조직의 공개 저장소 수."),
                url: z.string().describe("GitHub 조직 프로필 URL."),
                description: z.string().nullable().describe("조직 소개."),
            }),
        ),
        totalOrgCount: z.number().describe("반환한 공개 조직 수. orgs 배열의 길이입니다."),
    }),
}) satisfies z.ZodType<CommonResponse<GetUserOrganizationsDto>>;
