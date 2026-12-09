import { oauthScopeSource } from "~/data/authsettings";

export default function AuthsettingsReferenceSection() {
    return (
        <section
            className="authsettings-reference"
            aria-label="OAuth 권한 알아보기">
            <details>
                <summary className="cursor-pointer p-4 font-medium">
                    권한을 선택하기 전에 알아두세요
                </summary>
                <div className="flex flex-col gap-4 px-4 pb-4 text-sm leading-7 text-gray-500">
                    <p>
                        비공개 저장소를 읽기만 하는 OAuth scope는 없습니다. <code>repo</code>는
                        쓰기·관리 접근까지 포함하므로 이 미리보기의 읽기 권한 선택에서 제외했습니다.{" "}
                        <code>public_repo</code>도 쓰기 권한을 포함합니다.
                    </p>
                    <p>
                        <code>read:repo_hook</code>은 이름과 달리 웹훅 ping도 허용합니다.{" "}
                        <code>notifications</code>는 알림 조회와 함께 읽음 처리·구독 변경을
                        허용하므로 읽기 전용으로 분류하지 않습니다.
                    </p>
                    <p>
                        상위 scope가 하위 scope를 포함할 수 있습니다. 예를 들어 <code>user</code>는{" "}
                        <code>user:email</code>을 포함합니다. 이 화면의 선택 수는 GitHub가 정규화한
                        실제 토큰의 scope 수와 다를 수 있습니다.
                    </p>
                    <p>
                        <code>read:enterprise</code>는 Enterprise 환경용입니다. 조직 정책과 사용자가
                        가진 접근 권한에 따라 실제 조회 범위가 제한됩니다. PAT·GitHub App의 세분화된
                        permissions는 OAuth scope와 다릅니다.
                    </p>
                    <a
                        className="authsettings-link"
                        href={oauthScopeSource}
                        target="_blank"
                        rel="noreferrer">
                        GitHub 공식 OAuth scope 문서 ↗
                    </a>
                </div>
            </details>
        </section>
    );
}
