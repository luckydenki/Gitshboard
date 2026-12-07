import { Octokit } from "@octokit/rest";
import { repoIssueStatsPageQuery } from "./queries/github/repo-issue-stats-page.query";
import type { IssueInput } from "../utils/repo-pr-issue";
import { GithubGQLIssueState } from "../types/github/graphql/operations.generated";
import { GithubGraphqlFetch } from "../client/repo.client";
import { repoPullClosingIssuesQuery } from "../client/queries/github/repo-pull-closing-issues.query";
import { repoPullTotalsQuery } from "../client/queries/github/repo-pull-totals.query";
import type {
    GithubGQLGetRepoPullClosingIssuesQuery,
    GithubGQLGetRepoPullTotalsQuery,
    GithubGQLGetRepoIssueStatsPageQuery,
} from "../types/github/graphql/operations.generated";
import type {
    RestConversation,
    RestIssue,
    RestMilestone,
    RestPull,
    RestPullDetail,
    RestReview,
    RestReviewComment,
} from "../types/github/rest/repo-pr-issue";
import {
    GithubGQLGetRepoIssueStatsPageQuerySchema,
    GithubGQLGetRepoPullClosingIssuesQuerySchema,
    GithubGQLGetRepoPullTotalsQuerySchema,
} from "../schema/zod/github/operations.generated";

type Page<T> = { data: T[]; headers: { link?: string } };
export const repoPrIssueCollectionLimitMs = 40000;

export type Collected<T> = { items: T[]; complete: boolean };

class GithubRepoPrIssueClient {
    /**
     * forRepository: Creates a request-local session without mutating the shared instance.
     * @param owner Request owner; captured only by this session.
     * @param repo Request repo; captured only by this session.
     * @param token Request token; captured only by this session.
     * @returns Methods bound to this request and its original collection deadline.
     * @example instance.forRepository(owner, repo, token)
     * @see src/test/layer-request-isolation.test.ts
     */
    public forRepository(owner: string, repo: string, token?: string) {
        const deadline = Date.now() + repoPrIssueCollectionLimitMs;
        const repository: { owner: string; repo: string } = { owner, repo };
        const api: Octokit = new Octokit({ auth: token, request: { timeout: 5000 } });

        async function collect<T>(
            fetchPage: (page: number) => Promise<Page<T>>,
            maxPages: number,
            isLastPage?: (items: T[]) => boolean,
        ) {
            const items: T[] = [];
            for (let page = 1; page <= maxPages && Date.now() < deadline; page++) {
                const response = await fetchPage(page);
                items.push(...response.data);
                if (isLastPage?.(response.data) || !response.headers.link?.includes('rel="next"'))
                    return { items, complete: true };
            }
            return { items, complete: false };
        }

        async function verifyPublicRepository() {
            const { data: metadata } = await api.rest.repos.get(repository);
            if (metadata.private || metadata.visibility === "internal") {
                throw Object.assign(new Error("저장소를 찾을 수 없습니다."), { status: 404 });
            }
        }

        function issues(milestone?: number): Promise<Collected<RestIssue>> {
            return collect(
                (page) =>
                    api.rest.issues.listForRepo({
                        ...repository,
                        state: "all",
                        sort: "created",
                        direction: "desc",
                        page,
                        per_page: 100,
                        ...(milestone === undefined ? {} : { milestone: String(milestone) }),
                    }),
                60,
            );
        }

        async function issueStatsPages(): Promise<Collected<IssueInput>> {
            if (!token) return issues();
            const [open, closed] = await Promise.all([
                issueStatsPagesByState(GithubGQLIssueState.Open),
                issueStatsPagesByState(GithubGQLIssueState.Closed),
            ]);
            return {
                items: [...open.items, ...closed.items],
                complete: open.complete && closed.complete,
            };
        }

        async function issueStatsPagesByState(
            state: GithubGQLIssueState,
        ): Promise<Collected<IssueInput>> {
            const { owner, repo } = repository;
            const items: IssueInput[] = [];
            let after: string | undefined;
            for (let page = 0; page < 60 && Date.now() < deadline; page++) {
                const response: GithubGQLGetRepoIssueStatsPageQuery = await GithubGraphqlFetch(
                    token,
                    repoIssueStatsPageQuery,
                    { owner, repo, state, after },
                    GithubGQLGetRepoIssueStatsPageQuerySchema(),
                );
                const connection = response.repository?.issues;
                if (!connection)
                    throw Object.assign(new Error("저장소를 찾을 수 없습니다."), { status: 404 });
                for (const issue of connection.nodes ?? []) {
                    if (
                        !issue ||
                        (state === GithubGQLIssueState.Open && issue.labels?.pageInfo.hasNextPage)
                    )
                        return { items, complete: false };
                    items.push({
                        state: issue.state.toLowerCase(),
                        state_reason: issue.stateReason?.toLowerCase(),
                        created_at: issue.createdAt,
                        closed_at: issue.closedAt ?? null,
                        comments: issue.comments.totalCount,
                        assignee: issue.assignees.totalCount > 0,
                        labels:
                            issue.labels?.nodes?.flatMap((label) => (label ? [label.name] : [])) ??
                            [],
                        type: issue.issueType,
                    });
                }
                if (!connection.pageInfo.hasNextPage) return { items, complete: true };
                if (!connection.pageInfo.endCursor) break;
                after = connection.pageInfo.endCursor;
            }
            return { items, complete: false };
        }

        function milestones(): Promise<Collected<RestMilestone>> {
            return collect(
                (page) =>
                    api.rest.issues.listMilestones({
                        ...repository,
                        state: "open",
                        sort: "due_on",
                        direction: "asc",
                        page,
                        per_page: 100,
                    }),
                10,
            );
        }

        function pulls(
            state: "open" | "all" = "all",
            since?: number,
        ): Promise<Collected<RestPull>> {
            return collect<RestPull>(
                (page) =>
                    api.rest.pulls.list({
                        ...repository,
                        state,
                        sort: "created",
                        direction: "desc",
                        page,
                        per_page: 100,
                    }),
                60,
                since === undefined
                    ? undefined
                    : (items) => items.some((pull) => Date.parse(pull.created_at) < since),
            );
        }

        async function pullTotals() {
            const { owner, repo } = repository;
            const response = await GithubGraphqlFetch<GithubGQLGetRepoPullTotalsQuery>(
                token,
                repoPullTotalsQuery,
                { owner, repo },
                GithubGQLGetRepoPullTotalsQuerySchema(),
            );
            const totals = response.repository;
            if (!totals)
                throw Object.assign(new Error("저장소를 찾을 수 없습니다."), { status: 404 });
            return {
                open: totals.open.totalCount,
                merged: totals.merged.totalCount,
                closedUnmerged: totals.closed.totalCount,
            };
        }

        async function pull(number: number): Promise<RestPullDetail> {
            const { data: response } = await api.rest.pulls.get({
                ...repository,
                pull_number: number,
            });
            return response;
        }

        function reviews(number: number): Promise<Collected<RestReview>> {
            return collect(
                (page) =>
                    api.rest.pulls.listReviews({
                        ...repository,
                        pull_number: number,
                        page,
                        per_page: 100,
                    }),
                10,
            );
        }

        function conversation(number: number): Promise<Collected<RestConversation>> {
            return collect(
                (page) =>
                    api.rest.issues.listComments({
                        ...repository,
                        issue_number: number,
                        page,
                        per_page: 100,
                    }),
                10,
            );
        }

        function reviewComments(number: number): Promise<Collected<RestReviewComment>> {
            return collect(
                (page) =>
                    api.rest.pulls.listReviewComments({
                        ...repository,
                        pull_number: number,
                        page,
                        per_page: 100,
                    }),
                10,
            );
        }

        async function closingIssues(number: number): Promise<Collected<string>> {
            const items: string[] = [];
            const { owner, repo } = repository;
            if (!token) return { items, complete: false };
            let after: string | undefined;
            for (let page = 0; page < 10 && Date.now() < deadline; page++) {
                const response: GithubGQLGetRepoPullClosingIssuesQuery = await GithubGraphqlFetch(
                    token,
                    repoPullClosingIssuesQuery,
                    { owner, repo, number, after },
                    GithubGQLGetRepoPullClosingIssuesQuerySchema(),
                );
                const connection = response.repository?.pullRequest?.closingIssuesReferences;
                if (!connection) break;
                for (const issue of connection.nodes ?? []) {
                    if (
                        issue?.repository.nameWithOwner.toLowerCase() ===
                        (owner + "/" + repo).toLowerCase()
                    ) {
                        items.push(issue.id);
                    }
                }
                if (!connection.pageInfo.hasNextPage) return { items, complete: true };
                if (!connection.pageInfo.endCursor) break;
                after = connection.pageInfo.endCursor;
            }
            return { items, complete: false };
        }
        return {
            verifyPublicRepository,
            issues,
            issueStatsPages,
            milestones,
            pulls,
            pullTotals,
            pull,
            reviews,
            conversation,
            reviewComments,
            closingIssues,
        };
    }
}
const instance = new GithubRepoPrIssueClient();
export default instance;
