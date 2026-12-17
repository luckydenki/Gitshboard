import { RepoDashboardCommitStatusGroup } from "~/components/page/repo-dashboard/group/RepoDashboardCommitStatus";
import { useParams } from "react-router";
import {
    useRepoDashboardCommitStatusOverview,
    useRepoDashboardCommitStatusRecords,
} from "~/hooks/api/useRepoDashboardCommitStatus";
import { completeCommitValue } from "~/utils/page/repo-commit-status";

/** 저장소 기본 브랜치의 완료된 최근 기간 커밋 현황입니다. */
export default function RepoDashboardCommitStatusSection() {
    const { owner, repo } = useParams();
    const overviewQuery = useRepoDashboardCommitStatusOverview(owner, repo);
    const recordsQuery = useRepoDashboardCommitStatusRecords(owner, repo);
    const overview = overviewQuery.data;
    const yearly = overview && completeCommitValue(overview.yearly);
    const total = yearly?.count ?? null;
    const partial =
        overview &&
        [
            overview.yearly,
            overview.periods,
            overview.weekly,
            overview.codeChange,
            overview.timeOfDay,
        ].some((metric) => metric.status !== "complete");

    return (
        <section
            aria-label="커밋 현황"
            className="flex min-w-0 flex-col gap-6">
            {overviewQuery.isLoading ? (
                <RepoDashboardCommitStatusGroup.QueryState state="loading" />
            ) : overviewQuery.isError || !overview ? (
                <RepoDashboardCommitStatusGroup.QueryState
                    state="error"
                    onRetry={() => overviewQuery.refetch()}
                />
            ) : partial ? (
                <RepoDashboardCommitStatusGroup.QueryState
                    state="partial"
                    onRetry={() => overviewQuery.refetch()}
                />
            ) : total === 0 ? (
                <RepoDashboardCommitStatusGroup.QueryState state="empty" />
            ) : (
                <>
                    <RepoDashboardCommitStatusGroup.SummarySection overview={overview} />
                    <RepoDashboardCommitStatusGroup.ChartsSection overview={overview} />
                </>
            )}
            <RepoDashboardCommitStatusGroup.RecordsList
                records={recordsQuery.data}
                loading={recordsQuery.isLoading}
                error={recordsQuery.isError}
                onRetry={() => recordsQuery.refetch()}
            />
        </section>
    );
}
