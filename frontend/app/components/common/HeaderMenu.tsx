import { useState } from "react";
import { BiMenu } from "react-icons/bi";
import SideTitleLogo from "~/components/common/SideTitleLogo";

import { RouteURL } from "~/routes";
import MenuList from "./UI/layout/MenuList";


export interface HeaderMenuProps {
    logoRedirect?: string;
}

export default function HeaderMenu({ logoRedirect }: HeaderMenuProps) {
    const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);

    const menuData = [
        {
            name: "홈",
            href: "",
        },
        {
            name: "트렌드",
            href: RouteURL.trend,
        },
        {
            name: "검색",
            href: RouteURL.search,
        },
        {
            name: "커뮤니티",
            href: RouteURL.community,
        },
    ];

    return (
        <nav className="flex sm:gap-12">
            <SideTitleLogo href={logoRedirect ?? "/"} />
            <MenuList
                menuData={menuData}
                menuItemType={{
                    placed: "row",
                }}
            />

            <button
                type="button"
                aria-label="메뉴 열기"
                aria-expanded={isHeaderMenuOpen}
                className="relative z-1 cursor-pointer *:sm:hidden"
                onBlur={() => setIsHeaderMenuOpen(false)}
                onClick={() => setIsHeaderMenuOpen(!isHeaderMenuOpen)}>
                <BiMenu size={32} />

                {isHeaderMenuOpen && (
                    <MenuList
                        menuData={menuData}
                        menuItemType={{
                            placed: "col",
                        }}
                    />
                )}
            </button>
        </nav>
    );
}
