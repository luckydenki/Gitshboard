import { CommunityGroup } from "~/components/page/community/group/Community";
import { CommonBackground } from "~/components/common/CommonBackground";

export default function Community() {
    return (
        <>
            <title>커뮤니티 - Gitshboard</title>
            <meta
                name="description"
                content="Gitshboard 사용자들과 이야기하고 프로젝트를 소개해 보세요."
            />

            <CommonBackground />
            <CommunityGroup.Main />
        </>
    );
}
