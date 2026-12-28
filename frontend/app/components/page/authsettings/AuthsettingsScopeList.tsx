import Checkbox from "~/components/common/UI/input/Checkbox";
import QuestionCircle from "~/components/common/UI/notice/QuestionCircle";
import { oauthReadScopes } from "~/data/authsettings";
import type { GithubReadScopeArray, GithubReadScope } from "~/types/github-Oauth";

/** GitHub OAuth Apps scopes 문서 기준. PAT/GitHub App permissions와 구분합니다. */
export const OauthReadScopesData = [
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

type AuthsettingsScopeItemProps = {
    permission: (typeof oauthReadScopes)[number];
    checked: boolean;
    onToggle?: (scope: GithubReadScope) => void;
};

export const AuthsettingsScopeItem = ({
    permission,
    checked,
    onToggle,
}: AuthsettingsScopeItemProps) => {
    return (
        <li className="flex flex-nowrap">
            <Checkbox
                label={permission.title}
                value={permission.scope}
                onToggle={onToggle ? () => onToggle(permission.scope) : () => {}}
                name={permission.title}
                defaultChecked={checked}>
                <QuestionCircle>{permission.description}</QuestionCircle>
            </Checkbox>
        </li>
    );
};

type AuthSettingsScopeSectionProps = {
    scopes: GithubReadScopeArray;
};

export const AuthSettingsScopeSection = ({ scopes }: AuthSettingsScopeSectionProps) => {
    const OauthCategories = ["계정", "협업", "개발", "관리"] as const;

    return (
        <>
            {OauthCategories.map((category) => (
                <section
                    key={category}
                    className="flex gap-6">
                    <h3 className="text-lg text-nowrap">{category}</h3>
                    <AuthsettingsScopeList
                        category={category}
                        selected={scopes!}
                    />
                </section>
            ))}
        </>
    );
};

type AuthsettingsScopeListProps = {
    category: "계정" | "협업" | "개발" | "관리";
    selected: GithubReadScopeArray;
    onToggle?: (scope: GithubReadScope) => void;
};

export default function AuthsettingsScopeList({
    category,
    selected,
    onToggle,
}: AuthsettingsScopeListProps) {
    const OauthReadScoppeFilterData = OauthReadScopesData.filter((e) => {
        return e.category == category;
    });

    return (
        <ul className="flex w-full gap-8">
            {OauthReadScoppeFilterData.map((permission) => (
                <AuthsettingsScopeItem
                    key={permission.scope}
                    permission={permission}
                    checked={selected.includes(permission.scope satisfies GithubReadScope)}
                    onToggle={onToggle}
                />
            ))}
        </ul>
    );
}
