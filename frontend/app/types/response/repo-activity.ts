import { z } from "zod";

export const repoActivityCountsSchema = z.object({
    commit: z.number(),
    "pull-request": z.number(),
    issue: z.number(),
});
export type RepoActivityCounts = z.infer<typeof repoActivityCountsSchema>;

const repoActivityEventBaseSchema = z.object({
    id: z.string(),
    title: z.string(),
    url: z.string(),
    actor: z.string().nullable(),
    reference: z.string(),
    occurredAt: z.string(),
});

export const repoActivityEventSchema = z.union([
    z.intersection(
        repoActivityEventBaseSchema,
        z.object({
            type: z.literal("commit"),
            action: z.literal("committed"),
            sha: z.string(),
            changedFiles: z.number().nullable(),
            representativePath: z.string().optional(),
        }),
    ),
    z.intersection(
        repoActivityEventBaseSchema,
        z.object({
            type: z.literal("pull-request"),
            action: z.union([z.literal("opened"), z.literal("merged")]),
            baseBranch: z.string(),
            reviewCount: z.number().nullable(),
            checkState: z.string().nullable(),
            draft: z.boolean(),
        }),
    ),
    z.intersection(
        repoActivityEventBaseSchema,
        z.object({
            type: z.literal("issue"),
            action: z.union([z.literal("opened"), z.literal("closed")]),
            labels: z.array(z.string()),
            closeReason: z.string().nullable(),
        }),
    ),
]);
export type RepoActivityEvent = z.infer<typeof repoActivityEventSchema>;

export const getRepoActivityDtoSchema = z.object({
    asOf: z.string(),
    window: z.object({
        firstDate: z.string(),
        lastDate: z.string(),
        timezone: z.string(),
    }), // (derived)
    counts: repoActivityCountsSchema, // (derived)
    events: z.array(repoActivityEventSchema), // (derived)
    nextCursor: z.string().nullable(), // (derived)
    coverage: z.object({
        truncatedSources: z.array(repoActivityCountsSchema.keyof()),
        commitDetailsPartial: z.boolean(),
    }), // (derived)
});
export type GetRepoActivityDto = z.infer<typeof getRepoActivityDtoSchema>;

export const getRepoActivitySummaryDtoSchema = getRepoActivityDtoSchema
    .pick({ asOf: true, window: true, counts: true })
    .extend({
        branch: z.string().nullable(),
        dailyCommits: z.array(
            z.object({
                date: z.string(),
                count: z.number(),
            }),
        ), // (derived)
        peakDay: z.union([
            z.object({
                date: z.string(),
                total: z.number(),
                counts: repoActivityCountsSchema,
            }),
            z.null(),
        ]), // (derived)
        coverage: z.object({
            truncatedSources: getRepoActivityDtoSchema.shape["coverage"].shape["truncatedSources"],
        }), // (derived)
    });
export type GetRepoActivitySummaryDto = z.infer<typeof getRepoActivitySummaryDtoSchema>;

export const getRepoActivityBranchesDtoSchema = z.object({
    defaultBranch: z.string().nullable(),
    branches: z.array(z.string()),
    nextCursor: z.string().nullable(),
});
export type GetRepoActivityBranchesDto = z.infer<typeof getRepoActivityBranchesDtoSchema>;
