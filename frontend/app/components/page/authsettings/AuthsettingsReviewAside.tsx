import { FiArrowRight, FiCheckCircle, FiLock } from "react-icons/fi";
import type useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";

type AuthsettingsReviewAsideProps = { draft: ReturnType<typeof useAuthsettingsDraft> };

export default function AuthsettingsReviewAside({ draft }: AuthsettingsReviewAsideProps) {
    return (
        <aside
            className="authsettings-review"
            aria-label="선택한 권한 요약">
            <FiLock
                className="text-primary"
                size={24}
                aria-hidden="true"
            />
            <p className="authsettings-eyebrow">ACCESS SUMMARY</p>
            <h2 className="text-xl font-semibold!">내가 선택한 접근 범위</h2>
            <div className="flex items-baseline gap-2">
                <strong className="text-5xl font-semibold tracking-tight">
                    {draft.selected.length}
                </strong>
                <span className="text-sm text-gray-500">개의 선택 권한</span>
            </div>
            <p className="text-sm leading-6 text-gray-500">
                공개 프로필·저장소·Gist 조회는 추가 scope 없이도 가능합니다.
            </p>
            {draft.selected.length ? (
                <ul className="flex flex-col gap-2">
                    {draft.selected.map((scope) => (
                        <li key={scope}>
                            <code className="authsettings-code">{scope}</code>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-gray-500">추가 권한을 선택하지 않았습니다.</p>
            )}
            <div className="flex flex-col gap-2">
                <button
                    type="button"
                    className="authsettings-primary"
                    onClick={draft.OnClickReviewHandler}>
                    선택 내용 확인 <FiArrowRight aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className="authsettings-secondary"
                    onClick={draft.OnClickResetHandler}>
                    선택 초기화
                </button>
            </div>
            <p
                className="min-h-12 text-sm leading-6 text-gray-500"
                role="status">
                {draft.reviewed ? (
                    <>
                        <FiCheckCircle
                            className="text-primary mr-2 inline"
                            aria-hidden="true"
                        />
                        {draft.selected.length}개 선택을 확인했습니다. 미리보기이며 GitHub에는
                        적용되지 않았습니다.
                    </>
                ) : (
                    "실제 토큰의 허용 상태가 아닌 선택 예시입니다. 권한 변경에는 GitHub의 승인이 필요합니다."
                )}
            </p>
            <a
                className="authsettings-link"
                href="https://github.com/settings/applications"
                target="_blank"
                rel="noreferrer">
                GitHub에서 연결 관리 ↗
            </a>
        </aside>
    );
}
