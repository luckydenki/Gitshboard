import { z } from "zod";
import type { GetRepoHealthData, GetRepoReadmesData } from "../../types/controllers/repo";
import type { CommonResponse } from "../../types/middlewares/common";

export const repoParamsSchema = z.object({
    owner: z
        .string()
        .regex(/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i)
        .refine((value) => !value.includes("--")),
    repo: z
        .string()
        .regex(/^[a-z0-9_.-]{1,100}$/i)
        .refine((value) => ![".", ".."].includes(value)),
});

export const GetApiReposHealthResponse = z.object({
    message: z.string().meta({
        description: "저장소 라우트의 상태 확인 메시지입니다.",
        examples: ["Repo route is working!"],
    }),
}) satisfies z.ZodType<GetRepoHealthData>;

export const GetApiReposOwnerRepoReadmesResponse = z.object({
    success: z.literal(true),
    status: z.literal(200),
    data: z.object({
        defaultBranch: z.string().nullable().describe("기본 브랜치. 빈 저장소이면 null입니다."),
        documents: z.array(
            z.object({
                path: z.string().describe("기본 브랜치에서 발견한 README의 상대 경로."),
                sha: z.string().describe("README 파일의 Git blob SHA."),
            }),
        ),
    }),
}) satisfies z.ZodType<CommonResponse<GetRepoReadmesData>>;
