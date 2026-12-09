import { FiCheck, FiInfo } from "react-icons/fi";
import { tv, type VariantProps } from "tailwind-variants";
import { oauthReadScopes, type OAuthReadScope } from "~/data/authsettings";

const scopeLabelTV = tv({
    base: "flex gap-2 w-48 items-center",
    variants: { compact: { true: "py-3!", false: "" } },
});

type AuthsettingsScopeListProps = VariantProps<typeof scopeLabelTV> & {
    scopes?: readonly (typeof oauthReadScopes)[number][];
    selected: readonly OAuthReadScope[];
    onToggle: (scope: OAuthReadScope) => void;
};

export default function AuthsettingsScopeList({
    scopes = oauthReadScopes,
    selected,
    onToggle,
    compact = false,
}: AuthsettingsScopeListProps) {
    return (
        <ul className="w-full flex gap-16">
            {scopes.map((permission) => (
                <AuthsettingsScopeItem
                    key={permission.scope}
                    permission={permission}
                    checked={selected.includes(permission.scope)}
                    onToggle={onToggle}
                    compact={true}
                />
            ))}
        </ul>
    );
}

type AuthsettingsScopeItemProps = VariantProps<typeof scopeLabelTV> & {
    permission: (typeof oauthReadScopes)[number];
    checked: boolean;
    onToggle: (scope: OAuthReadScope) => void;
};

export const AuthsettingsScopeItem = ({
    permission,
    checked,
    onToggle,
    compact = false,
}: AuthsettingsScopeItemProps) => (
    <li className="flex py-md">
        <label className={scopeLabelTV({ compact })}>
            <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(permission.scope)}
                className="accent-primary size-4  cursor-pointer"
            />
            <span className="flex min-w-0 flex-1 gap-2">
                <span className="flex flex-wrap items-center gap-2">
                    <strong className="font-medium">{permission.title}</strong>
                    {!compact && <code className="authsettings-code">{permission.scope}</code>}
                </span>
                {!compact && (
                    <span className="text-sm text-gray-500">{permission.description}</span>
                )}
                {compact && permission.scope === "user:email" && (
                    <span className="text-xs text-gray-500">비공개 이메일 포함</span>
                )}
                {compact && permission.scope === "read:enterprise" && (
                    <span className="text-xs text-gray-500">Enterprise 환경 전용</span>
                )}
                {compact && "caution" in permission && (
                    <span className="text-xs text-gray-500">웹훅 ping 권한 포함</span>
                )}
            </span>
            {!compact && (
                <span className="authsettings-scope-kind">
                    {"caution" in permission ? (
                        <>
                            <FiInfo aria-hidden="true" /> ping 포함
                        </>
                    ) : (
                        <>
                            <FiCheck aria-hidden="true" /> 읽기
                        </>
                    )}
                </span>
            )}
        </label>
    </li>
);
