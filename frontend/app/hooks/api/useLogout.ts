/**
 * useLogout: 프로필 메뉴에서 사용할 로그아웃 요청 함수를 제공한다.
 * @returns logout 함수. POST /api/auth/logout을 쿠키와 함께 호출하고 원본 응답을 반환한다.
 * @example const { logout } = useLogout(); const response = await logout();
 * @see frontend/test/header-profile-logout.test.tsx
 */
export default function useLogout() {
    /**
     * logout: 성공·실패 응답을 호출자에게 전달하여 기존 UI 처리를 유지한다.
     * @returns 로그아웃 HTTP 응답. 네트워크 오류는 호출자에게 전파한다.
     * @example const response = await logout(); if (response.ok) navigate("/");
     * @see frontend/test/header-profile-logout.test.tsx
     */
    const logout = () => fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    return { logout };
}
