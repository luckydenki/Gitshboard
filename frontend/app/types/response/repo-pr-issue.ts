import { z } from "zod";
import { createMetricSchema } from "~/utils/common/response-schema";

/** PR·Issue 화면에 표시할 계산값과 수집 상태입니다. */
export const metricSchema = createMetricSchema(z.unknown());
export type Metric<T> = z.infer<ReturnType<typeof createMetricSchema<z.ZodType<T>>>>;

export const periodSchema = z.object({
    from: z.string(),
    to: z.string(),
});
export type Period = z.infer<typeof periodSchema>;

export const distributionSchema = z.array(
    z.object({
        label: z.string(),
        count: z.number(),
        percent: z.number().nullable(),
    }),
);
export type Distribution = z.infer<typeof distributionSchema>;

export const durationSchema = z.object({
    samples: z.number(),
    medianSeconds: z.number().nullable(),
    p90Seconds: z.number().nullable(),
});
export type Duration = z.infer<typeof durationSchema>;

export const dashboardPeriodSchema = z.object({
    asOf: z.string(),
    timezone: z.string(),
    period: periodSchema,
});
export type DashboardPeriod = z.infer<typeof dashboardPeriodSchema>;

export const issueFlowSchema = z.object({
    weeks: z.array(
        z.intersection(
            periodSchema,
            z.object({
                opened: z.number(),
                closed: z.number(),
            }),
        ),
    ),
    opened: z.number(),
    closed: z.number(),
    closeToOpenPercent: z.number().nullable(),
    net: z.number(),
});
export type IssueFlow = z.infer<typeof issueFlowSchema>;

export const issueStatsSchema = z.object({
    totals: z.object({
        open: z.number(),
        closed: z.number(),
        total: z.number(),
    }),
    flow: issueFlowSchema,
    openAge: distributionSchema,
    labels: distributionSchema,
    participation: z.object({
        unassigned: z.number(),
        goodFirstIssue: z.number(),
    }),
    commentDistribution: distributionSchema,
    closeDuration: durationSchema,
    closeDurationByType: z.array(
        z.object({
            type: z.string().nullable(),
            duration: durationSchema,
        }),
    ),
    closeReasons: distributionSchema,
});
export type IssueStats = z.infer<typeof issueStatsSchema>;

export const getRepoIssueStatsDataSchema = z.intersection(
    dashboardPeriodSchema,
    z.object({
        stats: createMetricSchema(issueStatsSchema),
        milestones: createMetricSchema(
            z.array(
                z.object({
                    number: z.number(),
                    title: z.string(),
                    open: z.number(),
                    closed: z.number(),
                    percent: z.number().nullable(),
                }),
            ),
        ),
    }),
);
export type GetRepoIssueStatsData = z.infer<typeof getRepoIssueStatsDataSchema>;

export const pullRequestTotalsSchema = z.object({
    open: z.number(),
    merged: z.number(),
    closedUnmerged: z.number(),
});
export type PullRequestTotals = z.infer<typeof pullRequestTotalsSchema>;

export const pullRequestOverviewSchema = z.object({
    outcomes: z.object({
        merged: z.number(),
        closedUnmerged: z.number(),
        mergedPercent: z.number().nullable(),
    }),
    mergeTime: durationSchema,
    bots: z.object({
        count: z.number(),
        unknown: z.number(),
        total: z.number(),
        percent: z.number().nullable(),
    }),
});
export type PullRequestOverview = z.infer<typeof pullRequestOverviewSchema>;

export const pullRequestSizeStatsSchema = z.object({
    sizes: distributionSchema,
    meanChangedFiles: z.number().nullable(),
    mergeTimeBySize: z.array(
        z.object({
            size: z.string(),
            duration: durationSchema,
        }),
    ),
});
export type PullRequestSizeStats = z.infer<typeof pullRequestSizeStatsSchema>;

export const collaborationSchema = z.object({
    samples: z.number(),
    meanReviews: z.number().nullable(),
    meanComments: z.number().nullable(),
    meanParticipants: z.number().nullable(),
});
export type Collaboration = z.infer<typeof collaborationSchema>;

export const getRepoPullRequestStatsDataSchema = z.intersection(
    dashboardPeriodSchema,
    z.object({
        totals: createMetricSchema(pullRequestTotalsSchema),
        draft: createMetricSchema(
            z.object({
                count: z.number(),
                total: z.number(),
                percent: z.number().nullable(),
            }),
        ),
        overview: createMetricSchema(pullRequestOverviewSchema),
        firstReview: createMetricSchema(durationSchema),
        sizeStats: createMetricSchema(pullRequestSizeStatsSchema),
        collaboration: createMetricSchema(collaborationSchema),
        linkedIssues: createMetricSchema(
            z.object({
                linkedPrs: z.number(),
                totalPrs: z.number(),
                referencedIssues: z.number(),
            }),
        ),
    }),
);
export type GetRepoPullRequestStatsData = z.infer<typeof getRepoPullRequestStatsDataSchema>;
