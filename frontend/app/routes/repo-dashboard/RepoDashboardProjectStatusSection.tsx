import { RepoDashboardGroup } from "~/components/page/repo-dashboard/group/RepoDashboard";
import useRepoDashboardProjectStatusPanels from "~/hooks/api/useRepoDashboardProjectStatusPanels";

export default function RepoDashboardProjectStatusSection() {
    const status = useRepoDashboardProjectStatusPanels();
    return (
        <section
            aria-label="프로젝트 현황"
            className="flex min-w-0 flex-wrap gap-6">
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardGroup.ProjectStatus.LanguagePanel status={status} />
            </div>
            <div className="w-full min-w-0 xl:w-[calc(66.666667%-0.5rem)]">
                <RepoDashboardGroup.ProjectStatus.FilesPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardGroup.ProjectStatus.FrameworksPanel status={status} />
            </div>
            <div className="w-full min-w-0 xl:w-[calc(66.666667%-0.5rem)]">
                <RepoDashboardGroup.ProjectStatus.StoragePanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardGroup.ProjectStatus.FileTypesPanel status={status} />
            </div>
            <div className="w-full min-w-0 xl:w-[calc(66.666667%-0.5rem)]">
                <RepoDashboardGroup.ProjectStatus.IssuePrPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardGroup.ProjectStatus.HealthPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardGroup.ProjectStatus.BranchesPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardGroup.ProjectStatus.DeploymentsPanel status={status} />
            </div>
            <div className="w-full min-w-0">
                <RepoDashboardGroup.ProjectStatus.ParticipationPanel status={status} />
            </div>
            <div className="w-full min-w-0">
                <RepoDashboardGroup.ProjectStatus.ContributorsPanel status={status} />
            </div>
            <div className="w-full min-w-0">
                <RepoDashboardGroup.ProjectStatus.DeploymentRhythmPanel status={status} />
            </div>
        </section>
    );
}
