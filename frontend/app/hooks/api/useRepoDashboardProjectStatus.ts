import type { z } from "zod";
import type { CommonResponse } from "~/types/common-response/common";
import {
    repoProjectBranchesDtoSchema,
    repoProjectDeploymentsDtoSchema,
    repoProjectFilesDtoSchema,
    repoProjectHistoryDtoSchema,
    repoProjectOverviewDtoSchema,
    repoProjectParticipationDtoSchema,
} from "~/types/response/repo-project-status";
import { useQuery } from "@tanstack/react-query";

import { QueryKeys } from "~/types/queryKey/query-key-enum";
import type {
    RepoProjectBranchesDto,
    RepoProjectDeploymentsDto,
    RepoProjectFilesDto,
    RepoProjectHistoryDto,
    RepoProjectOverviewDto,
    RepoProjectParticipationDto,
} from "~/types/response/repo-project-status";

const staleTime = 5 * 60 * 1000;

async function getProjectData<T>(
    url: string,
    signal: AbortSignal,
    message: string,
    schema: z.ZodType<T>,
): Promise<T> {
    const response = await fetch(url, { credentials: "include", signal });
    if (!response.ok) throw new Error(message);

    const body: CommonResponse<unknown> = await response.json();
    if (!body.success) throw new Error(message);
    return schema.parse(body.data);
}

function useRepoProjectQuery<T>(
    key: QueryKeys,
    endpoint: string,
    schema: z.ZodType<T>,
    owner?: string,
    repo?: string,
) {
    return useQuery({
        queryKey: [key, owner, repo],
        enabled: Boolean(owner && repo),
        staleTime,
        gcTime: 0,
        retry: 3,
        queryFn: ({ signal }) =>
            getProjectData<T>(
                `/api/repos/${encodeURIComponent(owner ?? "")}/${encodeURIComponent(repo ?? "")}/project/${endpoint}`,
                signal,
                "프로젝트 현황을 불러오지 못했습니다.",
                schema,
            ),
    });
}

export function useRepoDashboardProjectOverview(owner?: string, repo?: string) {
    return useRepoProjectQuery<RepoProjectOverviewDto>(
        QueryKeys.REPO_DASHBOARD_PROJECT_OVERVIEW,
        "overview",
        repoProjectOverviewDtoSchema,
        owner,
        repo,
    );
}

export function useRepoDashboardProjectFiles(owner?: string, repo?: string) {
    return useRepoProjectQuery<RepoProjectFilesDto>(
        QueryKeys.REPO_DASHBOARD_PROJECT_FILES,
        "files",
        repoProjectFilesDtoSchema,
        owner,
        repo,
    );
}

export function useRepoDashboardProjectBranches(owner?: string, repo?: string) {
    return useRepoProjectQuery<RepoProjectBranchesDto>(
        QueryKeys.REPO_DASHBOARD_PROJECT_BRANCHES,
        "branches",
        repoProjectBranchesDtoSchema,
        owner,
        repo,
    );
}

export function useRepoDashboardProjectHistory(owner?: string, repo?: string) {
    return useRepoProjectQuery<RepoProjectHistoryDto>(
        QueryKeys.REPO_DASHBOARD_PROJECT_HISTORY,
        "history",
        repoProjectHistoryDtoSchema,
        owner,
        repo,
    );
}

export function useRepoDashboardProjectParticipation(owner?: string, repo?: string) {
    return useRepoProjectQuery<RepoProjectParticipationDto>(
        QueryKeys.REPO_DASHBOARD_PROJECT_PARTICIPATION,
        "participation",
        repoProjectParticipationDtoSchema,
        owner,
        repo,
    );
}

export function useRepoDashboardProjectDeployments(owner?: string, repo?: string) {
    return useRepoProjectQuery<RepoProjectDeploymentsDto>(
        QueryKeys.REPO_DASHBOARD_PROJECT_DEPLOYMENTS,
        "deployments",
        repoProjectDeploymentsDtoSchema,
        owner,
        repo,
    );
}
