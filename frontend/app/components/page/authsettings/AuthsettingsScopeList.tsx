import { useState } from "react";
import Checkbox from "~/components/common/UI/input/Checkbox";
import QuestionCircle from "~/components/common/UI/notice/QuestionCircle";
import { oauthReadScopes, type OAuthReadScope } from "~/data/authsettings";


type AuthsettingsScopeListProps = {
    scopes?: readonly (typeof oauthReadScopes)[number][];
    selected: readonly OAuthReadScope[];
    onToggle: (scope: OAuthReadScope) => void;
};

type AuthsettingsScopeItemProps = {
    permission: (typeof oauthReadScopes)[number];
    checked: boolean;
    onToggle: (scope: OAuthReadScope) => void;
};



export const AuthsettingsScopeItem = ({
    permission,
    checked,
    onToggle,

}: AuthsettingsScopeItemProps) => {
    
    const [isVisible, setIsVisible] = useState(false);
    
    return(
    <li className="flex flex-nowrap">
            <Checkbox
                label={permission.title}
                value={permission.scope}
                onClick={()=>{}}
                name={permission.title}
                defaultChecked={checked}
            >
                   
                <QuestionCircle>
                    {permission.description}
                </QuestionCircle>
            </Checkbox>
    </li>
)
}




export default function AuthsettingsScopeList({
    scopes = oauthReadScopes,
    selected,
    onToggle,
}: AuthsettingsScopeListProps) {
    return (
        <ul className="w-full flex gap-8">
            {scopes.map((permission) => (
                <AuthsettingsScopeItem
                    key={permission.scope}
                    permission={permission}
                    checked={selected.includes(permission.scope)}
                    onToggle={onToggle}
        
                />
            ))}
        </ul>
    );
}
