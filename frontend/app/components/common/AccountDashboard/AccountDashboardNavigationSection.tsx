import { Link } from "react-router";

type NavigationItemsProps = { menu: string; link: string };

type AccountDashboardNavigationSectionProps = {
    menus: Array<{
        menu: string;
        link: string;
    }>;
};

const NavigationItems = ({ menu, link }: NavigationItemsProps) => {
    return (
        <Link
            to={link}
            className="flex h-8 w-24 cursor-pointer items-center justify-center rounded-lg hover:bg-gray-200">
            {menu}
        </Link>
    );
};

/**
 *
 * @returns
 */
export default function AccountDashboardNavigationSection({
    menus,
}: AccountDashboardNavigationSectionProps) {
    return (
        <section className="border-lg bg-panel flex min-w-sm gap-4 px-4 py-2">
            {menus.map((e) => {
                return (
                    <NavigationItems
                        link={e.link}
                        menu={e.menu}
                        key={e.menu}
                    />
                );
            })}
        </section>
    );
}
