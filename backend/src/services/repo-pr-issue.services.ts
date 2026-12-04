import GithubRepoPrIssueClient, {
    repoPrIssueCollectionLimitMs,
} from "../client/repo-pr-issue.client";
import RepoCommitStatusProcessors from "../processors/repo-commit-status.processors";
import type {
    DashboardPeriod,
    GetRepoIssueStatsData,
    GetRepoPullRequestStatsData,
    Metric,
} from "../types/controllers/repo-pr-issue";
import { issueStats, percent } from "../utils/repo-pr-issue";
import RepoPullRequestCollection from "./repo-pull-request.collection";
import RepoPrIssueProcessors from "../processors/repo-pr-issue.processors";

class RepoPrIssueServices {
    /**
     * forRepository: Creates a request-local session without mutating the shared instance.
     * @param owner Request owner; captured only by this session.
     * @param repo Request repo; captured only by this session.
     * @param timezone Request timezone; captured only by this session.
     * @param token Request token; captured only by this session.
     * @param publicOnly Request publicOnly; captured only by this session.
     * @returns Methods bound to this request and its original collection deadline.
     * @example instance.forRepository(owner, repo, timezone, token, publicOnly)
     * @see src/test/layer-request-isolation.test.ts
     */
    public forRepository(
        owner: string,
        repo: string,
        timezone: string,
        token?: string,
        publicOnly = false,
    ) {
        const deadline = Date.now() + repoPrIssueCollectionLimitMs;
        const client: ReturnType<typeof GithubRepoPrIssueClient.forRepository> =
            GithubRepoPrIssueClient.forRepository(owner, repo, token);
        const asOf = new Date().toISOString();
        const today = RepoCommitStatusProcessors.localParts(asOf, timezone).date;
        const { from, to } = RepoCommitStatusProcessors.daysPeriod(today, 28, timezone);
        const basis: DashboardPeriod = { asOf, timezone, period: { from, to } };

        function completeMetric<T>(value: T): Metric<T> {
            return { status: "complete", value };
        }

        function partialMetric<T>(reason = "모든 페이지를 수집하지 못했습니다."): Metric<T> {
            return { status: "partial", value: null, reason };
        }

        function unavailableMetric<T>(reason: string): Metric<T> {
            return { status: "unavailable", value: null, reason };
        }

        async function issues(): Promise<GetRepoIssueStatsData> {
            if (publicOnly) await client.verifyPublicRepository();
            const [issues, milestones] = await Promise.all([
                client.issueStatsPages(),
                getMilestones().catch(() =>
                    unavailableMetric<NonNullable<GetRepoIssueStatsData["milestones"]["value"]>>(
                        "마일스톤을 조회할 수 없습니다.",
                    ),
                ),
            ]);
            return {
                ...basis,
                stats: issues.complete
                    ? completeMetric(issueStats(issues.items, basis))
                    : partialMetric(),
                milestones,
            };
        }

        async function getMilestones(): Promise<GetRepoIssueStatsData["milestones"]> {
            const { complete, items } = await client.milestones();
            if (!complete) return partialMetric();
            const chosen = RepoPrIssueProcessors.chooseMilestones(items);
            const rows = await Promise.allSettled(
                chosen.map(async (item) => {
                    const source = await client.issues(item.number);
                    if (!source.complete) return null;
                    return RepoPrIssueProcessors.summarizeMilestone(item, source.items);
                }),
            );
            const known = rows.flatMap((row) =>
                row.status === "fulfilled" && row.value ? [row.value] : [],
            );
            return known.length === chosen.length ? completeMetric(known) : partialMetric();
        }

        async function pullRequests(): Promise<GetRepoPullRequestStatsData> {
            if (publicOnly) await client.verifyPublicRepository();
            const { from } = basis.period;
            const fromTime = Date.parse(from);

            // 최근 표본과 현재 열린 PR을 별도로 수집해 전체 이력을 훑느라 최근 분석이 지연되지 않게 합니다.
            const recent = token ? client.pulls("all", fromTime) : client.pulls();
            const opened = token ? client.pulls("open") : recent;
            const total = token
                ? client.pullTotals()
                : recent.then(({ items, complete }) => {
                      if (!complete) return null;
                      const merged = items.filter((pull) => pull.merged_at).length;
                      return {
                          open: items.filter((pull) => pull.state === "open").length,
                          merged,
                          closedUnmerged:
                              items.filter((pull) => pull.state === "closed").length - merged,
                      };
                  });

            const [recentResult, openResult, totalResult] = await Promise.allSettled([
                recent,
                opened,
                total,
            ]);
            if (recentResult.status === "rejected") throw recentResult.reason;
            const { items, complete } = recentResult.value;
            const open =
                openResult.status === "fulfilled" && openResult.value.complete
                    ? openResult.value.items.filter((pull) => pull.state === "open")
                    : null;
            const draftCount = open?.filter((pull) => pull.draft).length ?? 0;
            const cohort = RepoPrIssueProcessors.collectCohort(items, basis.period);
            const cohortComplete =
                complete || items.some((pull) => Date.parse(pull.created_at) < fromTime);
            const stats: GetRepoPullRequestStatsData = {
                ...basis,
                totals:
                    totalResult.status === "fulfilled" && totalResult.value
                        ? completeMetric(totalResult.value)
                        : partialMetric(),
                draft: open
                    ? completeMetric({
                          count: draftCount,
                          total: open.length,
                          percent: percent(draftCount, open.length),
                      })
                    : partialMetric(),
                overview: cohortComplete
                    ? completeMetric(RepoPrIssueProcessors.summarizePullOverview(cohort))
                    : partialMetric(),
                firstReview: partialMetric(),
                sizeStats: partialMetric(),
                collaboration: partialMetric(),
                linkedIssues: token
                    ? partialMetric()
                    : unavailableMetric("Issue 연결은 GitHub 인증 후 조회할 수 있습니다."),
            };
            if (!cohortComplete) return stats;

            const details = await RepoPullRequestCollection.collectPullDetails(
                client,
                cohort,
                deadline,
            );
            if (details.length !== cohort.length) return stats;
            return { ...stats, ...RepoPrIssueProcessors.summarizePullDetails(details, stats) };
        }
        return { issues, pullRequests };
    }
}
const instance = new RepoPrIssueServices();
export default instance;
