/** GitHub OAuth Apps scopes 문서 기준. PAT/GitHub App permissions와 구분합니다. */
export const oauthReadScopes = [
    {
        scope: "read:user",
        title: "프로필",
        description: "프로필 정보를 읽습니다.",
        category: "계정",
        use: "프로필과 사용자 대시보드",
    },
    {
        scope: "user:email",
        title: "이메일",
        description: "비공개 이메일 주소를 조회합니다.",
        category: "계정",
        use: "연락처 확인이 필요한 경우",
    },
    {
        scope: "read:org",
        title: "조직과 팀",
        description: "조직·팀 멤버십과 조직 프로젝트를 읽습니다.",
        category: "협업",
        use: "소속 조직과 팀 확인",
    },
    {
        scope: "read:project",
        title: "프로젝트",
        description: "사용자·조직 프로젝트를 읽습니다.",
        category: "협업",
        use: "프로젝트 현황 확인",
    },
    {
        scope: "read:packages",
        title: "패키지",
        description: "접근 가능한 패키지를 내려받습니다.",
        category: "개발",
        use: "패키지 다운로드·설치",
    },
    {
        scope: "read:public_key",
        title: "SSH 공개 키",
        description: "공개 키 목록과 상세 정보를 읽습니다.",
        category: "개발",
        use: "등록한 공개 키 확인",
    },
    {
        scope: "read:gpg_key",
        title: "GPG 키",
        description: "GPG 키 목록과 상세 정보를 읽습니다.",
        category: "개발",
        use: "서명용 공개 키 확인",
    },
    {
        scope: "read:audit_log",
        title: "감사 로그",
        description: "감사 로그 데이터를 읽습니다.",
        category: "관리",
        use: "조직 보안 활동 확인",
    },
    {
        scope: "read:enterprise",
        title: "Enterprise 프로필",
        description: "Enterprise 프로필을 읽습니다. 구성원·조직 프로필은 제외됩니다.",
        category: "관리",
        use: "Enterprise 환경 전용",
    },
    {
        scope: "read:repo_hook",
        title: "저장소 웹훅",
        description: "저장소 웹훅을 조회하고 ping할 수 있습니다.",
        category: "관리",
        use: "조회 외 ping 권한도 포함",
        caution: true,
    },
] as const;

export type OAuthReadScope = (typeof oauthReadScopes)[number]["scope"];
export const oauthCategories = ["계정", "협업", "개발", "관리"] as const;
export const oauthScopeSource =
    "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps";

export const authsettingsConcepts = [
    {
        id: "1",
        title: "설정 콘솔",
        description: "모든 권한을 한눈에 확인하고 세밀하게 선택하세요.",
    },
    {
        id: "2",
        title: "목적별 컬렉션",
        description: "필요한 데이터부터 고르고 접근 범위를 살펴보세요.",
    },
    {
        id: "3",
        title: "단계별 가이드",
        description: "하나씩 이해하고 나에게 맞는 권한을 구성하세요.",
    },
] as const;
