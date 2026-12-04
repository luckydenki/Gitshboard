import { z } from "zod";

/** GET /api/users/:login/develop-style 응답. 공개 저장소 스냅샷과 공개 이벤트 표본입니다. */
export const userDevelopStyleSchema = z.object({
    languages: z.array(
        z.object({
            language: z.string(),
            percentage: z.number(),
            color: z.string(),
        }),
    ),
    otherPercentage: z.number(),
    topics: z.array(
        z.object({
            name: z.string(),
            count: z.number(),
        }),
    ),
    hourly: z.array(
        z.object({
            hour: z.number(),
            count: z.number(),
        }),
    ),
    weekly: z.array(
        z.object({
            day: z.string(),
            count: z.number(),
        }),
    ),
    collaboration: z.object({
        pullRequests: z.number(),
        reviews: z.number(),
        externalRepositories: z.number(),
    }),
    coverage: z.object({
        from: z.string(),
        to: z.string(),
        timezone: z.string(),
        events: z.number(),
        repositories: z.number(),
        eventsLimited: z.boolean(),
        repositoriesLimited: z.boolean(),
        scope: z.literal("public"),
    }),
    workTypes: z.object({
        status: z.literal("unsupported"),
        reason: z.string(),
    }),
});
export type UserDevelopStyle = z.infer<typeof userDevelopStyleSchema>;
