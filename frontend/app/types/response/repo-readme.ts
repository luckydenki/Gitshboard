import { z } from "zod";

/** 기본 브랜치의 README 목록 응답입니다. */
export const getRepoReadmesDtoSchema = z.object({
    defaultBranch: z.string().nullable(),
    documents: z.array(
        z.object({
            path: z.string(),
            sha: z.string(),
        }),
    ),
});
export type GetRepoReadmesDto = z.infer<typeof getRepoReadmesDtoSchema>;

/** 선택한 README의 Markdown 원문 응답입니다. */
export const getRepoReadmeContentDtoSchema = z.object({
    path: z.string(),
    markdown: z.string(),
    htmlUrl: z.string(),
    defaultBranch: z.string(),
});
export type GetRepoReadmeContentDto = z.infer<typeof getRepoReadmeContentDtoSchema>;
