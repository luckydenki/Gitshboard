import { z } from "zod";
import type { CommitStats, LanguageStat } from "../../utils/stat";
import type { GithubCommitActivity } from "../../types/contribution";

const countSchema = z.number().int().nonnegative();
const percentSchema = z.number().min(0).max(100);
const dateSchema = z.iso.date();

/** 언어별 가공 통계. 크기는 0 이상 정수, 비율은 0~100으로 검증합니다. */
export const languageStatsCacheSchema = z.array(
    z.object({
        name: z.string(),
        percent: percentSchema,
        size: countSchema,
        color: z.string(),
    }),
) satisfies z.ZodType<LanguageStat[]>;

/** 커밋 시간 통계. 시간대 4개·요일 7개와 0~23시의 피크 시간을 검증합니다. */
export const commitStatsCacheSchema = z.object({
    total: countSchema,
    peakHour: z.number().int().min(0).max(23),
    weekendPercent: percentSchema,
    timeBuckets: z
        .array(z.object({ label: z.string(), count: countSchema, percent: percentSchema }))
        .length(4),
    weekdays: z
        .array(z.object({ label: z.string(), count: countSchema, heightPercent: percentSchema }))
        .length(7),
}) satisfies z.ZodType<CommitStats>;

/** 저장소별 실제 YYYY-MM-DD 날짜와 날짜·개수 배열의 길이를 검증합니다. */
const repositoryActivitySchema = z
    .object({
        repositoryName: z.string(),
        occuredAt: z.array(dateSchema),
        commitCount: z.array(countSchema),
    })
    .refine((value) => value.occuredAt.length === value.commitCount.length, {
        path: ["commitCount"],
        message: "날짜 배열과 커밋 개수 배열의 길이가 같아야 합니다.",
    });

/** 가공된 기여도 통계를 검증합니다. 총 기여도와 조회 대상 저장소의 합계는 다를 수 있습니다. */
export const githubCommitActivityCacheSchema = z
    .object({
        total: countSchema,
        results: z.array(repositoryActivitySchema),
        commitOccuredAt: z.array(dateSchema),
        commitCounts: z.array(countSchema),
    })
    .refine((value) => value.commitOccuredAt.length === value.commitCounts.length, {
        path: ["commitCounts"],
        message: "날짜 배열과 커밋 개수 배열의 길이가 같아야 합니다.",
    }) satisfies z.ZodType<GithubCommitActivity>;

/** 월별 용량의 원본 숫자 문자열. 빈 문자열·NaN·Infinity·음수는 거절합니다. */
export const diskUsageCacheSchema = z
    .string()
    .trim()
    .min(1)
    .pipe(z.coerce.number<string>().nonnegative());
