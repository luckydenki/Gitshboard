# 프론트엔드 ESLint 도입 체크리스트

기준 문서: [Component-guide.md](../docs/frontend/Component-guide.md)

체크된 항목은 ESLint 규칙 구현 및 테스트를 완료한 항목이다. 기존 컴포넌트의 위반 사항을 모두 수정했다는 의미는 아니다.

## 정적 검사로 구현 가능한 항목

- [x] **대표 컴포넌트 export 형식** — 일반 컴포넌트의 대표 export는 이름이 있는 `export default function`으로 작성한다. 그룹 객체 파일, 훅, 유틸, 타입 파일은 검사 대상에서 제외한다. (기본 규칙 1)
- [x] **부가 컴포넌트 export 형식** — 같은 파일에서 추가로 export하는 컴포넌트는 `export const 이름 = () => {}` 형태로 작성한다. 타입·상수·일반 함수 export는 컴포넌트 검사에서 제외한다. (기본 규칙 2)
- [x] **API 코드의 위치** — 컴포넌트 파일에서 직접 `fetch`를 호출하거나 `useQuery`를 구성하지 않고 `app/hooks/api`의 훅으로 분리하도록 검사한다. 프로젝트에서 사용하는 네트워크 함수와 query 훅의 import 별칭도 추적한다. 다른 함수를 거치는 간접 호출은 별도 분석이 필요하다. (기본 규칙 3)
- [x] **Props 이름과 선언 위치** — 컴포넌트 매개변수에 명시하는 props 타입은 같은 파일의 `컴포넌트명Props` 선언을 사용하도록 검사한다. 여러 컴포넌트가 있으면 각 컴포넌트의 타입을 따로 선언한다. (기타 사항)
- [x] **그룹 파일 경로와 export 이름** — `components/page/{페이지}/group/{페이지명}.tsx`에서 `{페이지명}Group`을 named export하도록 검사한다. 그룹 객체 파일에는 대표 컴포넌트의 default export 규칙을 적용하지 않는다. (페이지 컴포넌트 그룹핑)
- [x] **그룹 객체의 구성** — 그룹은 중첩 객체와 import한 컴포넌트 참조로만 구성한다. 그룹 내부의 컴포넌트 선언, 함수 호출, Context 생성 등은 허용하지 않는다. 기존 컴포넌트가 자체적으로 사용하는 Context까지 제한하지 않는다. (페이지 컴포넌트 그룹핑)
- [x] **그룹의 값 타입** — 그룹의 말단 값은 컴포넌트 참조인지 검사하고, 타입과 일반 유틸 함수는 포함하지 않는다. TypeScript 타입 정보와 export 선언 분석을 함께 사용하며, 함수 이름만으로 판정하지 않는다. (페이지 컴포넌트 그룹핑)

## 프로젝트 기준을 정하면 구현 가능한 항목

- [ ] **컴포넌트 파일 위치** — 라우트에 등록된 컴포넌트는 `app/routes`, 분리된 일반 컴포넌트는 `app/components`에 있는지 검사한다. 라우트 설정을 읽어 라우트 컴포넌트와 일반 컴포넌트를 구분해야 한다. (components와 routes 폴더 1)
- [ ] **중첩 라우트의 폴더 구조** — 라우트 설정의 중첩 관계와 파일 경로를 비교한다. 경로 없는 레이아웃, index 라우트, 동적 세그먼트의 처리 기준을 먼저 정한다. (components와 routes 폴더 3)
- [ ] **라우트 컴포넌트 이름** — 실제 URL의 정적 세그먼트를 PascalCase로 연결한 이름인지 검사한다. 동적 세그먼트는 제외하며 index·레이아웃·루트 라우트의 작명 기준을 정한다. (작명 규칙 1)
- [ ] **페이지 컴포넌트 이름의 접두사** — 페이지 폴더와 라우트의 대응표를 기준으로 페이지 컴포넌트의 접두사를 검사한다. 컴포넌트의 목적·행위가 이름에 적절히 표현되었는지는 리뷰로 확인한다. (작명 규칙 2)
- [ ] **이벤트 핸들러 이름과 위치** — JSX 이벤트 prop에 전달하는 로컬 함수의 이름과 선언 위치를 검사한다. 인라인 콜백, props로 전달받은 콜백, 외부 훅이 반환한 핸들러의 허용 범위를 먼저 정한다. (기본 규칙 6)
- [ ] **라우트의 `main` 루트** — 화면을 반환하는 라우트 컴포넌트의 JSX 루트가 `main`인지 검사한다. Fragment 안의 메타데이터, 레이아웃 컴포넌트, 로딩·에러 분기, redirect 전용 라우트의 예외를 정한다. (기본 규칙 9)
- [ ] **라우트의 메타데이터** — `title`과 `meta` 제공 여부를 검사한다. JSX 태그와 React Router의 `meta` export 중 허용할 방식 및 부모 라우트에서 상속하는 경우의 기준을 정한다. 단순 태그 존재 검사로 모든 실행 경로의 제공을 보장할 수는 없다. (기본 규칙 10)
- [ ] **컴포넌트 파일 길이** — 컴포넌트 파일의 200줄 제한을 검사한다. 스켈레톤·로딩·재시도·에러 컴포넌트의 같은 파일 유지 규칙이 우선하므로, 해당 예외와 빈 줄·주석의 집계 기준을 먼저 정한다. (분리 규칙 1, 4)
- [ ] **리스트와 아이템의 같은 파일 배치** — `List`·`Item` 이름 및 실제 참조 관계로 짝이 식별되는 컴포넌트가 같은 파일에 있는지 검사한다. 200줄 초과 시 분리 허용 조건을 반영한다. 이름만으로 관계를 단정하지 않는다. (분리 규칙 3)
- [ ] **상태 컴포넌트의 배치** — 대표 컴포넌트와 연결된 스켈레톤·로딩·재시도·에러 컴포넌트가 별도 컴포넌트로 선언되고 같은 파일에 있는지 검사한다. 상태 컴포넌트와 대표 컴포넌트의 대응 기준이 필요하다. (분리 규칙 4)
- [ ] **차트 컴포넌트 분리** — ECharts 렌더러를 사용하는 파일이 차트 전용 컴포넌트인지 검사한다. 데이터 로직과 차트 이외 UI를 어느 범위까지 허용할지 정한다. ECharts가 특정 스타일을 지원하지 않는지는 자동 판정 대상에서 제외한다. (기본 규칙 8, 분리 규칙 5)
- [ ] **역할별 suffix** — 대표 JSX 요소와 역할을 식별할 수 있는 컴포넌트에 `Section`, `Article`, `Header`, `Footer`, `Nav`, `Aside`, `List`, `Item`, `Button`, `Submit`, `Radio`, `Checkbox`, `Skeleton`, `Retry`, `Error`, `Layout`, `Chart` 등의 suffix를 검사한다. 복합 UI, 래퍼 컴포넌트, 차트 종류별 suffix는 대응 기준을 먼저 정한다. 공통 컴포넌트의 접두사는 강제하지 않는다. (작명 규칙 3~11)
- [ ] **페이지 그룹 존재와 컴포넌트 포함 여부** — 페이지 폴더별 그룹 파일과 export된 컴포넌트 목록을 비교한다. 함께 export된 상태 컴포넌트도 포함한다. 여러 파일과 export 관계를 읽는 사용자 정의 규칙이 필요하며, 그룹의 import 경로는 순환 참조 없이 분석한다. (페이지 컴포넌트 그룹핑)
- [ ] **하위 도메인 그룹핑과 접두사 제거** — 페이지별 하위 도메인 목록을 기준으로 중첩 객체와 프로퍼티 이름을 검사한다. 예: `RepoDashboardGroup.ProjectStatus.BranchesPanel`. 단독 컴포넌트는 최상위에 허용하며, 도메인의 의미를 이름만으로 자동 추론하지 않는다. (페이지 컴포넌트 그룹핑)

## 규칙 구현 전에 확인할 가이드의 모호한 부분

- [ ] **핸들러 작명 오타 확인** — 본문은 `On(이벤트)(행동)andler`, 예시는 `OnChangeSearchHandler`다. 실제 적용할 형식을 확정한다.
- [ ] **입력 컴포넌트 suffix 확정** — 가이드의 `inputField → input`을 `Input` 또는 `InputField` 중 어느 형태로 적용할지 확인한다.
- [ ] **파일 길이 경계 확정** — “200줄 이상”과 “200줄 초과” 표현을 통일해 정확히 200줄인 파일의 처리 기준을 정한다.
- [x] **여러 컴포넌트의 Props 타입 처리** — 각 컴포넌트에 `컴포넌트명Props`를 선언한다. 예: `GitHubBlogPostListProps`, `GitHubBlogPostItemProps`. 제네릭 컴포넌트는 `컴포넌트명Props<T>`를 사용한다.
- [ ] **그룹 말단의 허용 범위 확정** — 함수 컴포넌트 외에 `memo`, `forwardRef`, `lazy`로 감싼 컴포넌트도 허용할지 정한다.

## ESLint만으로 확정하기 어려운 항목

- 순수 함수 여부 및 서버 응답의 UI용 재가공 여부는 외부 상태·부작용·데이터 의미에 대한 판단이 필요하다. 알려진 API 호출이나 경로 위반은 검사할 수 있지만, 모든 로직을 정확하게 분류할 수는 없다. (기본 규칙 4, 5)
- `common`, `page`, `compound` 중 적절한 소속인지, 시맨틱 태그가 문맥에 맞는지, 어느 영역을 독립 컴포넌트로 분리해야 하는지는 설계 리뷰가 필요하다. (폴더 분류, 기본 규칙 7, 분리 규칙 2)
- “그룹핑만 요청받았을 때 사용처를 변경하지 않는다”는 작업 범위 규칙이다. ESLint는 사용자 요청을 알 수 없으므로 변경 diff와 요청 내용을 리뷰하여 확인한다.
- 직접 import 금지, 지정된 부모 내부에서만 사용, 특정 컴포넌트와 반드시 함께 사용 등의 제약은 현재 가이드에서 요구하지 않으므로 lint 후보에 추가하지 않는다.

## 구현과 실행

- 설정: [eslint.config.ts](../frontend/eslint.config.ts)
- 영역별 설정: [components.ts](../frontend/eslint/configs/components.ts), [api.ts](../frontend/eslint/configs/api.ts), [groups.ts](../frontend/eslint/configs/groups.ts)
- 사용자 정의 규칙: `frontend/eslint/rules/`
- 공통 분석 함수: [components.ts](../frontend/eslint/utils/components.ts)
- 테스트: [component-guide.test.ts](../frontend/eslint/test/component-guide.test.ts)

`frontend` 디렉터리에서 실행한다.

```sh
npm run linter
npm run linter:fix
npm run linter:fix-dry
npm run test:linter
npx tsc -p tsconfig.eslint.json --noEmit
```

`linter:fix`, `linter:fix-dry`는 백엔드와 같은 명령 구조로 제공한다. 현재 7개 규칙은 컴포넌트 동작에 영향을 줄 수 있어 자동 수정기를 제공하지 않는다. 기존 Vitest 설정에도 `eslint` 프로젝트를 추가했다.

### 검사 범위와 한계

- 컴포넌트 export·Props 규칙은 `app/components/**/*.{ts,tsx}`, `app/routes/**/*.tsx`, `app/root.tsx`에 적용한다. 그룹 파일은 export·Props 규칙에서 제외한다. 훅·유틸·타입 경로 및 `app/old`는 해당 규칙의 검사 대상이 아니다.
- API 규칙은 위 컴포넌트·라우트 경로에서 전역 `fetch`와 `window.fetch`, `globalThis.fetch`, `self.fetch`, TanStack Query의 조회 훅, `dench-fetch` 호출을 검사한다. import 별칭과 namespace import를 추적하며, 로컬에서 가린 이름과 `useQueryClient`는 허용한다. 다른 함수·객체로 재대입한 별칭이나 사용자 정의 네트워크 래퍼까지 재귀 추적하지 않는다.
- 그룹 규칙은 `app/components/page/**/group/**/*.{ts,tsx}`에 적용한다. 페이지 폴더의 kebab-case를 PascalCase로 바꿔 파일명과 export명을 검사한다.
- 일반 컴포넌트는 PascalCase 이름과 TypeScript 반환 타입·선언을 함께 분석하여 일반 유틸 함수를 구분한다. 그룹 값은 import 출처, 타입 전용 import 여부, 호출 시그니처, JSX 반환 선언 및 React의 `ReactNode` 타입 계약을 확인한다. 미해결 import의 `any`·`unknown` 타입은 컴포넌트로 인정하지 않는다.
- JSX 요소·요소 배열·null 반환 함수, JSX와 `children`을 분기 반환하는 래퍼, 명시적 `ReactNode` 반환 함수 및 React의 `memo`·`forwardRef`·`lazy` 컴포넌트 참조를 지원한다. 클래스 컴포넌트 및 임의의 고차 컴포넌트 추론은 지원 범위에 포함하지 않는다.
- Props 규칙은 명시적인 첫 매개변수 타입에 적용한다. 타입이 없는 컴포넌트에 새 타입을 요구하지 않는다. 같은 파일에 선언한 `컴포넌트명Props`의 직접 참조를 허용하며 제네릭 타입 인자도 지원한다. `Props`, 다른 컴포넌트의 props 타입, 인라인 타입, import한 타입의 직접 사용은 보고한다. 공통 타입을 조합해야 한다면 `type CardProps = Pick<SharedProps, "label">`처럼 같은 파일에 해당 컴포넌트의 이름으로 선언한다.
- 이 규칙들은 직접 import 금지나 부모·자식 조합 제약을 추가하지 않는다.

구현 참고: [ESLint 사용자 정의 규칙](https://eslint.org/docs/latest/extend/custom-rules), [typescript-eslint 사용자 정의 규칙과 타입 검사](https://typescript-eslint.io/developers/custom-rules/).
