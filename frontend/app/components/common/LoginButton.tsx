import { SiGithub } from "@icons-pack/react-simple-icons";
import { handleOAuthLogin } from "~/utils/common/Oauth";

export default function LoginButton() {
    return (
        <button
            className={`hover:ring-primary bg-github-black flex gap-2 rounded-full px-4 py-2 text-white not-lg:p-1 hover:cursor-pointer hover:ring-2`}
            onClick={() => {
                handleOAuthLogin(["read:user"]);
            }}>
            <SiGithub aria-label="깃허브 Oauth 로그인 버튼" />
            <span className="not-lg:hidden">깃허브 로그인</span>
        </button>
    );
}
