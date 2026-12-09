import AuthsettingsHeader from "../AuthsettingsHeader";
import AuthsettingsConsoleSection from "../AuthsettingsConsoleSection";
import AuthsettingsCollectionSection from "../AuthsettingsCollectionSection";
import AuthsettingsGuideSection from "../AuthsettingsGuideSection";
import AuthsettingsReferenceSection from "../AuthsettingsReferenceSection";
import AuthsettingsScopeList, { AuthsettingsScopeItem } from "../AuthsettingsScopeList";
import AuthsettingsReviewAside from "../AuthsettingsReviewAside";
import AuthsettingsCompactHeader from "../AuthsettingsCompactHeader";
import AuthsettingsActionsFooter from "../AuthsettingsActionsFooter";

export const AuthsettingsGroup = {
    Header: AuthsettingsHeader,
    CompactHeader: AuthsettingsCompactHeader,
    ActionsFooter: AuthsettingsActionsFooter,
    ConsoleSection: AuthsettingsConsoleSection,
    CollectionSection: AuthsettingsCollectionSection,
    GuideSection: AuthsettingsGuideSection,
    ReferenceSection: AuthsettingsReferenceSection,
    ScopeList: AuthsettingsScopeList,
    ScopeItem: AuthsettingsScopeItem,
    ReviewAside: AuthsettingsReviewAside,
};
