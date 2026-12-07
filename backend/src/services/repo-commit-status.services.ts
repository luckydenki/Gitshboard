import githubRepoCommitStatusClient from "../client/repo-commit-status.client";
import RepoCommitStatusProcessors, {
    type CommitStatusCommit,
} from "../processors/repo-commit-status.processors";
import { RepoSnapshot, SnapshotCursorFirst, SnapshotNormal } from "../temp/RepoSnapshotFetch";
import type {
    CommitStatusMetric,
    CommitStatusPeriod,
    GetRepoCommitStatusOverviewData,
    GetRepoCommitStatusRecordsData,
} from "../types/controllers/repo-commit-status";
import CommonError from "../utils/common-error";

const MAX_PAGES = 50;
type Request = {
    owner: string;
    repo: string;
    timezone: string;
    scope?: "rolling_year" | "all";
    token?: string;
};
export type Snapshot = {
    asOf: string;
    timezone: string;
    today: string;
    branch: string | null;
    headSha: string | null;
    commits: CommitStatusCommit[];
    complete: boolean;
};

/** 기본 브랜치의 커밋 현황을 API 응답 데이터로 집계합니다. */
class RepoCommitStatusServices {
    private metric<T>(value: T, complete: boolean): CommitStatusMetric<T> {
        return complete
            ? { status: "complete", value }
            : {
                  status: "partial",
                  value: null,
                  reason: "GitHub 커밋 이력이 페이지 한도를 넘어 집계가 완료되지 않았습니다.",
              };
    }

    private async snapshot(
        input: Request,
        since: string | undefined,
        until: string,
        asOf: string,
        today: string,
        timezone: string,
        log: string,
    ): Promise<Snapshot> {
        const commits: CommitStatusCommit[] = [];
        let after: string | null = null;
        let branch: string | null = null;
        let headSha: string | null = null;
        let complete = false;
        let missingNode = false;

        const start = performance.now();

        const params = {
            owner: input.owner,
            name: input.repo,
            asOf,
            until,
            since,
            timezone,
            today,
        };

        //TODO : N+1 문제 해결 필요
        const result = await SnapshotNormal(input.token, MAX_PAGES, params);

        //const result = await SnapshotCursorFirst(input.token, MAX_PAGES, params);

        console.log(`${log} execution time :`, performance.now() - start);

        return result;
    }

    /** 최근 완료된 1년의 그래프와 기간 비교를 반환합니다. */
    public async getOverview(input: Request): Promise<GetRepoCommitStatusOverviewData> {
        const { timezone } = input;
        const asOf = new Date().toISOString();
        const today = RepoCommitStatusProcessors.localParts(asOf, timezone).date;
        const rollingYear = RepoCommitStatusProcessors.yearPeriod(today, timezone);
        const yearStartDate = RepoCommitStatusProcessors.localParts(
            rollingYear.from,
            timezone,
        ).date;
        const previousStartDate = RepoCommitStatusProcessors.previousYear(yearStartDate);
        const previousPeriod: CommitStatusPeriod = {
            from: RepoCommitStatusProcessors.midnight(previousStartDate, timezone),
            to: rollingYear.from,
            effectiveTo: rollingYear.from,
        };
        const weeklyFromDate = RepoCommitStatusProcessors.monday(yearStartDate);
        const collectionFrom = RepoCommitStatusProcessors.midnight(
            previousStartDate < weeklyFromDate ? previousStartDate : weeklyFromDate,
            timezone,
        );
        const snapshot = await this.snapshot(
            input,
            collectionFrom,
            rollingYear.to,
            asOf,
            today,
            timezone,
            "getOverview",
        );

        const start = process.hrtime.bigint();
        const { commits, complete } = snapshot;
        const yearCommits = RepoCommitStatusProcessors.within(commits, rollingYear);
        const previousYearCommits = RepoCommitStatusProcessors.within(commits, previousPeriod);
        const weeklyPoints = RepoCommitStatusProcessors.weeks(
            commits,
            weeklyFromDate,
            today,
            timezone,
        );
        const codePoints = weeklyPoints.map(({ from, to, count, additions, deletions, net }) => ({
            from,
            to,
            count,
            additions,
            deletions,
            net,
        }));
        const additions = codePoints.reduce((sum, point) => sum + point.additions, 0);
        const deletions = codePoints.reduce((sum, point) => sum + point.deletions, 0);
        const weeklyPeriod = {
            from: RepoCommitStatusProcessors.midnight(weeklyFromDate, timezone),
            to: rollingYear.to,
            effectiveTo: rollingYear.to,
        };
        const periodCounts = ([7, 30, 90] as const).map((days) => {
            const period = RepoCommitStatusProcessors.daysPeriod(today, days, timezone);
            const previousPeriod: CommitStatusPeriod = {
                from: RepoCommitStatusProcessors.midnight(
                    RepoCommitStatusProcessors.moveDate(today, -2 * days),
                    timezone,
                ),
                to: period.from,
                effectiveTo: period.from,
            };
            const count = RepoCommitStatusProcessors.within(commits, period).length;
            const previousCount = RepoCommitStatusProcessors.within(commits, previousPeriod).length;
            return {
                days,
                period,
                count,
                previousPeriod,
                previousCount,
                changePercent: RepoCommitStatusProcessors.growth(count, previousCount),
            };
        });
        const timePeriod = RepoCommitStatusProcessors.daysPeriod(today, 90, timezone);
        const timeCommits = RepoCommitStatusProcessors.within(commits, timePeriod);
        const buckets = ([0, 4, 8, 12, 16, 20] as const).map((startHour) => ({
            startHour,
            count: 0,
        }));
        for (const commit of timeCommits) {
            const hour = RepoCommitStatusProcessors.localParts(commit.committedAt, timezone).hour;
            buckets[Math.floor(hour / 4)].count++;
        }
        const peak = buckets.reduce((best, item) => (item.count > best.count ? item : best));
        const midday = buckets
            .filter((item) => item.startHour >= 12 && item.startHour < 20)
            .reduce((sum, item) => sum + item.count, 0);

        const elapsed = process.hrtime.bigint() - start;
        //console.log(`[getOverview]  ${Number(elapsed) / 1e6}ms`);

        return {
            asOf,
            timezone,
            branch: snapshot.branch,
            headSha: snapshot.headSha,
            basis: { scope: "default_branch_history", includeMerges: true },
            rollingYear,
            weekly: this.metric(
                {
                    period: weeklyPeriod,
                    points: weeklyPoints.map(({ from, to, count }) => ({ from, to, count })),
                },
                complete,
            ),
            yearly: this.metric(
                {
                    period: rollingYear,
                    count: yearCommits.length,
                    previousPeriod,
                    previousCount: previousYearCommits.length,
                    changePercent: RepoCommitStatusProcessors.growth(
                        yearCommits.length,
                        previousYearCommits.length,
                    ),
                },
                complete,
            ),
            periods: this.metric(periodCounts, complete),
            codeChange: this.metric(
                {
                    period: weeklyPeriod,
                    granularity: "week",
                    points: codePoints,
                    additions,
                    deletions,
                    net: additions - deletions,
                    additionsPercent:
                        additions + deletions ? (additions * 100) / (additions + deletions) : null,
                    deletionsPercent:
                        additions + deletions ? (deletions * 100) / (additions + deletions) : null,
                },
                complete,
            ),
            timeOfDay: this.metric(
                {
                    period: timePeriod,
                    buckets,
                    peakStartHour: peak.count ? peak.startHour : null,
                    middayPercent: timeCommits.length ? (midday * 100) / timeCommits.length : null,
                },
                complete,
            ),
        };
    }

    /** 최근 완료된 1년 또는 명시적 전체 기간의 전적을 반환합니다. */
    public async getRecords(
        input: Request & { scope: "rolling_year" | "all" },
    ): Promise<GetRepoCommitStatusRecordsData> {
        const { timezone, scope } = input;
        const asOf = new Date().toISOString();
        const today = RepoCommitStatusProcessors.localParts(asOf, timezone).date;
        const period =
            scope === "all" ? null : RepoCommitStatusProcessors.yearPeriod(today, timezone);
        const snapshot = await this.snapshot(
            input,
            period?.from,
            RepoCommitStatusProcessors.midnight(today, timezone),
            asOf,
            today,
            timezone,
            "getRecords",
        );

        const start = process.hrtime.bigint();
        const { commits, complete } = snapshot;
        const selected = period
            ? RepoCommitStatusProcessors.within(commits, period)
            : commits.filter(
                  (commit) =>
                      Date.parse(commit.committedAt) <
                      Date.parse(RepoCommitStatusProcessors.midnight(today, timezone)),
              );
        const fromDate = period
            ? RepoCommitStatusProcessors.localParts(period.from, timezone).date
            : selected.length
              ? RepoCommitStatusProcessors.localParts(
                    selected.reduce((oldest, item) =>
                        Date.parse(item.committedAt) < Date.parse(oldest.committedAt)
                            ? item
                            : oldest,
                    ).committedAt,
                    timezone,
                ).date
              : today;
        const points = RepoCommitStatusProcessors.weeks(selected, fromDate, today, timezone);
        const dates = new Map<string, number>();
        for (const commit of selected) {
            const date = RepoCommitStatusProcessors.localParts(commit.committedAt, timezone).date;
            dates.set(date, (dates.get(date) ?? 0) + 1);
        }
        const activeWeeks = points.filter((point) => point.count > 0);
        const busiest = activeWeeks.reduce<(typeof points)[number] | null>(
            (best, point) => (!best || point.count > best.count ? point : best),
            null,
        );
        const latest = selected.reduce<CommitStatusCommit | null>(
            (best, item) =>
                !best || Date.parse(item.committedAt) > Date.parse(best.committedAt) ? item : best,
            null,
        );
        const totalDays = Math.max(
            0,
            Math.round(
                (Date.parse(`${today}T00:00:00Z`) - Date.parse(`${fromDate}T00:00:00Z`)) /
                    86_400_000,
            ),
        );
        let gap = 0;
        let longestGap: { days: number; from: string; to: string } | null = null;
        let gapStart = fromDate;
        for (
            let date = fromDate;
            date < today;
            date = RepoCommitStatusProcessors.moveDate(date, 1)
        ) {
            if (dates.has(date)) {
                gap = 0;
                gapStart = RepoCommitStatusProcessors.moveDate(date, 1);
                continue;
            }
            gap++;
            if (!longestGap || gap > longestGap.days) {
                longestGap = {
                    days: gap,
                    from: gapStart,
                    to: RepoCommitStatusProcessors.moveDate(date, 1),
                };
            }
        }
        const elapsed = process.hrtime.bigint() - start;
        //console.log(`[getRecords]  ${Number(elapsed) / 1e6}ms`);
        return {
            asOf,
            timezone,
            scope,
            period,
            branch: snapshot.branch,
            headSha: snapshot.headSha,
            totalCommits: this.metric(selected.length, complete),
            activeDays: this.metric(
                {
                    count: dates.size,
                    totalDays,
                    percentage: totalDays ? (dates.size * 100) / totalDays : null,
                },
                complete,
            ),
            activeWeeks: this.metric(activeWeeks.length, complete),
            avgCommitsPerActiveWeek: this.metric(
                activeWeeks.length ? selected.length / activeWeeks.length : 0,
                complete,
            ),
            avgCommitsPerActiveDay: this.metric(
                dates.size ? selected.length / dates.size : 0,
                complete,
            ),
            busiestWeek: this.metric(
                busiest ? { from: busiest.from, to: busiest.to, count: busiest.count } : null,
                complete,
            ),
            lastCommit: this.metric(
                latest ? { sha: latest.sha, committedAt: latest.committedAt } : null,
                complete,
            ),
            longestInactiveDays: this.metric(longestGap, complete),
            longestActiveWeeks: this.metric(
                RepoCommitStatusProcessors.activeWeekStreak(points),
                complete,
            ),
        };
    }
}

export default new RepoCommitStatusServices();
