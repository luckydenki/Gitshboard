import { oauthCategories, oauthReadScopes } from "~/data/authsettings";
import useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";
import AuthsettingsScopeList from "./AuthsettingsScopeList";
import AuthsettingsActionsFooter from "./AuthsettingsActionsFooter";

export default function AuthsettingsConsoleSection() {
    const draft = useAuthsettingsDraft();
    return (
        <section
            className="flex"
            aria-label="설정 콘솔">
            <div className="flex flex-col gap-4">
                {oauthCategories.map((category) => (
                    <section
                        key={category}
                        className="">
                        <h2 className="text-base! font-semibold">{category}</h2>
                        <AuthsettingsScopeList
                            compact
                            scopes={oauthReadScopes.filter((item) => item.category === category)}
                            selected={draft.selected}
                            onToggle={draft.OnChangeScopeHandler}
                        />
                    </section>
                ))}
            </div>
            <AuthsettingsActionsFooter draft={draft} />
        </section>
    );
}
