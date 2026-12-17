import { RepoDashboardCommunicationGroup } from "~/components/page/repo-dashboard/group/RepoDashboardCommunication";

export default function RepoDashboardCommunicationSection() {
    return (
        <section
            aria-label="커뮤니케이션 현황"
            className="flex min-w-0 flex-col gap-6">
            <RepoDashboardCommunicationGroup.ContributorsArticle />
            <RepoDashboardCommunicationGroup.OnboardingExampleSection />
            <section
                aria-label="Discussion 현황"
                className="flex flex-wrap gap-6">
                <RepoDashboardCommunicationGroup.DiscussionStats />
                <RepoDashboardCommunicationGroup.DiscussionExampleSection />
                <RepoDashboardCommunicationGroup.ReleasesArticle />
            </section>
        </section>
    );
}
