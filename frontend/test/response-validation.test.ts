import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { ZodError } from "zod";
import {
    useRepoDashboardActivity,
    useRepoDashboardActivitySummary,
    useRepoDashboardActivityBranches,
} from "../app/hooks/api/useRepoDashboardActivity";
import {
    useRepoDashboardCommitStatusOverview,
    useRepoDashboardCommitStatusRecords,
} from "../app/hooks/api/useRepoDashboardCommitStatus";
import {
    useRepoDashboardProjectOverview,
    useRepoDashboardProjectFiles,
    useRepoDashboardProjectBranches,
    useRepoDashboardProjectHistory,
    useRepoDashboardProjectParticipation,
    useRepoDashboardProjectDeployments,
} from "../app/hooks/api/useRepoDashboardProjectStatus";
import {
    useRepoDashboardReadmes,
    useRepoDashboardReadmeContent,
} from "../app/hooks/api/useRepoDashboardReadme";
import { useRepoIssueStats, useRepoPullRequestStats } from "../app/hooks/api/useRepoPrIssueStats";
import { useRepoDashboardPopularIssues } from "../app/hooks/api/useRepoDashboardPopularIssues";
import { useRepoCommunication } from "../app/hooks/api/useRepoCommunication";
import { useUserDevelopStyle } from "../app/hooks/api/useUserDevelopStyle";

vi.mock("@tanstack/react-query", () => ({ useQuery: vi.fn(), useInfiniteQuery: vi.fn() }));

const period = { from: "2026-01-01", to: "2026-12-04" };
const counts = { commit: 0, "pull-request": 0, issue: 0 };
const unavailable = { status: "unavailable", value: null, reason: "No public data" };
const cases = [
    [
        "activity",
        () => useRepoDashboardActivity("owner", "repo"),
        {
            asOf: "2026-12-04",
            window: { firstDate: period.from, lastDate: period.to, timezone: "Asia/Seoul" },
            counts,
            events: [],
            nextCursor: null,
            coverage: { truncatedSources: [], commitDetailsPartial: false },
        },
    ],
    [
        "activity-summary",
        () => useRepoDashboardActivitySummary("owner", "repo"),
        {
            asOf: "2026-12-04",
            window: { firstDate: period.from, lastDate: period.to, timezone: "Asia/Seoul" },
            counts,
            branch: null,
            dailyCommits: [],
            peakDay: null,
            coverage: { truncatedSources: [] },
        },
    ],
    [
        "activity-branches",
        () => useRepoDashboardActivityBranches("owner", "repo"),
        { defaultBranch: null, branches: [], nextCursor: null },
    ],
    [
        "commit-overview",
        () => useRepoDashboardCommitStatusOverview("owner", "repo"),
        {
            asOf: "2026-12-04",
            timezone: "Asia/Seoul",
            branch: null,
            headSha: null,
            basis: { scope: "default_branch_history", includeMerges: true },
            rollingYear: { ...period, effectiveTo: period.to },
            weekly: unavailable,
            yearly: unavailable,
            periods: unavailable,
            codeChange: unavailable,
            timeOfDay: unavailable,
        },
    ],
    [
        "commit-records",
        () => useRepoDashboardCommitStatusRecords("owner", "repo"),
        {
            asOf: "2026-12-04",
            timezone: "Asia/Seoul",
            scope: "all",
            period: null,
            branch: null,
            headSha: null,
            totalCommits: unavailable,
            activeDays: unavailable,
            activeWeeks: unavailable,
            avgCommitsPerActiveWeek: unavailable,
            avgCommitsPerActiveDay: unavailable,
            busiestWeek: unavailable,
            lastCommit: unavailable,
            longestInactiveDays: unavailable,
            longestActiveWeeks: unavailable,
        },
    ],
    [
        "project-overview",
        () => useRepoDashboardProjectOverview("owner", "repo"),
        {
            languages: [],
            totalLanguageBytes: 0,
            diskUsageKb: null,
            issuePrCounts: {
                openIssues: 0,
                closedIssues: 0,
                openPullRequests: 0,
                mergedPullRequests: 0,
            },
        },
    ],
    [
        "project-files",
        () => useRepoDashboardProjectFiles("owner", "repo"),
        {
            fileCount: null,
            fileTypes: [],
            frameworks: [],
            healthScore: { present: 0, total: 0 },
            health: [],
            partial: true,
        },
    ],
    [
        "project-branches",
        () => useRepoDashboardProjectBranches("owner", "repo"),
        { defaultBranch: null, total: 0, active: 0, stale: 0, oldest: [], partial: false },
    ],
    [
        "project-history",
        () => useRepoDashboardProjectHistory("owner", "repo"),
        {
            months: [],
            coverage: { missingFileCountMonths: [], unobservedDiskUsageMonths: [] },
            partial: true,
        },
    ],
    [
        "project-participation",
        () => useRepoDashboardProjectParticipation("owner", "repo"),
        { months: [], latestContributorCount: null, latestContributorMonth: null, partial: true },
    ],
    [
        "project-deployments",
        () => useRepoDashboardProjectDeployments("owner", "repo"),
        {
            attempts: 0,
            successful: 0,
            completed: 0,
            successRatePercent: null,
            attemptsPerWeek: 0,
            medianDurationSeconds: null,
            medianLeadTimeSeconds: null,
            peakHour: null,
            hourBuckets: [],
            partial: false,
        },
    ],
    [
        "readmes",
        () => useRepoDashboardReadmes("owner", "repo"),
        { defaultBranch: null, documents: [] },
    ],
    [
        "readme-content",
        () => useRepoDashboardReadmeContent("owner", "repo", "README.md"),
        {
            path: "README.md",
            markdown: "# Hello",
            htmlUrl: "https://github.com/owner/repo",
            defaultBranch: "main",
        },
    ],
    [
        "issue-stats",
        () => useRepoIssueStats("owner", "repo"),
        {
            asOf: "2026-12-04",
            timezone: "Asia/Seoul",
            period,
            stats: unavailable,
            milestones: unavailable,
        },
    ],
    [
        "pr-stats",
        () => useRepoPullRequestStats("owner", "repo"),
        {
            asOf: "2026-12-04",
            timezone: "Asia/Seoul",
            period,
            totals: unavailable,
            draft: unavailable,
            overview: unavailable,
            firstReview: unavailable,
            sizeStats: unavailable,
            collaboration: unavailable,
            linkedIssues: unavailable,
        },
    ],
    [
        "popular-issues",
        () => useRepoDashboardPopularIssues("owner", "repo"),
        { asOf: "2026-12-04", status: "partial", reason: "No data", issues: null },
    ],
    [
        "communication",
        () => useRepoCommunication("owner", "repo", "contributors"),
        { asOf: "2026-12-04", contributors: unavailable },
    ],
    [
        "develop-style",
        () => useUserDevelopStyle("tester"),
        {
            languages: [],
            otherPercentage: 0,
            topics: [],
            hourly: [],
            weekly: [],
            collaboration: { pullRequests: 0, reviews: 0, externalRepositories: 0 },
            coverage: {
                ...period,
                timezone: "Asia/Seoul",
                events: 0,
                repositories: 0,
                eventsLimited: false,
                repositoriesLimited: false,
                scope: "public",
            },
            workTypes: { status: "unsupported", reason: "Unsupported" },
        },
    ],
] as const;

/**
 * runQuery: 실제 API 훅이 구성한 queryFn을 네트워크 모형으로 실행한다.
 * @param hook 실행할 훅. useQuery 또는 useInfiniteQuery에 옵션을 전달한다.
 * @param body 서버가 반환할 JSON 응답.
 * @param status HTTP 응답 상태. 기본값은 200이다.
 * @returns queryFn이 반환한 검증 데이터 또는 거부된 Promise.
 * @example await runQuery(() => useRepoDashboardReadmes("o", "r"), body);
 * @see frontend/test/response-validation.test.ts
 */
async function runQuery(hook: () => unknown, body: unknown, status = 200) {
    vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status })),
    );
    hook();
    const options = (vi.mocked(useQuery).mock.calls.at(-1)?.[0] ??
        vi.mocked(useInfiniteQuery).mock.calls.at(-1)?.[0]) as unknown as {
        queryFn: (context: { signal: AbortSignal; pageParam: null }) => Promise<unknown>;
    };
    return options.queryFn({ signal: new AbortController().signal, pageParam: null });
}

beforeEach(() => vi.clearAllMocks());
afterEach(() => vi.unstubAllGlobals());

describe.each(cases)("%s 응답 검증", (_name, hook, data) => {
    it("정상 응답과 nullable·partial 상태를 그대로 반환한다", async () => {
        await expect(runQuery(hook, { success: true, status: 200, data })).resolves.toEqual(data);
    });
    it("누락되거나 잘못된 데이터는 캐시에 반환하지 않는다", async () => {
        await expect(
            runQuery(hook, { success: true, status: 200, data: { invalid: true } }),
        ).rejects.toBeInstanceOf(ZodError);
    });
    it.each([undefined, "200", 500])("공통 응답 status는 검증하지 않는다: %s", async (status) => {
        await expect(runQuery(hook, { success: true, status, data })).resolves.toEqual(data);
    });
    it("서버가 실패로 반환한 응답은 기존처럼 오류 처리한다", async () => {
        await expect(runQuery(hook, { success: false, status: 200, data })).rejects.toThrow();
    });
});

it("Communication의 HTTP 429 상태를 보존하여 기존 재시도 정책을 유지한다", async () => {
    await expect(
        runQuery(() => useRepoCommunication("owner", "repo", "contributors"), {}, 429),
    ).rejects.toMatchObject({ status: 429 });
});

it("PR/Issue의 서버 오류 설명을 유지한다", async () => {
    await expect(
        runQuery(() => useRepoIssueStats("owner", "repo"), { detail: "Rate limited" }, 429),
    ).rejects.toThrow("Rate limited");
});
