import useManagedKeyQuery from "~/hooks/useManagedKeyQuery";
import type { GithubRepositoryResponse } from "~/types/github-info";
import { QueryKeys } from "~/types/queryKey/query-key-enum";

import CommonError from "~/utils/common/common-error";

export function useDashboardData() {
    console.log("DASHBOARD", QueryKeys.USERS_REPOS);
    const { data, isLoading, isError } = useManagedKeyQuery<GithubRepositoryResponse>(
        [QueryKeys.USERS_REPOS],
        {
            queryFn: async () => {
                const response = await fetch("/api/users/repos", {
                    method: "GET",
                    credentials: "include",
                });

                const json = await response.json();
                if (!response.ok) {
                    const error = new CommonError({
                        status: json.status,
                        title: json.title,
                        type: json.type,
                        detail: json.detail,
                        instance: json.instance,
                    });

                    throw error;
                }
                return json.data;
            },
        },
    );

    return { data, isLoading, isError };
}
