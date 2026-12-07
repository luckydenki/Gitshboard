# API Type GUIDE

이 가이드는 백엔드에서 알아둬야 할 API 타입을 생성 및 만드는 방식에 대한 가이드입니다.

문장 끝의 *는 현재 ESLint에서 검사하는 항목입니다. 일부만 검사하는 경우 괄호에 검사 범위를 표시합니다.

## 공통

- 모든 api 관련 타입에는 무슨 api인지 한 줄 요약해서 설명할 것,
- graphql 의 경우 쿼리 파일에 직접 무엇과 관련된 쿼리인지 요약해서 설명할 것,
- Github DTO의 경우, API 타입과 관련된 GITHUB API 공식 문서를 `link :`라 키워드 붙히고 작성할 것

## Github Rest DTO

모든 Github Rest DTO 타입은 옥토킷에서 제공하는 `RestEndpointMethodTypes`를 통해 생성함.

- Github Rest 타입은 `src/types/github/rest`에 작성하여 관리할 것
- 파일명은 `그룹-메서드.ts`로 이름을 지으세요 아래 예시를 보고 이해하면 됨. (ESLint는 해당 폴더의 kebab-case 파일명만 검사하며, 실제 그룹·메서드와의 일치는 검사하지 않음.) *
- 타입명은 `GithubRest + Octokit 그룹 + 메서드 + Response`로 지음

```ts
//파일명 : search-repos.ts;
type GithubSearchRepos =
  RestEndpointMethodTypes["search"]["repos"]["response"]["data"];
```

- 이런식으로 **GithubRest** 로 작명된 시작하는 타입은 전부 Github API에서 Rest 방식으로 호출하는 타입이구나 를 알 수 있게 하면 됨.

## Github GraphQL DTO

모든 Github GraphQL 타입은 CodeGen을 활용해서 관리함.

- Github GraphQL 쿼리는 `src/client/queries/github`에 작성하여 관리할 것. (ESLint는 `.query.ts`·`.mutation.ts` 파일의 위치를 검사함.) *
- 파일명은 kebab-case로 작성합니다. *
- 조회는 `<기능>-<조회대상>.query.ts`, 변경은 `<동작>-<대상>.mutation.ts` 형식으로 짓는다. (ESLint는 파일명 형식과 접미사를 검사하며, 실제 동작과 접미사의 일치는 검사하지 않음.) *
- 파일 하나에 이름이 있는 오퍼레이션 하나를 둔다. (파일당 오퍼레이션 개수는 아직 검사하지 않음.)
- 문자열 앞에 `/* GraphQL */`을 붙인다. (ESLint는 `src/client/**/*.ts`의 GraphQL 문자열을 검사함.) *
- GraphQL 오퍼레이션 이름은 PascalCase로 작성하며, 조회는 `Get` 생성은 `Create` 삭제는 `Delete` 수정은 `Update`를 앞에 붙힙니다. (ESLint 검사 범위는 `src/client/**/*.ts`이며, 변경 접두사로 `Close`도 허용함.) *

ex)`RepoCommitTimes`처럼 대상을 중심으로 짓고, `GetSearchUsers`처럼 조회의 성격을 설명하는 동사는 사용합니다. 변경은 `Create`, `Update`, `Delete`, `Close`처럼 실제 동작을 나타내는 동사로 시작합니다.

- Codegen 파일 설정에 따라 도출되는 타입명은 `GithubGQL`이 Prefix로 알아서 붙습니다.

아래 예시를 보며 더 쉽게 이해해보세요


| 용도           | 파일명                                | GraphQL 오퍼레이션        | TypeScript 상수                         |
| ------------ | ---------------------------------- | -------------------- | ------------------------------------- |
| 저장소 커밋 시간 조회 | `repo-commit-times.query.ts`       | `GetRepoCommitTimes` | `GithubGQLGetRepoCommitTimesQuery`    |
| 사용자 검색       | `search-users.query.ts`            | `GetSearchUsers`     | `GithubGQLGetSearchUsersQuery`        |
| 이슈 댓글 작성     | `create-issue-comment.mutation.ts` | `CreateIssueComment` | `GithubGQLCreateIssueCommentMutation` |
| 이슈 댓글 삭제     | `delete-issue-comment.mutation.ts` | `DeleteIssueComment` | `GithubGQLDeleteIssueCommentMutation` |


- 쿼리·뮤테이션을 추가하거나 변경한 뒤 `backend`에서 `npm run codegen`을 실행합니다. TypeScript 타입은 `src/types/github/graphql/operations.generated.ts`, Zod 스키마는 `src/schema/zod/github/operations.generated.ts`에 함께 생성하며 자동으로 Prettier를 적용합니다.
- Zod 스키마는 `typescript-validation-schema` 플러그인의 `schema: "zodv4"`, `withOperationType: true` 설정으로 생성합니다. 응답 검증에는 전체 GraphQL 객체 대신 실제 오퍼레이션의 선택 필드로 생성한 `GithubGQL<오퍼레이션명>QuerySchema()` 또는 `MutationSchema()`를 사용합니다. 실제 런타임 검증은 공통 `GithubGraphqlFetch`의 `parse`로 수행합니다.
- 생성 파일을 직접 수정하지 않습니다. GitHub 커스텀 스칼라의 검증 설정은 `codegen.ts`의 `scalarSchemas`에서 관리합니다. 날짜·URI 등 문자열 스칼라는 문자열 타입만 검사하며 형식까지 검사하지 않습니다.
- `codegen/operation-validation-schema.cjs`는 원본 플러그인을 호출한 뒤 응답 스키마와 enum·보조 정의만 남깁니다. 현재 플러그인이 생성하는 전체 GitHub 입력 객체 스키마에는 Zod 4 타입 호환 문제가 있어 제외하며, 스키마 본문은 직접 작성하지 않습니다. 이 어댑터가 사용하는 생성 순서를 유지하도록 플러그인을 `0.19.0`으로 고정합니다.

```ts
import { GithubGQLGetUserQuerySchema } from "../../schema/zod/github/operations.generated";

// rawResponse는 Octokit이 반환한 data 객체입니다. { data, errors } envelope가 아닙니다.
const data = GithubGQLGetUserQuerySchema().parse(rawResponse);
```

- 플러그인의 GraphQL 의존성은 `package.json`의 scoped override로 프로젝트의 GraphQL 15와 통일합니다. 의존성 갱신 시 Codegen 생성과 타입 검사를 함께 확인합니다.
- 호출부에서는 생성된 `*QueryVariables`로 요청 변수의 타입을 확인하고, `GithubGraphqlFetch(token, query, variables, GithubGQL<오퍼레이션명>QuerySchema())`처럼 생성된 응답 스키마를 네 번째 인자로 반드시 전달합니다. 공통 유틸은 Octokit 응답을 `unknown`으로 받은 뒤 `parse`한 결과만 반환합니다. 검증 실패 시 ZodError를 기존 에러 처리 흐름으로 전달하며 GitHub 요청 오류는 원본을 유지합니다. GitHub 원본 응답 타입은 수기로 정의하지 않으며 생성 파일은 직접 수정하지 않습니다.
- 이런식으로 **GithubGQL** 로 시작하는 타입은 전부 Github API에서 graphql 방식으로 호출하는 타입이구나! 를 알 수 있으면 됨.



## 레이어 간의 타입 관리

- client, repositories 에서 services로 내려보낼 때와 services에서 controllers로 내려보낼 때의 타입은 달라야한다. 설령 별다른 매핑 과정이 없다 해도 달리 관리한다.
- services



- Sercice와 Controller 간 타입화

- 서비스에서 최종 가공 시킨 정보를 타입화 시킬 필요가 있으며 `/src/types/services`에서 도메인별로 생성 및 관리할 것

- 타입 이름은 `메서드+(도메인)+Data`로 이름을 지을 것
- 설령 Client  데이터를 수정하지 않고 내려보낸다고 해도
- controller로 내려보낼 타입은 pick, omit등의 문법으로 만들지 말고 있는 그대로 작성할 것. (ESLint는 `src/types/controllers/**/*.ts`의 `Pick`·`Omit` 직접 타입 참조를 검사함.) *

## 서버 Response (controller response)

- 모든 서버 response는 controller에서 생성합니다.
- 별도의 타입화는 필요없고, 서비스에서 가져온 Data를 T에 넣어 만들면 됨.
