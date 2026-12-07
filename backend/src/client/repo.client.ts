import dotenv from "dotenv";
import { Octokit } from "@octokit/rest";
import type { ZodType } from "zod";
import type { GithubReposDto } from "../types/services/repo";
import CommonError from "../utils/common-error";
import RepoUtils from "../utils/routes/repo.utils";
import { githubGetRepoActivityBranchesQuery } from "./queries/github/repo-activity-branches.query";
import { githubGetRepoActivityQuery } from "./queries/github/repo-activity.query";
import { repositoryDashboardProfileQuery } from "./queries/github/repository-dashboard-profile.query";
import { repoLanguagesQuery } from "./queries/github/repo-languages.query";
import { repoCommitTimesQuery } from "./queries/github/repo-commit-times.query";
import type {
    GithubGQLGetRepoActivityQuery,
    GithubGQLGetRepoActivityQueryVariables,
    GithubGQLGetRepoActivityBranchesQuery,
    GithubGQLGetRepoActivityBranchesQueryVariables,
    GithubGQLGetRepositoryDashboardProfileQuery as GetRepositoryDashboardProfileQuery,
    GithubGQLGetRepositoryDashboardProfileQueryVariables as GetRepositoryDashboardProfileQueryVariables,
    GithubGQLGetRepoLanguagesQuery as GetRepoLanguagesQuery,
    GithubGQLGetRepoLanguagesQueryVariables as GetRepoLanguagesQueryVariables,
    GithubGQLGetCommitTimesQuery as GetCommitTimesQuery,
    GithubGQLGetCommitTimesQueryVariables as GetCommitTimesQueryVariables,
} from "../types/github/graphql/operations.generated";
import {
    GithubGQLGetCommitTimesQuerySchema,
    GithubGQLGetRepoActivityBranchesQuerySchema,
    GithubGQLGetRepoActivityQuerySchema,
    GithubGQLGetRepoLanguagesQuerySchema,
    GithubGQLGetRepositoryDashboardProfileQuerySchema,
} from "../schema/zod/github/operations.generated";
dotenv.config();

/**
 * GithubGraphqlFetch: GraphQL의 data 응답을 생성된 Zod 스키마로 검증합니다.
 * @param githubAccessToken 사용자 토큰. 없으면 PUBLIC_API_TOKEN을 사용합니다.
 * @param query 실행할 GraphQL 오퍼레이션 문자열.
 * @param variables 오퍼레이션의 요청 변수.
 * @param responseSchema 해당 오퍼레이션의 Codegen 응답 스키마.
 * @returns 검증된 응답. 구조가 잘못되면 ZodError, GitHub 요청 실패 시 원본 오류를 전달합니다.
 * @example GithubGraphqlFetch(token, userHeaderQuery, { login }, GithubGQLGetUserQuerySchema())
 * @see src/test/github-graphql-fetch.test.ts
 */
export const GithubGraphqlFetch = async <T>(
    githubAccessToken: string | undefined,
    query: string,
    variables: Record<string, unknown>,
    responseSchema: ZodType<T>,
): Promise<T> => {
    const auth = githubAccessToken || process.env.PUBLIC_API_TOKEN;

    if (githubAccessToken) console.log("github Access Token으로 API 호출 중");
    else console.warn("일반 pat token으로 호출 중");

    try {
        const octokit = new Octokit({ auth });
        const response: unknown = await octokit.graphql<unknown>(query, variables);
        return responseSchema.parse(response);
    } catch (error) {
        const status = error instanceof Error && "status" in error ? error.status : undefined;
        console.error("GraphQL 요청 실패", error);
        throw error;
    }
};

class GithubRepoClient {
    /** 기본 브랜치와 저장소 접근 가능 여부를 조회합니다. */
    public getReadmeRepository = async (owner: string, repo: string, token?: string) => {
        const octokit = new Octokit({ auth: token ?? process.env.PUBLIC_API_TOKEN });
        const { data: response } = await octokit.rest.repos.get({ owner, repo });
        return response;
    };

    /** 기본 브랜치의 전체 파일 트리를 조회합니다. */
    public getReadmeTree = async (owner: string, repo: string, branch: string, token?: string) => {
        const octokit = new Octokit({ auth: token ?? process.env.PUBLIC_API_TOKEN });
        const { data: response } = await octokit.rest.git.getTree({
            owner,
            repo,
            tree_sha: branch,
            recursive: "true",
        });
        return response;
    };

    /** 선택한 README blob을 조회합니다. */
    public getReadmeBlob = async (owner: string, repo: string, sha: string, token?: string) => {
        const octokit = new Octokit({ auth: token ?? process.env.PUBLIC_API_TOKEN });
        const { data: response } = await octokit.rest.git.getBlob({ owner, repo, file_sha: sha });
        return response;
    };
    public getProfile = async (
        variables: GetRepositoryDashboardProfileQueryVariables,
        githubAccessToken?: string,
    ): Promise<GetRepositoryDashboardProfileQuery> => {
        try {
            return await GithubGraphqlFetch<GetRepositoryDashboardProfileQuery>(
                githubAccessToken,
                repositoryDashboardProfileQuery,
                variables,
                GithubGQLGetRepositoryDashboardProfileQuerySchema(),
            );
        } catch (error) {
            if (error instanceof CommonError) throw error;
            if (RepoUtils.isRepositoryNotFound(error))
                throw CommonError.create404Error("저장소를 찾을 수 없습니다.");

            throw CommonError.create500Error("저장소 프로필을 불러오지 못했습니다.");
        }
    };

    public getActivityPage = async (
        variables: GithubGQLGetRepoActivityQueryVariables,
        githubAccessToken?: string,
    ): Promise<GithubGQLGetRepoActivityQuery> => {
        try {
            return await GithubGraphqlFetch<GithubGQLGetRepoActivityQuery>(
                githubAccessToken,
                githubGetRepoActivityQuery,
                variables,
                GithubGQLGetRepoActivityQuerySchema(),
            );
        } catch (error) {
            if (error instanceof CommonError) throw error;

            if (RepoUtils.isRepositoryNotFound(error))
                throw CommonError.create404Error("저장소를 찾을 수 없습니다.");

            throw CommonError.create500Error("GitHub 저장소 활동을 조회하지 못했습니다.");
        }
    };

    public getActivityBranches = async (
        variables: GithubGQLGetRepoActivityBranchesQueryVariables,
        githubAccessToken?: string,
    ): Promise<GithubGQLGetRepoActivityBranchesQuery> => {
        try {
            return await GithubGraphqlFetch<GithubGQLGetRepoActivityBranchesQuery>(
                githubAccessToken,
                githubGetRepoActivityBranchesQuery,
                variables,
                GithubGQLGetRepoActivityBranchesQuerySchema(),
            );
        } catch (error) {
            if (error instanceof CommonError) throw error;
            if (RepoUtils.isRepositoryNotFound(error))
                throw CommonError.create404Error("저장소를 찾을 수 없습니다.");
            throw CommonError.create500Error("GitHub 브랜치 목록을 조회하지 못했습니다.");
        }
    };

    public getActivityCommit = async (
        owner: string,
        repo: string,
        sha: string,
        githubAccessToken?: string,
    ): Promise<GithubReposDto> => {
        try {
            const octokit = new Octokit({
                auth: githubAccessToken ?? process.env.PUBLIC_API_TOKEN,
            });
            const { data: response } = await octokit.rest.repos.getCommit({
                owner,
                repo,
                ref: sha,
                per_page: 1,
            });
            return response;
        } catch (error) {
            if (error instanceof CommonError) throw error;
            if (error instanceof Error && "status" in error && error.status === 404) {
                throw CommonError.create404Error("GitHub 커밋을 찾을 수 없습니다.");
            }
            throw CommonError.create500Error("GitHub 커밋 상세 정보를 조회하지 못했습니다.");
        }
    };

    public getLanguages = async (
        githubUsername: string,
        githubAccessToken: string | undefined,
    ): Promise<GetRepoLanguagesQuery | null> => {
        const variables = { login: githubUsername } satisfies GetRepoLanguagesQueryVariables;

        try {
            const response = await GithubGraphqlFetch<GetRepoLanguagesQuery>(
                githubAccessToken,
                repoLanguagesQuery,
                variables,
                GithubGQLGetRepoLanguagesQuerySchema(),
            );
            return response.user ? response : null;
        } catch (error) {
            console.error("Failed to fetch languages from GitHub API", error);
            return null;
        }
    };

    public getCommitTime = async (
        githubUsername: string,
        githubAccessToken: string | undefined,
    ): Promise<GetCommitTimesQuery | null> => {
        const variables = { login: githubUsername } satisfies GetCommitTimesQueryVariables;

        try {
            const response = await GithubGraphqlFetch<GetCommitTimesQuery>(
                githubAccessToken,
                repoCommitTimesQuery,
                variables,
                GithubGQLGetCommitTimesQuerySchema(),
            );
            return response.user ? response : null;
        } catch (error) {
            console.error("Failed to fetch commit times from GitHub API", error);
            return null;
        }
    };
}

const githubRepoAPIClient = new GithubRepoClient();
export default githubRepoAPIClient;
