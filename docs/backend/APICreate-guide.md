# APICreate GUIDE

해당 문서는 API를 개설해달라고 하는 모든 요청에 대한 기본 지침.



## 공통 규칙

- 모든 최종 응답은 `CommonResponse<T>` 타입으로 작성함
- 모든 최종 에러 응답은 `CommonErrorResponse` 타입으로 작성함. 이를 위한 헬퍼 클래스 `CommonError` 도 존재하며, 필요한 경우에 사용할것.
- API 생성 작업이 끝났다면 각 생성한 api마다 호출 테스트를 수행하여 응답이 정상적으로 도착하는 지 확인하고, API 호출 기록을 남길 것. `/report/api` 폴더 아래 `메서드`+`엔드포인트`.md로 남기면 됨
  - 호출 일시 | 호출 성공 여부 | 응답 시간(호출 성공할 시에만) | 실패 사유(실패했을 시에만)  을 표로 남길 것

## 생성 규칙

1. 이 서비스의 api는 github api를 호출하여 그것을 정제하여 내려보내는 api와 순수한 우리 서버의 서비스 및 기능을 수행하는 api로 나뉜다. 전자 타입을 "github service" 후자 타입을 "server service"로 약칭함.
2. github service는 항상 다음과 같은 절차로 response를 받아올 것
   1. github api를 octokit으로 호출할 것.
   2. graphql의 경우 `GithubGraphqlFetch<T>`함수를 사용하여 호출할 것

활용 예시 (graphql)

```ts
    const response = await GithubGraphqlFetch....  //graphql 방식
    
    const data  :UserInfo = {
       // ...response는 github graphql 규약이므로 우리 서버 규약에 맞게 대입하면 된다.
       // 다만 우리 어플리케이션에 맞게 매핑만 하는 정도면 mapper 레이어를 적극 활용할 것.
       //만약 완전히 동일하다면 그냥 data = response 라고 표현해주면 됨.
    }

    const commonResponse : CommonResponse<UserInfo> = {
        status : 200,
        success : true,
        data
    }

    res.json(commonResponse)
```

(rest 예시)

```ts
    const { data : response }  = await octokit(...)  //rest 방식
    
    const data  :UserInfo = {
  
    }

    const commonResponse : CommonResponse<UserInfo> = {
        status : 200,
        success : true,
        data
    }

    res.json(commonResponse)
```

4. 에러 로직은 `CommonErrorResponse`로 치환시켜서 에러를 보내면 됨.
5. API를 개설 요청할 땐 반드시 다음 정보가 수반되어야 함.

- CommonResponse의 데이터의 타입, 또는 어떤 객체나 데이터가 와야 하는지에 대한 정보
  - api 경로 이름과 메서드
  - (필요한 경우) api에 사용되는 쿼리 파라미터의 정보, 없으면 없다고 할 것
  - (POST, PUT, PATCH의 경우) api에 올라오는 요청 body, 없으면 없다고 할 것

이 정보가 제대로 제공되지 않는다면 작업을 수행하지 말고 요청자에게 물어보거나 추가적인 요청자의 조건을 확인해야 한다.