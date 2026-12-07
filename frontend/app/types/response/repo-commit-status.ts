import { z } from "zod";
import { createNullableMetricSchema } from "~/utils/common/response-schema";

/** 기본 브랜치 커밋 현황 API의 기간과 수집 상태입니다. */
export const commitStatusPeriodSchema = z.object({
    from: z.string(),
    to: z.string(),
    effectiveTo: z.string(),
});
export type CommitStatusPeriod = z.infer<typeof commitStatusPeriodSchema>;

export const commitStatusMetricSchema = createNullableMetricSchema(z.unknown());
export type CommitStatusMetric<T> = z.infer<
    ReturnType<typeof createNullableMetricSchema<z.ZodType<T>>>
>;

export const commitStatusWeekSchema = z.object({
    from: z.string(),
    to: z.string(),
    count: z.number(),
});
export type CommitStatusWeek = z.infer<typeof commitStatusWeekSchema>;

export const commitStatusCodeWeekSchema = z.intersection(
    commitStatusWeekSchema,
    z.object({
        additions: z.number(),
        deletions: z.number(),
        net: z.number(),
    }),
);
export type CommitStatusCodeWeek = z.infer<typeof commitStatusCodeWeekSchema>;

/** 커밋 현황 개요 응답입니다. */
export const repoCommitStatusOverviewDtoSchema = z.object({
    asOf: z.string(),
    timezone: z.string(),
    branch: z.string().nullable(),
    headSha: z.string().nullable(),
    basis: z.object({
        scope: z.literal("default_branch_history"),
        includeMerges: z.literal(true),
    }),
    rollingYear: commitStatusPeriodSchema,
    weekly: createNullableMetricSchema(
        z.object({
            period: commitStatusPeriodSchema,
            points: z.array(commitStatusWeekSchema),
        }),
    ),
    yearly: createNullableMetricSchema(
        z.object({
            period: commitStatusPeriodSchema,
            count: z.number(),
            previousPeriod: commitStatusPeriodSchema,
            previousCount: z.number(),
            changePercent: z.number().nullable(),
        }),
    ),
    periods: createNullableMetricSchema(
        z.array(
            z.object({
                days: z.union([z.literal(7), z.literal(30), z.literal(90)]),
                period: commitStatusPeriodSchema,
                count: z.number(),
                previousPeriod: commitStatusPeriodSchema,
                previousCount: z.number(),
                changePercent: z.number().nullable(),
            }),
        ),
    ),
    codeChange: createNullableMetricSchema(
        z.object({
            period: commitStatusPeriodSchema,
            granularity: z.literal("week"),
            points: z.array(commitStatusCodeWeekSchema),
            additions: z.number(),
            deletions: z.number(),
            net: z.number(),
            additionsPercent: z.number().nullable(),
            deletionsPercent: z.number().nullable(),
        }),
    ),
    timeOfDay: createNullableMetricSchema(
        z.object({
            period: commitStatusPeriodSchema,
            buckets: z.array(
                z.object({
                    startHour: z.union([
                        z.literal(0),
                        z.literal(4),
                        z.literal(8),
                        z.literal(12),
                        z.literal(16),
                        z.literal(20),
                    ]),
                    count: z.number(),
                }),
            ),
            peakStartHour: z.number().nullable(),
            middayPercent: z.number().nullable(),
        }),
    ),
});
export type RepoCommitStatusOverviewDto = z.infer<typeof repoCommitStatusOverviewDtoSchema>;

/** 커밋 전적 응답입니다. */
export const repoCommitStatusRecordsDtoSchema = z.object({
    asOf: z.string(),
    timezone: z.string(),
    scope: z.union([z.literal("rolling_year"), z.literal("all")]),
    period: z.union([commitStatusPeriodSchema, z.null()]),
    branch: z.string().nullable(),
    headSha: z.string().nullable(),
    totalCommits: createNullableMetricSchema(z.number()),
    activeDays: createNullableMetricSchema(
        z.object({
            count: z.number(),
            totalDays: z.number(),
            percentage: z.number().nullable(),
        }),
    ),
    activeWeeks: createNullableMetricSchema(z.number()),
    avgCommitsPerActiveWeek: createNullableMetricSchema(z.number()),
    avgCommitsPerActiveDay: createNullableMetricSchema(z.number()),
    busiestWeek: createNullableMetricSchema(z.union([commitStatusWeekSchema, z.null()])),
    lastCommit: createNullableMetricSchema(
        z.union([
            z.object({
                sha: z.string(),
                committedAt: z.string(),
            }),
            z.null(),
        ]),
    ),
    longestInactiveDays: createNullableMetricSchema(
        z.union([
            z.object({
                days: z.number(),
                from: z.string(),
                to: z.string(),
            }),
            z.null(),
        ]),
    ),
    longestActiveWeeks: createNullableMetricSchema(
        z.object({
            weeks: z.number(),
            ongoing: z.boolean(),
        }),
    ),
});
export type RepoCommitStatusRecordsDto = z.infer<typeof repoCommitStatusRecordsDtoSchema>;
