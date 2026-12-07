import { Octokit } from "@octokit/rest";
import { GithubGraphqlFetch } from "./repo.client";
import { repoPopularIssuePageQuery } from "./queries/github/repo-popular-issue-page.query";
import type { GithubGQLGetRepoPopularIssuePageQuery } from "../types/github/graphql/operations.generated";
import { GithubGQLGetRepoPopularIssuePageQuerySchema } from "../schema/zod/github/operations.generated";

class GithubRepoPopularIssuesClient {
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

        async function verifyPublicRepository() {
            const { data: repository } = await api.rest.repos.get({
                owner: owner,
                repo: repo,
            });
            if (repository.private || repository.visibility === "internal") {
                throw Object.assign(new Error("저장소를 찾을 수 없습니다."), { status: 404 });
            }
        }

        function openIssues(page: number) {
            return api.rest.issues.listForRepo({
                owner: owner,
                repo: repo,
                state: "open",
                sort: "created",
                direction: "desc",
                per_page: 100,
                page,
            });
        }

        function reactions(number: number, page: number) {
            return api.rest.reactions.listForIssue({
                owner: owner,
                repo: repo,
                issue_number: number,
                per_page: 100,
                page,
            });
        }

        function graphqlPage(token: string, after?: string) {
            return GithubGraphqlFetch<GithubGQLGetRepoPopularIssuePageQuery>(
                token,
                repoPopularIssuePageQuery,
                { owner: owner, repo: repo, after },
                GithubGQLGetRepoPopularIssuePageQuerySchema(),
            );
        }
        return { verifyPublicRepository, openIssues, reactions, graphqlPage };
    }
}
const instance = new GithubRepoPopularIssuesClient();
export default instance;
