import useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";
import { AuthSettingsScopeSection } from "./AuthsettingsScopeList";
import AuthsettingsActionsFooter from "./AuthsettingsActionsFooter";
import useGithubScopes from "~/hooks/useGithubScopes";
import { handleOAuthLogin } from "~/utils/common/Oauth";
import { GithubReadScopeArraySchema } from "~/types/github-Oauth";

export default function AuthsettingsConsoleSection() {
    const draft = useAuthsettingsDraft();
    const { data: scopes, isLoading } = useGithubScopes();

    if (isLoading) {
        return null;
    }

    return (
        <form
            className="flex h-full flex-col justify-between"
            aria-label="설정 콘솔"
            onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());

                const scopeArr = Object.keys(data).map((key) => {
                    const value = data[key];
                    return value;
                });

                const parseScopeArr = GithubReadScopeArraySchema.parse(scopeArr);
                //console.log(parseScopeArr);
                //mutate(formData);
                handleOAuthLogin(parseScopeArr);
            }}>
            <div className="flex flex-col gap-4">
                <AuthSettingsScopeSection scopes={scopes!} />
            </div>
            <AuthsettingsActionsFooter draft={draft} />
        </form>
    );
}
