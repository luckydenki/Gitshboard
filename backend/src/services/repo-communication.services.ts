import RepoCommunicationCollection from "./repo-communication.collection";
import RepoCommunicationProcessors from "../processors/repo-communication.processors";
import GithubRepoCommunicationClient from "../client/repo-communication.client";
import type {
    CommunicationMetric,
    GetRepoCommunicationData,
    CommunicationDiscussion,
} from "../types/controllers/repo-communication";
import {
    activityStats,
    releaseStats,
    recentContributorPeriod,
    recentContributorStats,
} from "../utils/repo-communication";
import CommonError from "../utils/common-error";
class RepoCommunicationServices {
    /**
     * forRepository: Creates a request-local session without mutating the shared instance.
     * @param owner Request owner; captured only by this session.
     * @param repo Request repo; captured only by this session.
     * @param token Request token; captured only by this session.
     * @param publicOnly Request publicOnly; captured only by this session.
     * @returns Methods bound to this request and its original collection deadline.
     * @example instance.forRepository(owner, repo, token, publicOnly)
     * @see src/test/layer-request-isolation.test.ts
     */
    public forRepository(owner: string, repo: string, token?: string, publicOnly = false) {
        const asOf = new Date().toISOString();
        const deadline = Date.now() + 40000;
        const client: ReturnType<typeof GithubRepoCommunicationClient.forRepository> =
            GithubRepoCommunicationClient.forRepository(owner, repo, token);

        function completeMetric<T>(value: T): CommunicationMetric<T> {
            return { status: "complete", value };
        }

        function partialMetric<T>(): CommunicationMetric<T> {
            return { status: "partial", value: null, reason: "collection_limit" };
        }

        async function restPages<T>(
            fetch: (page: number) => Promise<{ data: T[]; headers: { link?: string } }>,
        ) {
            const items: T[] = [];
            for (let page = 1; page <= 60 && Date.now() < deadline; page++) {
                const r = await fetch(page);
                items.push(...(r.data ?? []));
                if (!r.headers.link?.includes('rel="next"')) return { items, complete: true };
            }
            return { items, complete: false };
        }

        async function get(endpoint: string): Promise<GetRepoCommunicationData> {
            if (publicOnly) {
                const { data: r } = await client.repository();
                if (r.private || r.visibility === "internal")
                    throw CommonError.create404Error("저장소를 찾을 수 없습니다.");
            }
            const data: GetRepoCommunicationData = { asOf: asOf };
            if (endpoint === "contributors") {
                const period = recentContributorPeriod(asOf);
                const result = await restPages((p) => client.commits(p, period));
                data.contributors = result.complete
                    ? completeMetric(recentContributorStats(result.items, asOf))
                    : partialMetric();
            } else if (endpoint === "onboarding") {
                const result = await restPages((p) => client.issues(p));
                const issues = result.items.filter((i) => !i.pull_request);
                const count = (label: string) =>
                    issues.filter((i) =>
                        i.labels.some(
                            (l) => (typeof l === "string" ? l : l.name)?.toLowerCase() === label,
                        ),
                    ).length;
                data.openIssues = result.complete
                    ? completeMetric({
                          total: issues.length,
                          goodFirstIssueCount: count("good first issue"),
                          helpWantedCount: count("help wanted"),
                          assignedPercent: issues.length
                              ? (100 * issues.filter((i) => i.assignees?.length).length) /
                                issues.length
                              : null,
                      })
                    : partialMetric();
            } else if (endpoint === "releases") {
                const result = await restPages((p) => client.releases(p));
                data.releases = result.complete
                    ? completeMetric(releaseStats(result.items, asOf))
                    : partialMetric();
            } else await discussions(data);
            return data;
        }

        async function discussions(data: GetRepoCommunicationData) {
            if (!token) {
                data.distribution = {
                    status: "unavailable",
                    value: null,
                    reason: "인증이 필요합니다.",
                };
                data.responses = {
                    status: "unavailable",
                    value: null,
                    reason: "인증이 필요합니다.",
                };
                data.popular = { status: "unavailable", value: null, reason: "인증이 필요합니다." };
                return;
            }
            const collection = RepoCommunicationCollection.forRequest(client, deadline);
            const { items, categories, complete, disabled } = await collection.discussions();
            if (disabled) {
                const unavailable = {
                    status: "unavailable" as const,
                    value: null,
                    reason: "disabled",
                };
                data.distribution = unavailable;
                data.responses = unavailable;
                data.popular = unavailable;
                return;
            }
            if (!complete) {
                data.distribution = partialMetric();
                data.responses = partialMetric();
                data.popular = partialMetric();
                return;
            }
            const { distribution, responses, cohort } = RepoCommunicationProcessors.overview(
                items,
                categories,
                asOf,
            );
            data.distribution = completeMetric(distribution);
            data.responses = completeMetric(responses);
            try {
                const ranked: CommunicationDiscussion[] = [];
                for (const d of cohort) {
                    const comments =
                        d.comments.totalCount === 0 ? [] : await collection.comments(d.id);
                    ranked.push({
                        number: d.number,
                        title: d.title,
                        url: d.url,
                        categoryName: d.category.name,
                        topLevelCommentCount: d.comments.totalCount,
                        upvoteCount: d.upvoteCount,
                        ...activityStats(
                            comments,
                            d.author?.id ?? null,
                            d.upvoteCount,
                            d.createdAt,
                            asOf,
                        ),
                    });
                }
                data.popular = completeMetric(RepoCommunicationProcessors.rank(ranked));
            } catch (error) {
                const upstream = error as { status?: number; message?: string };
                data.popular =
                    upstream.status === 403
                        ? { status: "unavailable", value: null, reason: "forbidden" }
                        : {
                              status: "partial",
                              value: null,
                              reason:
                                  upstream.message === "collection_limit"
                                      ? "collection_limit"
                                      : "upstream_partial",
                          };
            }
        }
        return { get };
    }
}
const instance = new RepoCommunicationServices();
export default instance;
