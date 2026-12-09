import { NavLink } from "react-router";
import { FiArrowUpRight, FiShield } from "react-icons/fi";
import { authsettingsConcepts, oauthScopeSource } from "~/data/authsettings";

export default function AuthsettingsHeader() {
    return (
        <header className="authsettings-header">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="flex items-center gap-2 text-sm text-gray-500">
                    <FiShield aria-hidden="true" /> 설정 / GitHub 권한
                </p>
                <a
                    className="authsettings-link"
                    href={oauthScopeSource}
                    target="_blank"
                    rel="noreferrer">
                    권한 안내 <FiArrowUpRight aria-hidden="true" />
                </a>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                    <p className="authsettings-eyebrow">YOUR DATA, YOUR CHOICE</p>
                    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                        GitHub 접근 권한
                    </h1>
                    <p className="mt-3 text-gray-500">
                        나의 GitHub 데이터, 필요한 만큼만 연결하세요.
                    </p>
                </div>
                <span className="authsettings-preview">
                    디자인 미리보기 · 실제 권한은 변경되지 않습니다
                </span>
            </div>
            <nav
                aria-label="권한 설정 디자인 비교"
                className="authsettings-concepts">
                {authsettingsConcepts.map((concept) => (
                    <NavLink
                        key={concept.id}
                        to={`/authsettings/${concept.id}`}
                        className="authsettings-concept">
                        <span>0{concept.id}</span> {concept.title}
                    </NavLink>
                ))}
            </nav>
        </header>
    );
}
