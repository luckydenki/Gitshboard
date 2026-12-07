import type { z } from "zod";
import type { CommonResponse } from "~/types/common-response/common";
import {
    repoCommitStatusOverviewDtoSchema,
    repoCommitStatusRecordsDtoSchema,
} from "~/types/response/repo-commit-status";
import { useQuery } from "@tanstack/react-query";

import { QueryKeys } from "~/types/queryKey/query-key-enum";
import type {
    RepoCommitStatusOverviewDto,
    RepoCommitStatusRecordsDto,
} from "~/types/response/repo-commit-status";

const staleTime = 5 * 60 * 1000;

async function getCommitStatus<T>(
    url: string,
    signal: AbortSignal,
    schema: z.ZodType<T>,
): Promise<T> {
    const response = await fetch(url, { credentials: "include", signal });
    if (!response.ok) throw new Error("커밋 현황을 불러오지 못했습니다.");
    const body: CommonResponse<unknown> = await response.json();
    if (!body.success) throw new Error("커밋 현황을 불러오지 못했습니다.");
    return schema.parse(body.data);
}

function useCommitStatusQuery<T>(
    key: QueryKeys,
    endpoint: "overview" | "records",
    schema: z.ZodType<T>,
    owner?: string,
    repo?: string,
) {
    return useQuery({
        queryKey: [key, owner, repo],
        enabled: Boolean(owner && repo),
        staleTime,
        retry: 3,
        queryFn: ({ signal }) =>
            getCommitStatus<T>(
                `/api/repos/${encodeURIComponent(owner ?? "")}/${encodeURIComponent(repo ?? "")}/commit-status/${endpoint}`,
                signal,
                schema,
            ),
    });
}

export function useRepoDashboardCommitStatusOverview(owner?: string, repo?: string) {
    return useCommitStatusQuery<RepoCommitStatusOverviewDto>(
        QueryKeys.REPO_DASHBOARD_COMMIT_STATUS_OVERVIEW,
        "overview",
        repoCommitStatusOverviewDtoSchema,
        owner,
        repo,
    );
}

export function useRepoDashboardCommitStatusRecords(owner?: string, repo?: string) {
    return useCommitStatusQuery<RepoCommitStatusRecordsDto>(
        QueryKeys.REPO_DASHBOARD_COMMIT_STATUS_RECORDS,
        "records",
        repoCommitStatusRecordsDtoSchema,
        owner,
        repo,
    );
}
