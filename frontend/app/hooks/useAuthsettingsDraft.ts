import { useState, type SubmitEventHandler } from "react";
import type { GithubReadScope, GithubReadScopeArray } from "~/types/github-Oauth";

/** 디자인 비교용 로컬 상태이며 실제 토큰의 권한을 나타내지 않습니다. */
export default function useAuthsettingsDraft() {
    const [selected, setSelected] = useState<GithubReadScopeArray>(["read:user"]);
    const [reviewed, setReviewed] = useState(false);

    const OnChangeScopeHandler = (scope: GithubReadScope) => {
        setSelected((current) =>
            current.includes(scope)
                ? current.filter((item) => item !== scope)
                : [...current, scope],
        );
        setReviewed(false);
    };
    const OnClickResetHandler = () => {
        setSelected(["read:user"]);
        setReviewed(false);
    };
    const OnClickReviewHandler: SubmitEventHandler<Element> = (e) => {
        e.preventDefault();
        setReviewed(true);
    };
    return { selected, reviewed, OnChangeScopeHandler, OnClickResetHandler, OnClickReviewHandler };
}
