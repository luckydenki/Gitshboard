import { z } from "zod";
import { createNullableMetricSchema } from "~/utils/common/response-schema";

/** Communication 집계 응답: complete만 실제 값을 가지며 나머지는 null이다. */
export const communicationMetricSchema = createNullableMetricSchema(z.unknown());
export type CommunicationMetric<T> = z.infer<
    ReturnType<typeof createNullableMetricSchema<z.ZodType<T>>>
>;

export const communicationContributorSchema = z.object({
    login: z.string(),
    avatarUrl: z.string(),
    url: z.string(),
    commits: z.number(),
    sharePercent: z.number().nullable(),
});
export type CommunicationContributor = z.infer<typeof communicationContributorSchema>;

export const communicationDiscussionSchema = z.object({
    number: z.number(),
    title: z.string(),
    url: z.string(),
    categoryName: z.string(),
    topLevelCommentCount: z.number(),
    upvoteCount: z.number(),
    recentActivity: z.number(),
    uniqueCommenterCount: z.number(),
    score: z.number(),
    elapsedDays: z.number(),
});
export type CommunicationDiscussion = z.infer<typeof communicationDiscussionSchema>;

export const getRepoCommunicationDataSchema = z.object({
    asOf: z.string(),
    contributors: createNullableMetricSchema(
        z.object({
            period: z.object({
                from: z.string(),
                to: z.string(),
            }),
            totalEntries: z.number(),
            top: z.array(communicationContributorSchema),
        }),
    ).optional(),
    openIssues: createNullableMetricSchema(
        z.object({
            total: z.number(),
            goodFirstIssueCount: z.number(),
            helpWantedCount: z.number(),
            assignedPercent: z.number().nullable(),
        }),
    ).optional(),
    distribution: createNullableMetricSchema(
        z.object({
            total: z.number(),
            categories: z.array(
                z.object({
                    id: z.string(),
                    name: z.string(),
                    count: z.number(),
                    percent: z.number().nullable(),
                }),
            ),
        }),
    ).optional(),
    responses: createNullableMetricSchema(
        z.object({
            answerableCount: z.number(),
            answeredCount: z.number(),
            answeredPercent: z.number().nullable(),
        }),
    ).optional(),
    popular: createNullableMetricSchema(z.array(communicationDiscussionSchema)).optional(),
    releases: createNullableMetricSchema(
        z.object({
            count: z.number(),
            monthlyAverage: z.number(),
            months: z.literal(6),
            includePrereleases: z.literal(true),
            period: z.object({
                from: z.string(),
                to: z.string(),
            }),
        }),
    ).optional(),
});
export type GetRepoCommunicationData = z.infer<typeof getRepoCommunicationDataSchema>;
