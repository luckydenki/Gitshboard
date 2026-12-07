import type { CommonResponse } from "~/types/common-response/common";
import { getRepoCommunicationDataSchema } from "~/types/response/repo-communication";
import { shouldRetryRepoCommunication } from "~/utils/page/repo-communication-retry";
import { useQuery } from "@tanstack/react-query";
import { QueryKeys } from "~/types/queryKey/query-key-enum";

export function useRepoCommunication(
    owner: string | undefined,
    repo: string | undefined,
    endpoint: string,
) {
    return useQuery({
        queryKey: [QueryKeys.REPO_COMMUNICATION, owner, repo, endpoint],
        enabled: !!owner && !!repo,
        staleTime: 300000,
        retry: shouldRetryRepoCommunication,
        queryFn: async ({ signal }) => {
            const response = await fetch(
                `/api/repos/${encodeURIComponent(owner!)}/${encodeURIComponent(repo!)}/communication/${endpoint}`,
                { signal, credentials: "include" },
            );
            if (!response.ok) {
                throw Object.assign(new Error("데이터를 불러오지 못했습니다."), {
                    status: response.status,
                });
            }
            const body: CommonResponse<unknown> = await response.json();
            if (!body.success) throw new Error("데이터를 불러오지 못했습니다.");
            return getRepoCommunicationDataSchema.parse(body.data);
        },
    });
}
