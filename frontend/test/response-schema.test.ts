import { describe, expect, expectTypeOf, it } from "vitest";
import { z } from "zod";
import {
    createMetricSchema,
    createNullableMetricSchema,
} from "../app/utils/common/response-schema";
import { repoActivityEventSchema } from "../app/types/response/repo-activity";
import {
    repoProjectFilesDtoSchema,
    repoProjectOverviewDtoSchema,
} from "../app/types/response/repo-project-status";
import {
    commitStatusWeekSchema,
    type CommitStatusMetric,
} from "../app/types/response/repo-commit-status";
import {
    getRepoCommunicationDataSchema,
    type CommunicationMetric,
} from "../app/types/response/repo-communication";
import { repoPopularIssuesDtoSchema } from "../app/types/response/repo-popular-issues";
import { getRepoReadmeContentDtoSchema } from "../app/types/response/repo-readme";
import { userDevelopStyleSchema } from "../app/types/response/user-develop-style";
import { durationSchema, type Metric } from "../app/types/response/repo-pr-issue";

describe("제네릭 집계 검증", () => {
    it("PR·Issue의 complete·partial·unavailable 관계와 중첩 값을 검사한다", () => {
        const schema = createMetricSchema(durationSchema);
        expect(
            schema.parse({
                status: "complete",
                value: { samples: 0, medianSeconds: null, p90Seconds: null },
            }),
        ).toEqual({
            status: "complete",
            value: { samples: 0, medianSeconds: null, p90Seconds: null },
        });
        for (const status of ["partial", "unavailable"]) {
            expect(schema.safeParse({ status, value: null, reason: "No data" }).success).toBe(true);
            expect(schema.safeParse({ status, value: null }).success).toBe(false);
            expect(
                schema.safeParse({
                    status,
                    value: { samples: 0, medianSeconds: null, p90Seconds: null },
                    reason: "No data",
                }).success,
            ).toBe(false);
        }
        expect(
            schema.safeParse({
                status: "complete",
                value: { samples: "0", medianSeconds: null, p90Seconds: null },
            }).success,
        ).toBe(false);
        expect(schema.safeParse({ status: "complete", value: null }).success).toBe(false);
    });

    it("커밋·Communication의 기존 nullable 계약과 구체적인 값 스키마를 유지한다", () => {
        const schema = createNullableMetricSchema(z.array(commitStatusWeekSchema));
        expect(schema.safeParse({ status: "partial", value: null }).success).toBe(true);
        expect(schema.safeParse({ status: "complete", value: [] }).success).toBe(true);
        expect(
            schema.safeParse({
                status: "complete",
                value: [{ from: "2026-01-01", to: "2026-01-07", count: "10" }],
            }).success,
        ).toBe(false);
        expectTypeOf<CommitStatusMetric<number>["value"]>().toEqualTypeOf<number | null>();
        expectTypeOf<CommunicationMetric<number>["value"]>().toEqualTypeOf<number | null>();
        expectTypeOf<
            Extract<Metric<number>, { status: "complete" }>["value"]
        >().toEqualTypeOf<number>();
    });
});

describe("API별 중첩 응답 계약", () => {
    const baseEvent = {
        id: "event",
        title: "Update",
        url: "https://github.com/o/r",
        actor: null,
        reference: "main",
        occurredAt: "2026-12-04",
    };
    it.each([
        { ...baseEvent, type: "commit", action: "committed", sha: "abc", changedFiles: null },
        {
            ...baseEvent,
            type: "pull-request",
            action: "merged",
            baseBranch: "main",
            reviewCount: null,
            checkState: null,
            draft: false,
        },
        { ...baseEvent, type: "issue", action: "closed", labels: [], closeReason: null },
    ])("활동 종류별 필드를 검사한다: $type", (event) => {
        expect(repoActivityEventSchema.parse(event)).toEqual(event);
        expect(repoActivityEventSchema.safeParse({ ...event, action: "invalid" }).success).toBe(
            false,
        );
        expect(repoActivityEventSchema.safeParse({ ...event, actor: 7 }).success).toBe(false);
    });

    it("프로젝트 파일 분류 enum과 언어 통계의 숫자 타입을 검사한다", () => {
        expect(
            repoProjectFilesDtoSchema.shape.fileTypes.safeParse([
                { type: "unknown", count: 0, sharePercent: null },
            ]).success,
        ).toBe(false);
        expect(
            repoProjectOverviewDtoSchema.shape.languages.safeParse([
                { name: "TypeScript", bytes: "10", sharePercent: null },
            ]).success,
        ).toBe(false);
    });

    it("Communication의 기여자 목록까지 검사한다", () => {
        const data = {
            asOf: "2026-12-04",
            contributors: {
                status: "complete",
                value: {
                    period: { from: "2026-01-01", to: "2026-12-04" },
                    totalEntries: 1,
                    top: [
                        { login: "tester", avatarUrl: "", url: "", commits: 1, sharePercent: null },
                    ],
                },
            },
        };
        expect(getRepoCommunicationDataSchema.parse(data)).toEqual(data);
        const invalid = {
            ...data,
            contributors: {
                ...data.contributors,
                value: {
                    ...data.contributors.value,
                    top: [{ ...data.contributors.value.top[0], commits: "1" }],
                },
            },
        };
        expect(getRepoCommunicationDataSchema.safeParse(invalid).success).toBe(false);
    });

    it("인기 Issue의 반응별 숫자 값을 검사한다", () => {
        expect(
            repoPopularIssuesDtoSchema.safeParse({
                asOf: "2026-12-04",
                status: "complete",
                reason: null,
                issues: [
                    {
                        number: 1,
                        title: "Issue",
                        url: "",
                        comments: 0,
                        reactions: 1,
                        reactionCounts: { THUMBS_UP: "1" },
                        lastActivityAt: "2026-12-04",
                        score: 1,
                    },
                ],
            }).success,
        ).toBe(false);
    });

    it("README 본문과 사용자 개발 성향의 고정 상태를 검사한다", () => {
        expect(
            getRepoReadmeContentDtoSchema.safeParse({
                path: "README.md",
                markdown: null,
                htmlUrl: "",
                defaultBranch: "main",
            }).success,
        ).toBe(false);
        expect(
            userDevelopStyleSchema.shape.workTypes.safeParse({
                status: "supported",
                reason: "Unsupported",
            }).success,
        ).toBe(false);
        expect(
            userDevelopStyleSchema.shape.languages.safeParse([
                { language: "TypeScript", percentage: "70", color: "#000000" },
            ]).success,
        ).toBe(false);
    });
});
