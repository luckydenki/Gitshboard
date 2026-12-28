import { useQuery } from "@tanstack/react-query";
import type { CommonResponse } from "~/types/common-response/common";
import { type GithubReadScopeArray, GithubReadScopeArraySchema } from "~/types/github-Oauth";

export default function useGithubScopes() {
    return useQuery({
        queryKey: ["github-scopes"],
        retry: false,
        queryFn: async ({ signal }) => {
            const response = await fetch("/api/auth/github/scopes", {
                credentials: "include",
                signal,
            });
            if (!response.ok) throw new Error("GitHub 권한을 불러오지 못했습니다.");
            const result: CommonResponse<{ scopes: GithubReadScopeArray }> = await response.json();

            if (!result.success || !Array.isArray(result.data?.scopes)) {
                throw new Error("GitHub 권한을 불러오지 못했습니다.");
            }

            const scopes = GithubReadScopeArraySchema.parse(result.data.scopes);
            return scopes;
        },
    });
}
