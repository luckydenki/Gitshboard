import RepoDashboardReadmeArticle from "../RepoDashboardReadmeArticle";
import RepoDashboardReadmeQueryState, {
    RepoDashboardReadmeSkeleton,
    RepoDashboardReadmeRetry,
    RepoDashboardReadmeEmpty,
} from "../RepoDashboardReadmeQueryState";

export const RepoDashboardReadmeGroup = {
    Article: RepoDashboardReadmeArticle,
    QueryState: RepoDashboardReadmeQueryState,
    Skeleton: RepoDashboardReadmeSkeleton,
    Retry: RepoDashboardReadmeRetry,
    Empty: RepoDashboardReadmeEmpty,
};
