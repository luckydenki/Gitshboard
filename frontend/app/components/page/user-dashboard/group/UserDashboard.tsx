import UserDashboardActivityArticle from "../UserDashboardActivityArticle";
import UserDashboardCommitArticle from "../UserDashboardCommitArticle";
import UserDashboardContributionCalendarArticle from "../UserDashboardContributionCalendarArticle";
import UserDashboardDevelopStyleActivityRhythm from "../UserDashboardDevelopStyleActivityRhythm";
import UserDashboardDevelopStyleCodeStyle from "../UserDashboardDevelopStyleCodeStyle";
import UserDashboardDevelopStyleCollaborationStyle from "../UserDashboardDevelopStyleCollaborationStyle";
import UserDashboardDevelopStyleFullPanelLayout from "../UserDashboardDevelopStyleFullPanelLayout";
import UserDashboardDevelopStyleHourlyChart from "../UserDashboardDevelopStyleHourlyChart";
import UserDashboardDevelopStyleLanguageChart from "../UserDashboardDevelopStyleLanguageChart";
import UserDashboardDevelopStyleQueryState from "../UserDashboardDevelopStyleQueryState";
import UserDashboardDevelopStyleWeeklyChart from "../UserDashboardDevelopStyleWeeklyChart";
import UserDashboardFollowSection from "../UserDashboardFollowSection";
import UserDashboardInterestsRecommendationsSection from "../UserDashboardInterestsRecommendationsSection";
import UserDashboardInterestsTopicsChart from "../UserDashboardInterestsTopicsChart";
import UserDashboardInterestsViewedList from "../UserDashboardInterestsViewedList";
import UserDashboardProfileSection, {
    AccountDashboardProfileSkeleton,
} from "../UserDashboardProfileSection";
import UserDashboardRepositoryActivityArticle from "../UserDashboardRepositoryActivityArticle";
import UserDashboardWeeklyActivityArticle from "../UserDashboardWeeklyActivityArticle";

export const UserDashboardGroup = {
    DevelopStyle: {
        ActivityRhythm: UserDashboardDevelopStyleActivityRhythm,
        CodeStyle: UserDashboardDevelopStyleCodeStyle,
        CollaborationStyle: UserDashboardDevelopStyleCollaborationStyle,
        FullPanelLayout: UserDashboardDevelopStyleFullPanelLayout,
        HourlyChart: UserDashboardDevelopStyleHourlyChart,
        LanguageChart: UserDashboardDevelopStyleLanguageChart,
        QueryState: UserDashboardDevelopStyleQueryState,
        WeeklyChart: UserDashboardDevelopStyleWeeklyChart,
    },
    Interests: {
        RecommendationsSection: UserDashboardInterestsRecommendationsSection,
        TopicsChart: UserDashboardInterestsTopicsChart,
        ViewedList: UserDashboardInterestsViewedList,
    },
    ActivityArticle: UserDashboardActivityArticle,
    CommitArticle: UserDashboardCommitArticle,
    ContributionCalendarArticle: UserDashboardContributionCalendarArticle,
    FollowSection: UserDashboardFollowSection,
    ProfileSection: UserDashboardProfileSection,
    ProfileSkeleton: AccountDashboardProfileSkeleton,
    RepositoryActivityArticle: UserDashboardRepositoryActivityArticle,
    WeeklyActivityArticle: UserDashboardWeeklyActivityArticle,
};
