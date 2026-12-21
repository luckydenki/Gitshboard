import { AuthsettingsGroup } from "~/components/page/authsettings/group/Authsettings";

export default function Permissions() {
    return (
        <div className="bg-panel panel-p-md flex flex-col">
            <title>GitHub 권한 설정 · 설정 콘솔 - Gitshboard</title>
            <meta
                name="description"
                content="전체 권한을 살펴보고 세밀하게 선택하는 GitHub 권한 설정 콘솔입니다."
            />
            <AuthsettingsGroup.CompactHeader />
            <AuthsettingsGroup.ConsoleSection />
        </div>
    );
}
