# 프론트엔드 AGENTS.md


## 컴포넌트 및 UI 구현 및 수정

컴포넌트 구현 또는 수정을 요구하면 `$component-work-skill` 스킬을 호출할 것


## Storybook 테스트

스토리북을 만들거나 수정하는 모든 상황에서는 `/docs/frontend/Storybook-guide.md` 를 확인할 것


## 폴더 및 파일 구조 재개편 주의사항

파일 구조 개편을 요구할 때 페이지 컴포넌트는 routes.ts에 등록된 경로도 변경시킬 것


## E2E 테스트 생성 및 수정 규칙

E2E 테스트 코드 생성, 수정, 점검 등을 요청받을 경우 `/docs/frontend/E2E-guide.md`를 숙지하여 작성할 것


## Zod 관리 규칙

- frontend에서 내려오는 모든 응답은 zod로 관리하고 올바르게 왔는지 검증해야 합니다. 이는 `/types/response` 에서 관리합니다.
- 그 외 필요에 의해 만든 zod 스키마는 z.infer로 추론한 타입과 함께 묶어서 관리합니다.




## API 연동 규칙

1. 실시간성이 매우 중요한 데이터, 또는 별다른 지시가 있는 게 아니라면 `useQuery`로 서버상태를 캐싱하여 재활용하세요. 지시가 없다면 기본 staleTime은 5분, retry는 3회입니다.
2. 도무지 useQuery 훅을 쓸 수가 없는 fetch라면 (예를 들면 순수 js 함수에서 호출해야 하는 등인 경우, useEffect에서만 호출해야 하는 코드인 경우 등) 그냥 쓰지 말고 일반 fetch 쓰세요.
3. 연동작업을 할 때 기존 컴포넌트 코드를 최소로 수정하세요
4. 컴포넌트 본문에서 호출하게 되는 모든 useQuery 또는 fetch관련 코드는 반드시 커스텀 훅으로 분리하여 /hook/api 폴더 내에 작성하세요.
5. 모든 Tanstack query의 쿼리 키는 `app/types/queryKey/query-key-enum.ts` 에서 관리하고 이를 돌려쓰세요. 또한 enum 위쪽에는 각 쿼리키가 무슨 api와 관련있는지도 설명 주석으로도 작성하세요.설명 주석의 예시는 다음과 같습니다.

```ts
/**
 * - AUTH_CHECK : 인증 체크입니다.
 *      - endpoint : /api/auth/check
 *      - 비고(필요시) : 로그아웃 시 해당 캐시를 비우시길 바랍니다.
/
```

자세한 건 직접 `query-key-enum`에서 확인해주시길 바랍니다.
