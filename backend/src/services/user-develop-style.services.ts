import type { UserDevelopStyle } from "../types/response/user-develop-style";
import type {
    GithubRestActivityListPublicEventsForUserResponse,
    GithubRestReposListForUserResponse,
    GithubRestReposListLanguagesResponse,
} from "../types/github/rest/user-develop-style";
import UserDevelopStyleProcessors from "../processors/user-develop-style.processors";
import GithubUserDevelopStyleClient from "../client/user-develop-style.client";

class UserDevelopStyleServices {
    public async getOverview(login: string, timezone: string): Promise<UserDevelopStyle> {
        const client = GithubUserDevelopStyleClient;
        const repositories_response = await client.listRepositories(login);
        const repositories: GithubRestReposListForUserResponse = repositories_response
            .filter((r) => !r.fork)
            .slice(0, 30);
        const events: GithubRestActivityListPublicEventsForUserResponse = [];
        for (let page = 1; page <= 3; page++) {
            const events_response = await client.listEvents(login, page);
            events.push(...events_response);
            if (events_response.length < 100) break;
        }
        const repositoryData: {
            languages: GithubRestReposListLanguagesResponse;
            topics: string[];
        }[] = [];
        for (const repository of repositories) {
            const languages = await client.listLanguages(login, repository.name);
            repositoryData.push({ languages, topics: repository.topics ?? [] });
        }
        const to = new Date();
        const from = new Date(to.getTime() - 30 * 86400000);
        const selected = events.filter(
            (e) => e.created_at && new Date(e.created_at) >= from && new Date(e.created_at) <= to,
        );
        const data: UserDevelopStyle = {
            ...UserDevelopStyleProcessors.summarizeRepositories(repositoryData),
            ...UserDevelopStyleProcessors.summarizeDevelopActivity(selected, login, timezone),
            coverage: {
                from: from.toISOString(),
                to: to.toISOString(),
                timezone,
                events: selected.length,
                repositories: repositories.length,
                eventsLimited: events.length === 300,
                repositoriesLimited: repositories_response.length === 31,
                scope: "public",
            },
            workTypes: {
                status: "unsupported",
                reason: "PR 목적 분류에는 별도 분류 규칙이 필요합니다.",
            },
        };

        return data;
    }
}

const instance = new UserDevelopStyleServices();
export default instance;
