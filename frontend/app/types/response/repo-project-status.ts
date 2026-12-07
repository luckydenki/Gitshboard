import { z } from "zod";

export const repoProjectOverviewDtoSchema = z.object({
    languages: z.array(
        z.object({
            name: z.string(),
            bytes: z.number(),
            sharePercent: z.number().nullable(),
        }),
    ),
    totalLanguageBytes: z.number(), // (derived)
    diskUsageKb: z.number().nullable(),
    issuePrCounts: z.object({
        openIssues: z.number(),
        closedIssues: z.number(),
        openPullRequests: z.number(),
        mergedPullRequests: z.number(),
    }),
});
export type RepoProjectOverviewDto = z.infer<typeof repoProjectOverviewDtoSchema>;

export const repoProjectFilesDtoSchema = z.object({
    fileCount: z.number().nullable(),
    fileTypes: z.array(
        z.object({
            type: z.union([
                z.literal("source"),
                z.literal("test"),
                z.literal("docs"),
                z.literal("config"),
            ]),
            count: z.number(),
            sharePercent: z.number().nullable(),
        }),
    ),
    frameworks: z.array(
        z.object({
            name: z.string(),
            paths: z.array(z.string()),
        }),
    ),
    healthScore: z.object({
        present: z.number(),
        total: z.number(),
    }), // (derived)
    health: z.array(
        z.object({
            name: z.string(),
            present: z.boolean(),
        }),
    ),
    partial: z.boolean(),
});
export type RepoProjectFilesDto = z.infer<typeof repoProjectFilesDtoSchema>;

export const repoProjectBranchesDtoSchema = z.object({
    defaultBranch: z.string().nullable(),
    total: z.number(),
    active: z.number(),
    stale: z.number(),
    oldest: z.array(
        z.object({
            name: z.string(),
            committedAt: z.string(),
        }),
    ),
    partial: z.boolean(),
});
export type RepoProjectBranchesDto = z.infer<typeof repoProjectBranchesDtoSchema>;

export const repoProjectHistoryDtoSchema = z.object({
    months: z.array(
        z.object({
            month: z.string(),
            fileCount: z.number().nullable(),
            diskUsageKb: z.number().nullable(),
        }),
    ),
    coverage: z.object({
        missingFileCountMonths: z.array(z.string()),
        unobservedDiskUsageMonths: z.array(z.string()),
    }), // (derived)
    partial: z.boolean(),
});
export type RepoProjectHistoryDto = z.infer<typeof repoProjectHistoryDtoSchema>;

export const repoProjectParticipationDtoSchema = z.object({
    months: z.array(
        z.object({
            month: z.string(),
            issueAuthors: z.number().nullable(),
            prAuthors: z.number().nullable(),
            contributors: z.number().nullable(),
        }),
    ),
    latestContributorCount: z.number().nullable(), // (derived)
    latestContributorMonth: z.string().nullable(), // (derived)
    partial: z.boolean(),
});
export type RepoProjectParticipationDto = z.infer<typeof repoProjectParticipationDtoSchema>;

export const repoProjectDeploymentsDtoSchema = z.object({
    attempts: z.number(),
    successful: z.number(),
    completed: z.number(),
    successRatePercent: z.number().nullable(), // (derived)
    attemptsPerWeek: z.number(), // (derived)
    medianDurationSeconds: z.number().nullable(),
    medianLeadTimeSeconds: z.number().nullable(),
    peakHour: z.number().nullable(),
    hourBuckets: z.array(
        z.object({
            hour: z.number(),
            count: z.number(),
        }),
    ),
    partial: z.boolean(),
});
export type RepoProjectDeploymentsDto = z.infer<typeof repoProjectDeploymentsDtoSchema>;
