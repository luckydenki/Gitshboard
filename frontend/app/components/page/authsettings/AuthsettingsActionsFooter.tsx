import Button from "~/components/common/UI/input/Button";
import { oauthScopeSource } from "~/data/authsettings";
import type useAuthsettingsDraft from "~/hooks/useAuthsettingsDraft";

type AuthsettingsActionsFooterProps = { draft: ReturnType<typeof useAuthsettingsDraft> };

export default function AuthsettingsActionsFooter({ draft }: AuthsettingsActionsFooterProps) {
    return (
        <footer className="flex justify-between">
                <div className="flex flex-col gap-2 py-2 leading-6 text-gray-500">
                    <p>공개 프로필·저장소·Gist는 추가 권한 없이 조회할 수 있습니다.</p>
                    <p>비공개 저장소용 OAuth 권한인 repo는 쓰기 권한도 포함합니다.</p>
                    <a
                        className="hover:underline"
                        href={oauthScopeSource}
                        target="_blank"
                        rel="noreferrer">
                        권한 상세 안내 ↗
                    </a>
                </div>


            <div className="flex flex-wrap items-center justify-end gap-3">
                <span
                    className="mr-auto text-sm text-gray-500"
                    role="status">
                    {draft.reviewed ? `${draft.selected.length}개 선택을 확인했습니다.` : ""}
                </span>
        
                <Button
                    type="submit"
                    rounded="lg"
                    onClick={draft.OnClickReviewHandler}>
                    선택 내용 확인
                </Button>
            
            </div>
        </footer>
    );
}
