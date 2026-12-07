import type { GithubGQLGetOrgPublicRepositoriesQuery as OrgPublicRepositoriesQuery } from "../github/graphql/operations.generated";

type RepositoryConnection = NonNullable<OrgPublicRepositoriesQuery["organization"]>["repositories"];
type RepositoryItem = NonNullable<NonNullable<RepositoryConnection["nodes"]>[number]>;

export interface GetOrgRepositoriesDto {
    repositories: RepositoryItem[];
    totalCount: number;
    totalStars: number; // (derived) 공개 저장소가 받은 스타의 합계
    totalForks: number; // (derived) 공개 저장소의 포크 수 합계
}
