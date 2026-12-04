import { z } from "zod";

/** RSS 변경 이력의 가공 결과. 원본 필드가 없을 때 사용하는 빈 문자열을 허용합니다. */
export const githubBlogChangelogCacheSchema = z.array(
    z.object({
        title: z.string(),
        link: z.string(),
        date: z.string(),
        summary: z.string(),
    }),
);

/** RSS 게시물의 가공 결과. JSON 저장 시 생략될 수 있는 categories·url은 선택 항목입니다. */
export const githubBlogPostsCacheSchema = z.array(
    z.object({
        id: z.string(),
        title: z.string(),
        authorName: z.string(),
        publishedAt: z.string(),
        categories: z.array(z.string()).optional(),
        thumbnailUrl: z.string().nullable(),
        url: z.string().optional(),
    }),
);

/** 이미지 본문이 아닌 게시물 URL·썸네일 URL 캐시. 이미지가 없으면 null입니다. */
export const githubBlogThumbnailsCacheSchema = z.array(
    z.object({
        url: z.string(),
        thumbnailUrl: z.string().nullable(),
    }),
);

export type BlogThumbnail = z.infer<typeof githubBlogThumbnailsCacheSchema>[number];
