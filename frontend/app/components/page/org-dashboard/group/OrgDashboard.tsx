import OrgDashboardCountSection from "../OrgDashboardCountSection";
import OrgDashboardProfileArticle from "../OrgDashboardProfileArticle";
import OrgDashbaordProfileSection from "../OrgDashboardProfileSection";

//그것들이 하나의 묶음으로서 쓰인다는 것을 만들기 위해 이렇게 사용하기도 함

export const OrgDashboardGroup = {
    Count: OrgDashboardCountSection,
    ProfileArticle: OrgDashboardProfileArticle,
    ProfileSection: OrgDashbaordProfileSection,
};
