import RepoDashboardProjectStatusBranchesPanel from "../project-status/RepoDashboardProjectStatusBranchesPanel";
import RepoDashboardProjectStatusChart from "../project-status/RepoDashboardProjectStatusChart";
import RepoDashboardProjectStatusContributorsPanel from "../project-status/RepoDashboardProjectStatusContributorsPanel";
import RepoDashboardProjectStatusDeploymentRhythmPanel from "../project-status/RepoDashboardProjectStatusDeploymentRhythmPanel";
import RepoDashboardProjectStatusDeploymentsPanel from "../project-status/RepoDashboardProjectStatusDeploymentsPanel";
import RepoDashboardProjectStatusFilesPanel from "../project-status/RepoDashboardProjectStatusFilesPanel";
import RepoDashboardProjectStatusFileTypesPanel from "../project-status/RepoDashboardProjectStatusFileTypesPanel";
import RepoDashboardProjectStatusFrameworksPanel from "../project-status/RepoDashboardProjectStatusFrameworksPanel";
import RepoDashboardProjectStatusHealthPanel from "../project-status/RepoDashboardProjectStatusHealthPanel";
import RepoDashboardProjectStatusIssuePrPanel from "../project-status/RepoDashboardProjectStatusIssuePrPanel";
import RepoDashboardProjectStatusLanguagePanel from "../project-status/RepoDashboardProjectStatusLanguagePanel";
import RepoDashboardProjectStatusParticipationPanel from "../project-status/RepoDashboardProjectStatusParticipationPanel";
import RepoDashboardProjectStatusQueryState, {
    RepoDashboardProjectStatusLoading,
    RepoDashboardProjectStatusError,
} from "../project-status/RepoDashboardProjectStatusQueryState";
import RepoDashboardProjectStatusStoragePanel from "../project-status/RepoDashboardProjectStatusStoragePanel";

export const RepoDashboardProjectStatusGroup = {
    BranchesPanel: RepoDashboardProjectStatusBranchesPanel,
    Chart: RepoDashboardProjectStatusChart,
    ContributorsPanel: RepoDashboardProjectStatusContributorsPanel,
    DeploymentRhythmPanel: RepoDashboardProjectStatusDeploymentRhythmPanel,
    DeploymentsPanel: RepoDashboardProjectStatusDeploymentsPanel,
    FilesPanel: RepoDashboardProjectStatusFilesPanel,
    FileTypesPanel: RepoDashboardProjectStatusFileTypesPanel,
    FrameworksPanel: RepoDashboardProjectStatusFrameworksPanel,
    HealthPanel: RepoDashboardProjectStatusHealthPanel,
    IssuePrPanel: RepoDashboardProjectStatusIssuePrPanel,
    LanguagePanel: RepoDashboardProjectStatusLanguagePanel,
    ParticipationPanel: RepoDashboardProjectStatusParticipationPanel,
    QueryState: RepoDashboardProjectStatusQueryState,
    Loading: RepoDashboardProjectStatusLoading,
    Error: RepoDashboardProjectStatusError,
    StoragePanel: RepoDashboardProjectStatusStoragePanel,
};
