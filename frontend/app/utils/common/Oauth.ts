import z from "zod";
import {
    GithubReadScopeArraySchema,
    type GithubReadScopeArray,
    type StrictGithubOAuthParams,
} from "~/types/github-Oauth";

export const handleOAuthLogin = (scope: GithubReadScopeArray) => {
    const ID = import.meta.env.VITE_GITHUB_CLIENT_ID;
    const URL = import.meta.env.VITE_GITHUB_CALLBACK_URL;
    const baseURL = "https://github.com/login/oauth/authorize";

    try {
        GithubReadScopeArraySchema.parse(scope);

        const githubOAuthParams: StrictGithubOAuthParams = {
            client_id: ID,
            redirect_uri: URL,
            scope: scope,
        };

        const params = new URLSearchParams({
            ...githubOAuthParams,
            scope: githubOAuthParams.scope.join(" "),
        });
        window.location.href = `${baseURL}?${params.toString()}`;
    } catch (error) {
        if (error instanceof z.ZodError) {
            console.error(error.cause);
            throw error;
        }
    }
};
