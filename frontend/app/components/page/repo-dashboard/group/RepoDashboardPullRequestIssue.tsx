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
import RepoPrIssueDuration from "../RepoPrIssueDuration";
import RepoPrIssueMetricArticle, {
    RepoPrIssueMetricSkeleton,
    RepoPrIssueMetricRetry,
    RepoPrIssueStatsList,
} from "../RepoPrIssueMetricArticle";
import RepoIssueFlowChart from "../RepoIssueFlowChart";

export const RepoDashboardPullRequestIssueGroup = {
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
    PrIssue: {
        Duration: RepoPrIssueDuration,
        MetricArticle: RepoPrIssueMetricArticle,
        MetricSkeleton: RepoPrIssueMetricSkeleton,
        MetricRetry: RepoPrIssueMetricRetry,
        StatsList: RepoPrIssueStatsList,
    },
    IssueFlowChart: RepoIssueFlowChart,
};
