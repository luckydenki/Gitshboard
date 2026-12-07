import { tv, type VariantProps } from "tailwind-variants";

type DashboardLayoutProps = UserDashboardLayoutProps;

type AccountDashboardProfileSectionLayoutProps = {
    children: React.ReactNode;
};

type AccountDashboardProfileArticleLayoutProps = {
    children: React.ReactNode;
};

const dashboardLayout_tv = tv({
    base: "relative flex w-full min-w-0 flex-col gap-8 pt-8 pb-8",
    variants: {
        background: {
            bg: "-mt-32",
            none: "",
        },
    },
    defaultVariants: {
        background: "bg",
    },
});

interface UserDashboardLayoutProps {
    dashboardLayouttv?: VariantProps<typeof dashboardLayout_tv>;
    children: React.ReactNode;
}

export default function DashboardLayout({ dashboardLayouttv, children }: DashboardLayoutProps) {
    return <main className={dashboardLayout_tv(dashboardLayouttv)}>{children}</main>;
}

export const AccountDashboardProfileSectionLayout = ({
    children,
}: AccountDashboardProfileSectionLayoutProps) => {
    return <section className="bg-panel min-w-0 px-8 pt-8">{children}</section>;
};

export const AccountDashboardProfileArticleLayout = ({
    children,
}: AccountDashboardProfileArticleLayoutProps) => {
    return <article className="flex min-w-0 flex-col gap-6 pb-8">{children}</article>;
};
