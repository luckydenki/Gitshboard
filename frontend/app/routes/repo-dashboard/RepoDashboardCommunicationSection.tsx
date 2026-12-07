import { RepoDashboardGroup } from "~/components/page/repo-dashboard/group/RepoDashboard";

export default function RepoDashboardCommunicationSection() {
    return (
        <section
            aria-label="커뮤니케이션 현황"
            className="flex min-w-0 flex-col gap-6">
            <RepoDashboardGroup.Communication.ContributorsArticle />
            <RepoDashboardGroup.Communication.OnboardingExampleSection />
            <section
                aria-label="Discussion 현황"
                className="flex flex-wrap gap-6">
                <RepoDashboardGroup.Communication.DiscussionStats />
                <RepoDashboardGroup.Communication.DiscussionExampleSection />
                <RepoDashboardGroup.Communication.ReleasesArticle />
            </section>
        </section>
    );
}
