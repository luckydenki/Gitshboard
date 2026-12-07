import { Octokit } from "@octokit/rest";
import { GithubGraphqlFetch } from "./repo.client";
import { communicationDiscussionsQuery } from "./queries/github/communication-discussions.query";
import { communicationCommentsQuery } from "./queries/github/communication-comments.query";
import type {
    GithubGQLGetCommunicationDiscussionsQuery as Discussions,
    GithubGQLGetCommunicationDiscussionsQueryVariables as DiscussionVariables,
    GithubGQLGetCommunicationCommentsQuery as Comments,
    GithubGQLGetCommunicationCommentsQueryVariables as CommentVariables,
} from "../types/github/graphql/operations.generated";
import {
    GithubGQLGetCommunicationCommentsQuerySchema,
    GithubGQLGetCommunicationDiscussionsQuerySchema,
} from "../schema/zod/github/operations.generated";
/** 각 메서드는 한 종류의 GitHub API 페이지를 원본 그대로 반환한다. */
class GithubRepoCommunicationClient {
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
        const api: Octokit = new Octokit({ auth: token, request: { timeout: 5000 } });

        function repository() {
            return api.rest.repos.get({ owner: owner, repo: repo });
        }

        async function commits(page: number, period: { from: string; to: string }) {
            try {
                return await api.rest.repos.listCommits({
                    owner: owner,
                    repo: repo,
                    per_page: 100,
                    page,
                    since: new Date(Date.parse(period.from) - 1000).toISOString(),
                    until: new Date(Date.parse(period.to) - 1000).toISOString(),
                });
            } catch (error) {
                const failure = error as { status?: number; message?: string };
                if (failure.status === 409 && /empty/i.test(failure.message ?? ""))
                    return { data: [], headers: {} };
                throw error;
            }
        }

        function issues(page: number) {
            return api.rest.issues.listForRepo({
                owner: owner,
                repo: repo,
                state: "open",
                per_page: 100,
                page,
            });
        }

        function releases(page: number) {
            return api.rest.repos.listReleases({
                owner: owner,
                repo: repo,
                per_page: 100,
                page,
            });
        }

        function discussions(after?: string): Promise<Discussions> {
            const variables: DiscussionVariables = { owner: owner, name: repo, after };
            return GithubGraphqlFetch<Discussions>(
                token,
                communicationDiscussionsQuery,
                variables,
                GithubGQLGetCommunicationDiscussionsQuerySchema(),
            );
        }

        function comments(id: string, after?: string): Promise<Comments> {
            const variables: CommentVariables = { id, after };
            return GithubGraphqlFetch<Comments>(
                token,
                communicationCommentsQuery,
                variables,
                GithubGQLGetCommunicationCommentsQuerySchema(),
            );
        }
        return { repository, commits, issues, releases, discussions, comments };
    }
}
const instance = new GithubRepoCommunicationClient();
export default instance;
