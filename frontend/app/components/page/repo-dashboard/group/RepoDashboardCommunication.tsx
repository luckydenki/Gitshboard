import RepoCommunicationContributorsArticle from "../RepoCommunicationContributorsArticle";
import RepoCommunicationDiscussionExampleSection from "../RepoCommunicationDiscussionExampleSection";
import RepoCommunicationDiscussionStats from "../RepoCommunicationDiscussionStats";
import RepoCommunicationOnboardingExampleSection from "../RepoCommunicationOnboardingExampleSection";
import RepoCommunicationQueryState, {
    RepoCommunicationSkeleton,
    RepoCommunicationRetry,
} from "../RepoCommunicationQueryState";
import RepoCommunicationReleasesArticle from "../RepoCommunicationReleasesArticle";

export const RepoDashboardCommunicationGroup = {
    ContributorsArticle: RepoCommunicationContributorsArticle,
    DiscussionExampleSection: RepoCommunicationDiscussionExampleSection,
    DiscussionStats: RepoCommunicationDiscussionStats,
    OnboardingExampleSection: RepoCommunicationOnboardingExampleSection,
    QueryState: RepoCommunicationQueryState,
    Skeleton: RepoCommunicationSkeleton,
    Retry: RepoCommunicationRetry,
    ReleasesArticle: RepoCommunicationReleasesArticle,
};
