import { oauthCategories, oauthReadScopes } from "~/data/authsettings";
import useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";
import AuthsettingsScopeList from "./AuthsettingsScopeList";
import AuthsettingsActionsFooter from "./AuthsettingsActionsFooter";

export default function AuthsettingsCollectionSection() {
    const draft = useAuthsettingsDraft();
    return (
        <section
            className="flex flex-col gap-4"
            aria-label="목적별 컬렉션">
            <div className="authsettings-simple-cards">
                {oauthCategories.map((category) => (
                    <section
                        key={category}
                        className="authsettings-simple-card">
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
