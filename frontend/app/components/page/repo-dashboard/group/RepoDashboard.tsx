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
import RepoCommitStatusChartsSection from "../RepoCommitStatusChartsSection";
import RepoCommitStatusCodeChangeChart from "../RepoCommitStatusCodeChangeChart";
import RepoCommitStatusQueryState, {
    RepoCommitStatusSkeleton,
    RepoCommitStatusError,
} from "../RepoCommitStatusQueryState";
import RepoCommitStatusRecordsList from "../RepoCommitStatusRecordsList";
import RepoCommitStatusSummarySection from "../RepoCommitStatusSummarySection";
import RepoCommitStatusTimeChart from "../RepoCommitStatusTimeChart";
import RepoCommitStatusWeeklyChart from "../RepoCommitStatusWeeklyChart";
import RepoCommunicationContributorsArticle from "../RepoCommunicationContributorsArticle";
import RepoCommunicationDiscussionExampleSection from "../RepoCommunicationDiscussionExampleSection";
import RepoCommunicationDiscussionStats from "../RepoCommunicationDiscussionStats";
import RepoCommunicationOnboardingExampleSection from "../RepoCommunicationOnboardingExampleSection";
import RepoCommunicationQueryState, {
    RepoCommunicationSkeleton,
    RepoCommunicationRetry,
} from "../RepoCommunicationQueryState";
import RepoCommunicationReleasesArticle from "../RepoCommunicationReleasesArticle";
import RepoDashboardIssueStatsPanels1 from "../RepoDashboardIssueStatsPanels1";
import RepoDashboardIssueStatsPanels2 from "../RepoDashboardIssueStatsPanels2";
import RepoDashboardIssueStatsSection from "../RepoDashboardIssueStatsSection";
import RepoDashboardPopularIssueList, {
    RepoDashboardPopularIssueSkeleton,
    RepoDashboardPopularIssueRetry,
} from "../RepoDashboardPopularIssueList";
import RepoDashboardPullRequestStatsPanels1 from "../RepoDashboardPullRequestStatsPanels1";
import RepoDashboardPullRequestStatsPanels2 from "../RepoDashboardPullRequestStatsPanels2";
import RepoDashboardPullRequestStatsSection from "../RepoDashboardPullRequestStatsSection";
import RepoDashboardReadmeArticle from "../RepoDashboardReadmeArticle";
import RepoDashboardReadmeQueryState, {
    RepoDashboardReadmeSkeleton,
    RepoDashboardReadmeRetry,
    RepoDashboardReadmeEmpty,
} from "../RepoDashboardReadmeQueryState";
import RepoIssueFlowChart from "../RepoIssueFlowChart";
import RepoPrIssueDuration from "../RepoPrIssueDuration";
import RepoPrIssueMetricArticle, {
    RepoPrIssueMetricSkeleton,
    RepoPrIssueMetricRetry,
    RepoPrIssueStatsList,
} from "../RepoPrIssueMetricArticle";
import RepoProfileSection from "../RepoProfileSection";

export const RepoDashboardGroup = {
    ProjectStatus: {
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
    },
    CommitStatus: {
        ChartsSection: RepoCommitStatusChartsSection,
        CodeChangeChart: RepoCommitStatusCodeChangeChart,
        QueryState: RepoCommitStatusQueryState,
        Skeleton: RepoCommitStatusSkeleton,
        Error: RepoCommitStatusError,
        RecordsList: RepoCommitStatusRecordsList,
        SummarySection: RepoCommitStatusSummarySection,
        TimeChart: RepoCommitStatusTimeChart,
        WeeklyChart: RepoCommitStatusWeeklyChart,
    },
    Communication: {
        ContributorsArticle: RepoCommunicationContributorsArticle,
        DiscussionExampleSection: RepoCommunicationDiscussionExampleSection,
        DiscussionStats: RepoCommunicationDiscussionStats,
        OnboardingExampleSection: RepoCommunicationOnboardingExampleSection,
        QueryState: RepoCommunicationQueryState,
        Skeleton: RepoCommunicationSkeleton,
        Retry: RepoCommunicationRetry,
        ReleasesArticle: RepoCommunicationReleasesArticle,
    },
    IssueStats: {
        Panels1: RepoDashboardIssueStatsPanels1,
        Panels2: RepoDashboardIssueStatsPanels2,
        Section: RepoDashboardIssueStatsSection,
    },
    PopularIssue: {
        List: RepoDashboardPopularIssueList,
        Skeleton: RepoDashboardPopularIssueSkeleton,
        Retry: RepoDashboardPopularIssueRetry,
    },
    PullRequestStats: {
        Panels1: RepoDashboardPullRequestStatsPanels1,
        Panels2: RepoDashboardPullRequestStatsPanels2,
        Section: RepoDashboardPullRequestStatsSection,
    },
    Readme: {
        Article: RepoDashboardReadmeArticle,
        QueryState: RepoDashboardReadmeQueryState,
        Skeleton: RepoDashboardReadmeSkeleton,
        Retry: RepoDashboardReadmeRetry,
        Empty: RepoDashboardReadmeEmpty,
    },
    PrIssue: {
        Duration: RepoPrIssueDuration,
        MetricArticle: RepoPrIssueMetricArticle,
        MetricSkeleton: RepoPrIssueMetricSkeleton,
        MetricRetry: RepoPrIssueMetricRetry,
        StatsList: RepoPrIssueStatsList,
    },
    IssueFlowChart: RepoIssueFlowChart,
    ProfileSection: RepoProfileSection,
};
