# 문서 관리 방법

이 사이트는 VitePress 안에 Scalar API 명세와 TypeDoc 함수 명세를 모읍니다.
예시로 API 세 개, 백엔드 날짜 유틸리티 모듈, 프론트엔드 재시도 함수가 등록되어 있습니다.

## 설치와 실행

프로젝트 루트에서 실행합니다. 기존 프로젝트의 의존성도 설치되어 있어야 합니다.

```sh
npm --prefix backend install
npm --prefix frontend install
npm --prefix docs install
npm --prefix docs run dev
```

문서 서버는 <http://127.0.0.1:4173>에서 실행됩니다.
시작할 때 OpenAPI와 함수 문서를 생성합니다. 종료하려면 실행 중인 터미널에서 Ctrl+C를 누릅니다.

## API 명세

- `GET /api/repos/health`: 저장소 라우트 상태 확인 (인증과 파라미터 없음)
- `GET /api/repos/{owner}/{repo}/readmes`: 기본 브랜치 README 경로와 SHA 목록
- `GET /api/users/{login}/organizations`: 사용자의 공개 조직과 조직별 공개 프로필
- 실제 구현: `backend/src/controllers/repo.controllers.ts`, `backend/src/routes/user.routes.ts`
- 사용자 API 경로·설명·응답: `backend/src/docs/paths/users.ts`
- 저장소 API 경로·설명·응답: `backend/src/docs/paths/repos.ts`
- 응답 스키마: `backend/src/schema/zod/user.ts`, `backend/src/schema/zod/repo.ts`
- 공통 오류 응답 스키마: `backend/src/schema/zod/common.ts`
- 문서의 공통 오류 응답·인증 연결: `backend/src/docs/common.ts`
- 전체 명세 조립·파일 생성: `backend/src/docs/openapi.ts`
- 생성 결과: `docs/generated/openapi.json`
- 표시 페이지: `docs/site/api/index.md`

상태 확인 응답은 `{ "message": "Repo route is working!" }`입니다.
일반 API의 `success`, `status`, `data` 래퍼를 사용하지 않습니다.
이 API는 라우트 응답 여부만 확인하며 GitHub, Redis, DB 연결 상태를 검사하지 않습니다.

README 목록과 공개 조직 조회는 `success`, `status`, `data` 래퍼를 사용합니다.
각 API에는 경로 파라미터, 성공·빈 결과 예시와 오류 상태가 등록되어 있습니다.
응답 예시는 설명용이며 실제 GitHub 데이터가 아닙니다.
두 조회 API의 로그인은 선택입니다. 유효한 `app_token` 쿠키가 있으면 방문자의 GitHub 토큰을
사용하고, 없으면 서버의 공개 조회 토큰으로 요청합니다. 이 쿠키에는 GitHub PAT 대신
Gitshboard 로그인 JWT를 사용합니다.
공개 조직 조회는 GitHub의 인증·권한·호출 제한 오류를 500으로 변환하지만,
README 조회는 401·403·429 등의 상태를 구분합니다.

Scalar의 요청 실행에는 실제 백엔드(`http://localhost:3000`)가 필요합니다.
문서 서버만 실행해도 명세와 예시는 볼 수 있습니다. 브라우저 요청의 CORS 제약을 피하도록
문서 서버에서 보낼 요청은 제공되는 curl 예시를 터미널에서 실행하는 방식을 권장합니다.

Zod 스키마로 응답 구조를 정의하고 `zod-openapi`로 명세를 생성합니다.
응답 스키마는 기존 `schema/zod`에서 관리하며 문서가 이를 가져와 사용합니다.
기존 컨트롤러에 런타임 응답 검증을 추가하지는 않습니다.
경로, 상태 코드, 설명은 명세 원본에 등록해야 하며 Express 라우트를 자동 추출하지 않습니다.

### API를 추가할 때 수정할 파일

기존 사용자 API는 `paths/users.ts`의 `userPaths`에, 저장소 API는 `paths/repos.ts`의
`repoPaths`에 추가합니다. 응답 스키마는 `backend/src/schema/zod`의 도메인 파일에서 관리합니다.
기존 런타임 Zod 스키마가 있으면 가져와 재사용합니다.
기존 도메인에 API를 추가할 때는 `openapi.ts`를 수정할 필요가 없습니다.

응답 스키마 이름은 `(메서드)(엔드포인트)Response`를 PascalCase로 작성합니다.
`api`와 경로 파라미터 이름도 포함합니다.

| API                                     | 응답 스키마                             |
| --------------------------------------- | --------------------------------------- |
| `GET /api/repos/health`                 | `GetApiReposHealthResponse`             |
| `GET /api/repos/{owner}/{repo}/readmes` | `GetApiReposOwnerRepoReadmesResponse`   |
| `GET /api/users/{login}/organizations`  | `GetApiUsersLoginOrganizationsResponse` |

여러 API가 공유하는 오류 응답은 `common.ts`의 `CommonErrorResponse`를 재사용합니다.

새 도메인을 만들 때는 `docs/paths`와 `schema/zod`에 도메인 파일을 추가하고,
`openapi.ts`에서 해당 경로 객체를 import해 `paths`에 합칩니다. 도메인 탐색에 사용할
태그도 등록하고 각 API의 `tags`에 지정합니다.

## 함수 명세

- 백엔드: `backend/src/utils/parseDate.ts`의 `parseDateToKebabCase`
- 프론트엔드: `frontend/app/utils/page/repo-communication-retry.ts`의 `shouldRetryRepoCommunication`
- 설정: `docs/typedoc.backend.json`, `docs/typedoc.frontend.json`

원본 `.ts` 파일의 `/** ... */` 주석을 수정합니다. `@param`, `@returns`,
`@remarks`, `@throws`, `@example`로 입력 조건, 경계값, 예외와 사용 예시를 기록합니다.
TypeDoc은 함수를 실행하거나 동작 규칙을 추론하지 않습니다.
날짜 모듈은 같은 파일의 다른 공개 함수도 함께 문서화합니다.

문서 전용 tsconfig는 각 프로젝트 설정을 상속하고 예시 파일과 그 의존성만 분석합니다.
대상을 늘릴 때 TypeDoc의 `entryPoints`와 문서용 tsconfig의 `include`를 함께 추가합니다.

## 변경 반영

코드 주석이나 API 정의를 바꾼 뒤 별도 터미널에서 실행합니다.

```sh
npm --prefix docs run generate
```

생성된 Markdown과 OpenAPI JSON은 직접 수정하지 않습니다. 생성 결과와 캐시는
Git에서 제외되며 `dev` 실행 전 다시 생성됩니다. 가이드 Markdown은 저장 즉시 반영됩니다.
검색은 가이드와 함수 문서를 대상으로 하며 Scalar 내부 API 검색은 별도로 제공됩니다.
