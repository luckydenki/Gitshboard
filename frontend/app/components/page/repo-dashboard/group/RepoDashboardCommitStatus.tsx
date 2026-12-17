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

export const RepoDashboardCommitStatusGroup = {
    ChartsSection: RepoCommitStatusChartsSection,
    CodeChangeChart: RepoCommitStatusCodeChangeChart,
    QueryState: RepoCommitStatusQueryState,
    Skeleton: RepoCommitStatusSkeleton,
    Error: RepoCommitStatusError,
    RecordsList: RepoCommitStatusRecordsList,
    SummarySection: RepoCommitStatusSummarySection,
    TimeChart: RepoCommitStatusTimeChart,
    WeeklyChart: RepoCommitStatusWeeklyChart,
};
