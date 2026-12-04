# APILAYER GUIDE

API를 생성할 때 각 레이어의 역할과 레이어 별 규칙을 설명함

## 레이어 역할

1. 백엔드 레이어는 크게 `routes` `controllers` `services` `client` `repository` `utils` `processors` `mappers` 로 나뉨
2. `routes`는 라우팅을 담당함. 미들웨어의 흐름과 최종적으로는 controller로직을 넣음.
3. `controllers`는 요청을 받고 쿼리나 파라미터를 검증함. 그리고 최종 응답 또는 에러를 담당함
4. `services`는 서비스 로직을 수행하고 응답이 될 **데이터**를 내려보내는 역할을 담당
5. `client`는 외부 서비스, 외부 시스템 API와 교류하는 로직을 수행.
6. `repository`는 우리 서비스의 DB나 저장소와 교류하는 로직을 수행함.
7. `mappers`는 데이터 매핑을 담당. 원천 데이터를 다른 명칭 또는 다른 속성으로 바꿔서 우리 서비스 계약에 맞게 바꿔야 하는 경우에 사용함.
8. `processors`는 원천 데이터를 바탕으로 유도 데이터, 계산 데이터를 만들어야 하는 경우 담당함.
9. `utils`은 유틸리티 성격으로 사용되는 함수들 또는 특정 도메인에서 자주 쓰는 일반적인 순수 함수들을 모아놓음

## 레이어 공통 규칙

1. 각 레이어의 파일명은 (도메인).(레이어).ts 로 작성함
 ex) user의 controllers 레이어 파일명 : `user.controllers.ts`
2. 각 레이어의 폴더는 src 아래에 레이어명을 달고 있는 폴더가 있으니 그 폴더 아래에 작성하면 됨 없으면 만들고
 ex) controllers를 작성해야 하는 경로는 `/backend/src/controllers`
3. `export`  문은 함수 모듈,  타입,  상수와 변수,  Enum을 익스포트 시킬 때 사용하며 즉각적으로 사용한다. 클래스의 경우 5번의 지시를 따른다.  
 ex)

```ts
const a = 3;
const b = 4;
export { a, b }; //(x)
```

```ts
export const a = 3; //(o)
export const b = 4; //(o)
```

4. routes와 utils를 제외한 모든 계층은 클래스로 작성해야 하며, 하나의 파일에는 하나의 클래스만 존재해야 한다.
5. 지시가 없으면 클래스의 export는 객체를 생성하여 그것을 `export default` 시킴으로서 싱글턴 처럼 구현한다. 따라서 `export default`는 항상 아래에 작성하게 된다.

```ts
class RepoServices{
   ...
}

const repoService = new RepoServices();
export default repoService;
```

6. 클래스명은 `도메인`+`레이어명`으로 작성한다.

## 세부 레이어 별 규칙

### utils

1. 특정 도메인 안에서만 존재하는 유틸 함수는 `/backend/src/utils/routes` 폴더 아래에 도메인 별로 모아두고, 클래스로 작성할 것
2. 특정 도메인을 떠나서 범용적으로 쓰이는 함수라면 `/backend/src/utils/common` 아래에 작성하고 클래스가 아닌 모듈 함수로 관리할 것

### utils, mappers, processors 공통 규칙

1. 해당 레이어들의 함수는 순수 함수여야 함.
2. 해당 레이어들의 함수는 jsdoc 형태의 설명을 추가할 것

### client, repository

1. 해당 계층은 하나의 메서드는 하나의 api 또는 하나의 쿼리만 수행하며, 반환된 응답 또는 쿼리 결과를 그대로 반환한다.
2. client의 클래스명은 github api의 경우 `Github`+(도메인)+`Client` 라고 이름을 지음

### controllers, services

- Controller, Service의 도메인 단위는 라우터 파일을 기준으로 한다. 하위 기능을 별도 Controller, Service로 분리하려면 먼저 사용자와 협의해야 한다.
  - 단 기존에 이미 분리된 Controller·Service의 통합 또는 재분리는 별도 지시 없이 수행하지 않는다.
- 해당 레이어의 메서드명은 수행 의도에 따라 다음과 같이 이름을 짓는다.
  - 조회 : get + API엔드포인트, ex: GET api/users =&gt; getUsers
  - 생성 : create + API 엔드포인트 , ex: POST api/users/comment =&gt; createUsersComment
  - 삭제 : delete + API 엔드포인트, ex : DELETE api/repos =&gt; deleteRepos
  - 수정 : update + API 엔드포인트 , ex: PATCH api/users/comment =&gt; updateUsersComment
  - CRUD 로 분류 불가능한 api는 사용자와 논의를 반드시 한 뒤 개설할 것



&nbsp;