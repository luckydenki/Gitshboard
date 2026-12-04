import type { ReactNode } from "react";

type UserDashboardDevelopStyleFullPanelLayoutProps = {
    children: ReactNode;
};

export default function UserDashboardDevelopStyleFullPanelLayout({
    children,
}: UserDashboardDevelopStyleFullPanelLayoutProps) {
    return <div className="bg-panel col-span-full rounded-lg p-4">{children}</div>;
}
