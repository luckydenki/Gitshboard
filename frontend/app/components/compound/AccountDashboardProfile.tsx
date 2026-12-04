import DashboardLayout, {
    AccountDashboardProfileArticleLayout,
    AccountDashboardProfileSectionLayout,
} from "../common/AccountDashboard/AccountDashboardLayout";
import { AccountDashboardBasicProfileSection } from "../common/AccountDashboard/AccountDashboardProfileArticle";

//그것들이 하나의 묶음으로서 쓰인다는 것을 만들기 위해 이렇게 사용하기도 함
type AccountDashboardProps = Parameters<typeof DashboardLayout>[0];

export default function AccountDashboard(props: AccountDashboardProps) {
    return <DashboardLayout {...props} />;
}

AccountDashboard.SectionLayout = AccountDashboardProfileSectionLayout;
AccountDashboard.ArticleLayout = AccountDashboardProfileArticleLayout;
AccountDashboard.BasicProfile = AccountDashboardBasicProfileSection;
