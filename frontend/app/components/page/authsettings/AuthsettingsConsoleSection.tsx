import { oauthCategories, oauthReadScopes } from "~/data/authsettings";
import useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";
import AuthsettingsScopeList from "./AuthsettingsScopeList";
import AuthsettingsActionsFooter from "./AuthsettingsActionsFooter";

export default function AuthsettingsConsoleSection() {
    const draft = useAuthsettingsDraft();
    return (
        <section
            className="flex flex-col h-full justify-between"
            aria-label="설정 콘솔">
            <div className="flex flex-col gap-4">
                {oauthCategories.map((category) => (
                    <section
                        key={category}
                        className="flex gap-6">
                        <h3 className="text-lg text-nowrap">{category}</h3>
                        <AuthsettingsScopeList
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
