import { z } from "zod";

export const repoPopularIssuesDtoSchema = z.object({
    asOf: z.string(),
    status: z.union([z.literal("complete"), z.literal("partial")]),
    reason: z.string().nullable(),
    issues: z.union([
        z.null(),
        z.array(
            z.object({
                number: z.number(),
                title: z.string(),
                url: z.string(),
                comments: z.number(),
                reactions: z.number(),
                reactionCounts: z.record(z.string(), z.number()),
                lastActivityAt: z.string(),
                score: z.number(),
            }),
        ),
    ]),
});
export type RepoPopularIssuesDto = z.infer<typeof repoPopularIssuesDtoSchema>;
