import { RepoDashboardProjectStatusGroup } from "~/components/page/repo-dashboard/group/RepoDashboardProjectStatus";
import useRepoDashboardProjectStatusPanels from "~/hooks/api/useRepoDashboardProjectStatusPanels";

export default function RepoDashboardProjectStatusSection() {
    const status = useRepoDashboardProjectStatusPanels();
    return (
        <section
            aria-label="프로젝트 현황"
            className="flex min-w-0 flex-wrap gap-6">
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardProjectStatusGroup.LanguagePanel status={status} />
            </div>
            <div className="w-full min-w-0 xl:w-[calc(66.666667%-0.5rem)]">
                <RepoDashboardProjectStatusGroup.FilesPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardProjectStatusGroup.FrameworksPanel status={status} />
            </div>
            <div className="w-full min-w-0 xl:w-[calc(66.666667%-0.5rem)]">
                <RepoDashboardProjectStatusGroup.StoragePanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardProjectStatusGroup.FileTypesPanel status={status} />
            </div>
            <div className="w-full min-w-0 xl:w-[calc(66.666667%-0.5rem)]">
                <RepoDashboardProjectStatusGroup.IssuePrPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardProjectStatusGroup.HealthPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardProjectStatusGroup.BranchesPanel status={status} />
            </div>
            <div className="w-full min-w-0 md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333333%-1rem)]">
                <RepoDashboardProjectStatusGroup.DeploymentsPanel status={status} />
            </div>
            <div className="w-full min-w-0">
                <RepoDashboardProjectStatusGroup.ParticipationPanel status={status} />
            </div>
            <div className="w-full min-w-0">
                <RepoDashboardProjectStatusGroup.ContributorsPanel status={status} />
            </div>
            <div className="w-full min-w-0">
                <RepoDashboardProjectStatusGroup.DeploymentRhythmPanel status={status} />
            </div>
        </section>
    );
}
