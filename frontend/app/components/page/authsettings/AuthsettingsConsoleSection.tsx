import { oauthCategories, oauthReadScopes } from "~/data/authsettings";
import useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";
import AuthsettingsScopeList from "./AuthsettingsScopeList";
import AuthsettingsActionsFooter from "./AuthsettingsActionsFooter";
import { useMutation } from "@tanstack/react-query";

const permissionMutation = async (e: FormData) => {};

export default function AuthsettingsConsoleSection() {
    const draft = useAuthsettingsDraft();
    const { mutate } = useMutation({
        mutationFn: permissionMutation,
        onSuccess: () => {
            console.log("mutation success");
        },
        onError: (e) => {
            console.error("mutation failed");
        },
    });

    return (
        <form
            className="flex h-full flex-col justify-between"
            aria-label="설정 콘솔"
            onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                mutate(formData);
            }}>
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
        </form>
    );
}
