import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter, useLocation } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HeaderProfileButton from "../app/components/common/HeaderProfileButton";
import { QueryKeys } from "../app/types/queryKey/query-key-enum";

vi.mock("../app/hooks/useUserHeader", () => ({
    default: () => ({ data: { login: "tester", avatarUrl: "" }, isLoading: false, isError: false }),
}));

let container: HTMLDivElement;
let root: Root;

const Location = () => <output data-testid="location">{useLocation().pathname}</output>;

beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.spyOn(window, "alert").mockImplementation(() => {});
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
});

afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("프로필 메뉴 로그아웃", () => {
    it.each([204, 500])("HTTP %s 응답의 인증 캐시와 이동 처리", async (status) => {
        const request = vi.fn().mockResolvedValue(new Response(null, { status }));
        vi.stubGlobal("fetch", request);
        const client = new QueryClient();
        client.setQueryData([QueryKeys.AUTH_CHECK], { authenticated: true });

        await act(async () =>
            root.render(
                <QueryClientProvider client={client}>
                    <MemoryRouter initialEntries={["/settings"]}>
                        <HeaderProfileButton />
                        <Location />
                    </MemoryRouter>
                </QueryClientProvider>,
            ),
        );
        await act(async () =>
            container.querySelector<HTMLButtonElement>("button[aria-expanded]")!.click(),
        );
        const logout = [...container.querySelectorAll("button")].find(
            (button) => button.textContent === "로그아웃",
        );
        expect(logout).toBeDefined();
        await act(async () => logout!.click());

        expect(request).toHaveBeenCalledExactlyOnceWith("/api/auth/logout", {
            method: "POST",
            credentials: "include",
        });
        expect(container.querySelector("output")!.textContent).toBe(
            status === 204 ? "/" : "/settings",
        );
        expect(client.getQueryData([QueryKeys.AUTH_CHECK])).toEqual(
            status === 204 ? undefined : { authenticated: true },
        );
        expect(window.alert).toHaveBeenCalledTimes(status === 204 ? 1 : 0);
        client.clear();
    });
});
