import * as z from "zod";
import {
    GithubGQLActorType,
    GithubGQLAuditLogOrderField,
    GithubGQLCheckAnnotationLevel,
    GithubGQLCheckConclusionState,
    GithubGQLCheckRunState,
    GithubGQLCheckRunType,
    GithubGQLCheckStatusState,
    GithubGQLCodeQualitySeverity,
    GithubGQLCollaboratorAffiliation,
    GithubGQLCommentAuthorAssociation,
    GithubGQLCommentCannotUpdateReason,
    GithubGQLCommitContributionOrderField,
    GithubGQLComparisonStatus,
    GithubGQLContributionLevel,
    GithubGQLCopilotCodeReviewEffort,
    GithubGQLCopilotCodeReviewEffortLevel,
    GithubGQLCopilotCodeReviewRequestReason,
    GithubGQLCopilotCodeReviewRunnerConfiguredBy,
    GithubGQLCopilotCodeReviewRunnerType,
    GithubGQLCopilotCodeReviewSeverityFilter,
    GithubGQLCopilotCodeReviewSourceKind,
    GithubGQLCustomPropertyValueType,
    GithubGQLDefaultRepositoryPermissionField,
    GithubGQLDependencyGraphEcosystem,
    GithubGQLDeploymentOrderField,
    GithubGQLDeploymentProtectionRuleType,
    GithubGQLDeploymentReviewState,
    GithubGQLDeploymentState,
    GithubGQLDeploymentStatusState,
    GithubGQLDiffSide,
    GithubGQLDiscussionCloseReason,
    GithubGQLDiscussionOrderField,
    GithubGQLDiscussionPollOptionOrderField,
    GithubGQLDiscussionState,
    GithubGQLDiscussionStateReason,
    GithubGQLDismissReason,
    GithubGQLEnterpriseAdministratorInvitationOrderField,
    GithubGQLEnterpriseAdministratorRole,
    GithubGQLEnterpriseAllowPrivateRepositoryForkingPolicyValue,
    GithubGQLEnterpriseCopilotCodeReviewPolicyState,
    GithubGQLEnterpriseDefaultRepositoryPermissionSettingValue,
    GithubGQLEnterpriseDisallowedMethodsSettingValue,
    GithubGQLEnterpriseEnabledDisabledSettingValue,
    GithubGQLEnterpriseEnabledSettingValue,
    GithubGQLEnterpriseMemberInvitationOrderField,
    GithubGQLEnterpriseMemberOrderField,
    GithubGQLEnterpriseMembersCanCreateRepositoriesSettingValue,
    GithubGQLEnterpriseMembersCanMakePurchasesSettingValue,
    GithubGQLEnterpriseMembershipType,
    GithubGQLEnterpriseOrderField,
    GithubGQLEnterpriseServerInstallationOrderField,
    GithubGQLEnterpriseServerUserAccountEmailOrderField,
    GithubGQLEnterpriseServerUserAccountOrderField,
    GithubGQLEnterpriseServerUserAccountsUploadOrderField,
    GithubGQLEnterpriseServerUserAccountsUploadSyncState,
    GithubGQLEnterpriseTeamMemberOrderField,
    GithubGQLEnterpriseTeamOrderField,
    GithubGQLEnterpriseTeamOrganizationOrderField,
    GithubGQLEnterpriseTeamOrganizationSelectionType,
    GithubGQLEnterpriseUserAccountMembershipRole,
    GithubGQLEnterpriseUserDeployment,
    GithubGQLEnvironmentOrderField,
    GithubGQLEnvironmentPinnedFilterField,
    GithubGQLFileViewedState,
    GithubGQLFundingPlatform,
    GithubGQLGistOrderField,
    GithubGQLGistPrivacy,
    GithubGQLGitSignatureState,
    GithubGQLIdentityProviderConfigurationState,
    GithubGQLIpAllowListEnabledSettingValue,
    GithubGQLIpAllowListEntryOrderField,
    GithubGQLIpAllowListForInstalledAppsEnabledSettingValue,
    GithubGQLIpAllowListUserLevelEnforcementEnabledSettingValue,
    GithubGQLIssueClosedStateReason,
    GithubGQLIssueCommentOrderField,
    GithubGQLIssueCreationPolicy,
    GithubGQLIssueDependencyOrderField,
    GithubGQLIssueEventConfidenceLevel,
    GithubGQLIssueFieldDataType,
    GithubGQLIssueFieldOrderField,
    GithubGQLIssueFieldSingleSelectOptionColor,
    GithubGQLIssueFieldUpdateOperation,
    GithubGQLIssueFieldVisibility,
    GithubGQLIssueOrderField,
    GithubGQLIssueRelatesToOrderField,
    GithubGQLIssueSearchType,
    GithubGQLIssueState,
    GithubGQLIssueStateReason,
    GithubGQLIssueTimelineItemsItemType,
    GithubGQLIssueTypeColor,
    GithubGQLIssueTypeOrderField,
    GithubGQLLabelOrderField,
    GithubGQLLanguageOrderField,
    GithubGQLLexicalFallbackReason,
    GithubGQLLockReason,
    GithubGQLMannequinOrderField,
    GithubGQLMergeCommitMessage,
    GithubGQLMergeCommitTitle,
    GithubGQLMergeQueueEntryState,
    GithubGQLMergeQueueGroupingStrategy,
    GithubGQLMergeQueueMergeMethod,
    GithubGQLMergeQueueMergingStrategy,
    GithubGQLMergeStateStatus,
    GithubGQLMergeableState,
    GithubGQLMigrationSourceType,
    GithubGQLMigrationState,
    GithubGQLMilestoneOrderField,
    GithubGQLMilestoneState,
    GithubGQLNotificationRestrictionSettingValue,
    GithubGQLOidcProviderType,
    GithubGQLOauthApplicationCreateAuditEntryState,
    GithubGQLOperationType,
    GithubGQLOrderDirection,
    GithubGQLOrgAddMemberAuditEntryPermission,
    GithubGQLOrgCreateAuditEntryBillingPlan,
    GithubGQLOrgEnterpriseOwnerOrderField,
    GithubGQLOrgRemoveBillingManagerAuditEntryReason,
    GithubGQLOrgRemoveMemberAuditEntryMembershipType,
    GithubGQLOrgRemoveMemberAuditEntryReason,
    GithubGQLOrgRemoveOutsideCollaboratorAuditEntryMembershipType,
    GithubGQLOrgRemoveOutsideCollaboratorAuditEntryReason,
    GithubGQLOrgUpdateDefaultRepositoryPermissionAuditEntryPermission,
    GithubGQLOrgUpdateMemberAuditEntryPermission,
    GithubGQLOrgUpdateMemberRepositoryCreationPermissionAuditEntryVisibility,
    GithubGQLOrganizationCopilotCodeReviewEffortSetting,
    GithubGQLOrganizationCopilotCodeReviewPolicyConflict,
    GithubGQLOrganizationCopilotCodeReviewPolicyManager,
    GithubGQLOrganizationCopilotCodeReviewPolicyState,
    GithubGQLOrganizationCopilotCodeReviewSettingsConflict,
    GithubGQLOrganizationInvitationRole,
    GithubGQLOrganizationInvitationSource,
    GithubGQLOrganizationInvitationType,
    GithubGQLOrganizationMemberRole,
    GithubGQLOrganizationMembersCanCreateRepositoriesSettingValue,
    GithubGQLOrganizationMigrationState,
    GithubGQLOrganizationOrderField,
    GithubGQLPackageFileOrderField,
    GithubGQLPackageOrderField,
    GithubGQLPackageType,
    GithubGQLPackageVersionOrderField,
    GithubGQLPatchStatus,
    GithubGQLPendingIssueSuggestionKind,
    GithubGQLPinnableItemType,
    GithubGQLPinnedDiscussionGradient,
    GithubGQLPinnedDiscussionPattern,
    GithubGQLPinnedEnvironmentOrderField,
    GithubGQLProjectCardArchivedState,
    GithubGQLProjectCardState,
    GithubGQLProjectColumnPurpose,
    GithubGQLProjectOrderField,
    GithubGQLProjectState,
    GithubGQLProjectTemplate,
    GithubGQLProjectV2CustomFieldType,
    GithubGQLProjectV2FieldOrderField,
    GithubGQLProjectV2FieldType,
    GithubGQLProjectV2ItemArchivedState,
    GithubGQLProjectV2ItemFieldValueOrderField,
    GithubGQLProjectV2ItemOrderField,
    GithubGQLProjectV2ItemType,
    GithubGQLProjectV2OrderField,
    GithubGQLProjectV2PermissionLevel,
    GithubGQLProjectV2Roles,
    GithubGQLProjectV2SingleSelectFieldOptionColor,
    GithubGQLProjectV2State,
    GithubGQLProjectV2StatusUpdateOrderField,
    GithubGQLProjectV2StatusUpdateStatus,
    GithubGQLProjectV2ViewLayout,
    GithubGQLProjectV2ViewOrderField,
    GithubGQLProjectV2WorkflowsOrderField,
    GithubGQLPullRequestAllowedMergeMethods,
    GithubGQLPullRequestBranchUpdateMethod,
    GithubGQLPullRequestCreationPolicy,
    GithubGQLPullRequestMergeMethod,
    GithubGQLPullRequestOrderField,
    GithubGQLPullRequestReviewCommentState,
    GithubGQLPullRequestReviewDecision,
    GithubGQLPullRequestReviewEvent,
    GithubGQLPullRequestReviewState,
    GithubGQLPullRequestReviewThreadResolutionReason,
    GithubGQLPullRequestReviewThreadSubjectType,
    GithubGQLPullRequestState,
    GithubGQLPullRequestTimelineItemsItemType,
    GithubGQLPullRequestUpdateState,
    GithubGQLReactionContent,
    GithubGQLReactionOrderField,
    GithubGQLRefOrderField,
    GithubGQLReleaseOrderField,
    GithubGQLRepoAccessAuditEntryVisibility,
    GithubGQLRepoAddMemberAuditEntryVisibility,
    GithubGQLRepoArchivedAuditEntryVisibility,
    GithubGQLRepoChangeMergeSettingAuditEntryMergeType,
    GithubGQLRepoCreateAuditEntryVisibility,
    GithubGQLRepoDestroyAuditEntryVisibility,
    GithubGQLRepoRemoveMemberAuditEntryVisibility,
    GithubGQLReportedContentClassifiers,
    GithubGQLRepositoryAffiliation,
    GithubGQLRepositoryContributionType,
    GithubGQLRepositoryCopilotCodeReviewEffortSetting,
    GithubGQLRepositoryCustomPropertyValuesEditableBy,
    GithubGQLRepositoryInteractionLimit,
    GithubGQLRepositoryInteractionLimitExpiry,
    GithubGQLRepositoryInteractionLimitOrigin,
    GithubGQLRepositoryInvitationOrderField,
    GithubGQLRepositoryLockReason,
    GithubGQLRepositoryMigrationOrderDirection,
    GithubGQLRepositoryMigrationOrderField,
    GithubGQLRepositoryOrderField,
    GithubGQLRepositoryPermission,
    GithubGQLRepositoryPrivacy,
    GithubGQLRepositoryRuleOrderField,
    GithubGQLRepositoryRuleType,
    GithubGQLRepositoryRulesetBypassActorBypassMode,
    GithubGQLRepositoryRulesetTarget,
    GithubGQLRepositorySuggestedActorFilter,
    GithubGQLRepositoryVisibility,
    GithubGQLRepositoryVulnerabilityAlertDependencyRelationship,
    GithubGQLRepositoryVulnerabilityAlertDependencyScope,
    GithubGQLRepositoryVulnerabilityAlertState,
    GithubGQLRequestableCheckStatusState,
    GithubGQLRoleInOrganization,
    GithubGQLRuleEnforcement,
    GithubGQLSamlDigestAlgorithm,
    GithubGQLSamlSignatureAlgorithm,
    GithubGQLSavedReplyOrderField,
    GithubGQLSearchType,
    GithubGQLSecurityAdvisoryClassification,
    GithubGQLSecurityAdvisoryEcosystem,
    GithubGQLSecurityAdvisoryIdentifierType,
    GithubGQLSecurityAdvisoryOrderField,
    GithubGQLSecurityAdvisorySeverity,
    GithubGQLSecurityVulnerabilityOrderField,
    GithubGQLSocialAccountProvider,
    GithubGQLSponsorAndLifetimeValueOrderField,
    GithubGQLSponsorOrderField,
    GithubGQLSponsorableOrderField,
    GithubGQLSponsorsActivityAction,
    GithubGQLSponsorsActivityOrderField,
    GithubGQLSponsorsActivityPeriod,
    GithubGQLSponsorsCountryOrRegionCode,
    GithubGQLSponsorsGoalKind,
    GithubGQLSponsorsListingFeaturedItemFeatureableType,
    GithubGQLSponsorsTierOrderField,
    GithubGQLSponsorshipNewsletterOrderField,
    GithubGQLSponsorshipOrderField,
    GithubGQLSponsorshipPaymentSource,
    GithubGQLSponsorshipPrivacy,
    GithubGQLSquashMergeCommitMessage,
    GithubGQLSquashMergeCommitTitle,
    GithubGQLStarOrderField,
    GithubGQLStatusState,
    GithubGQLSubscriptionState,
    GithubGQLTeamMemberOrderField,
    GithubGQLTeamMemberRole,
    GithubGQLTeamMembershipType,
    GithubGQLTeamNotificationSetting,
    GithubGQLTeamOrderField,
    GithubGQLTeamPrivacy,
    GithubGQLTeamRepositoryOrderField,
    GithubGQLTeamReviewAssignmentAlgorithm,
    GithubGQLTeamRole,
    GithubGQLThreadSubscriptionFormAction,
    GithubGQLThreadSubscriptionState,
    GithubGQLTopicSuggestionDeclineReason,
    GithubGQLTrackedIssueStates,
    GithubGQLTwoFactorCredentialSecurityType,
    GithubGQLUserBlockDuration,
    GithubGQLUserStatusOrderField,
    GithubGQLUserViewType,
    GithubGQLVerifiableDomainOrderField,
    GithubGQLWorkflowRunOrderField,
    GithubGQLWorkflowState,
} from "../../../types/github/graphql/operations.generated";
import type {
    GithubGQLAbortQueuedMigrationsInput,
    GithubGQLAbortRepositoryMigrationInput,
    GithubGQLAcceptEnterpriseAdministratorInvitationInput,
    GithubGQLAcceptEnterpriseMemberInvitationInput,
    GithubGQLAcceptTopicSuggestionInput,
    GithubGQLAccessUserNamespaceRepositoryInput,
    GithubGQLAddAssigneesToAssignableInput,
    GithubGQLAddBlockedByInput,
    GithubGQLAddCloseIssueReferencesInput,
    GithubGQLAddCommentInput,
    GithubGQLAddDiscussionCommentInput,
    GithubGQLAddDiscussionPollVoteInput,
    GithubGQLAddEnterpriseOrganizationMemberInput,
    GithubGQLAddEnterpriseSupportEntitlementInput,
    GithubGQLAddLabelsToLabelableInput,
    GithubGQLAddProjectCardInput,
    GithubGQLAddProjectColumnInput,
    GithubGQLAddProjectV2DraftIssueInput,
    GithubGQLAddProjectV2ItemByIdInput,
    GithubGQLAddPullRequestCreationCapBypassUsersInput,
    GithubGQLAddPullRequestReviewCommentInput,
    GithubGQLAddPullRequestReviewInput,
    GithubGQLAddPullRequestReviewThreadInput,
    GithubGQLAddPullRequestReviewThreadReplyInput,
    GithubGQLAddReactionInput,
    GithubGQLAddRelatesToInput,
    GithubGQLAddStarInput,
    GithubGQLAddSubIssueInput,
    GithubGQLAddUpvoteInput,
    GithubGQLAddVerifiableDomainInput,
    GithubGQLAgentAssignmentInput,
    GithubGQLApplyPendingIssueSuggestionsInput,
    GithubGQLApproveDeploymentsInput,
    GithubGQLApproveVerifiableDomainInput,
    GithubGQLArchiveProjectV2ItemInput,
    GithubGQLArchivePullRequestInput,
    GithubGQLArchiveRepositoryInput,
    GithubGQLAssigneeUpdateInput,
    GithubGQLAuditLogOrder,
    GithubGQLBranchNamePatternParametersInput,
    GithubGQLBulkSponsorship,
    GithubGQLCancelEnterpriseAdminInvitationInput,
    GithubGQLCancelEnterpriseMemberInvitationInput,
    GithubGQLCancelSponsorshipInput,
    GithubGQLChangeUserStatusInput,
    GithubGQLCheckAnnotationData,
    GithubGQLCheckAnnotationRange,
    GithubGQLCheckRunAction,
    GithubGQLCheckRunFilter,
    GithubGQLCheckRunOutput,
    GithubGQLCheckRunOutputImage,
    GithubGQLCheckSuiteAutoTriggerPreference,
    GithubGQLCheckSuiteFilter,
    GithubGQLClearLabelsFromLabelableInput,
    GithubGQLClearProjectV2ItemFieldValueInput,
    GithubGQLCloneProjectInput,
    GithubGQLCloneTemplateRepositoryInput,
    GithubGQLCloseDiscussionInput,
    GithubGQLCloseIssueInput,
    GithubGQLClosePullRequestInput,
    GithubGQLCodeCoverageParametersInput,
    GithubGQLCodeQualityParametersInput,
    GithubGQLCodeScanningParametersInput,
    GithubGQLCodeScanningToolInput,
    GithubGQLCommitAuthor,
    GithubGQLCommitAuthorEmailPatternParametersInput,
    GithubGQLCommitContributionOrder,
    GithubGQLCommitMessage,
    GithubGQLCommitMessagePatternParametersInput,
    GithubGQLCommittableBranch,
    GithubGQLCommitterEmailPatternParametersInput,
    GithubGQLContributionOrder,
    GithubGQLConvertProjectCardNoteToIssueInput,
    GithubGQLConvertProjectV2DraftIssueItemToIssueInput,
    GithubGQLConvertPullRequestToDraftInput,
    GithubGQLCopilotCodeReviewParametersInput,
    GithubGQLCopyProjectV2Input,
    GithubGQLCreateAttributionInvitationInput,
    GithubGQLCreateBranchProtectionRuleInput,
    GithubGQLCreateCheckRunInput,
    GithubGQLCreateCheckSuiteInput,
    GithubGQLCreateCommitOnBranchInput,
    GithubGQLCreateDeploymentInput,
    GithubGQLCreateDeploymentStatusInput,
    GithubGQLCreateDiscussionInput,
    GithubGQLCreateEnterpriseOrganizationInput,
    GithubGQLCreateEnvironmentInput,
    GithubGQLCreateIpAllowListEntryInput,
    GithubGQLCreateIssueFieldInput,
    GithubGQLCreateIssueFieldValueInput,
    GithubGQLCreateIssueInput,
    GithubGQLCreateIssueTypeInput,
    GithubGQLCreateLabelInput,
    GithubGQLCreateLinkedBranchInput,
    GithubGQLCreateMigrationSourceInput,
    GithubGQLCreateProjectInput,
    GithubGQLCreateProjectV2FieldInput,
    GithubGQLCreateProjectV2Input,
    GithubGQLCreateProjectV2IssueFieldInput,
    GithubGQLCreateProjectV2StatusUpdateInput,
    GithubGQLCreateProjectV2ViewInput,
    GithubGQLCreatePullRequestInput,
    GithubGQLCreateRefInput,
    GithubGQLCreateRepositoryCustomPropertyInput,
    GithubGQLCreateRepositoryInput,
    GithubGQLCreateRepositoryRulesetInput,
    GithubGQLCreateSponsorsListingInput,
    GithubGQLCreateSponsorsTierInput,
    GithubGQLCreateSponsorshipInput,
    GithubGQLCreateSponsorshipsInput,
    GithubGQLCreateUserListInput,
    GithubGQLCustomPropertyValueInput,
    GithubGQLDeclineTopicSuggestionInput,
    GithubGQLDeleteBranchProtectionRuleInput,
    GithubGQLDeleteDeploymentInput,
    GithubGQLDeleteDiscussionCommentInput,
    GithubGQLDeleteDiscussionInput,
    GithubGQLDeleteEnvironmentInput,
    GithubGQLDeleteIpAllowListEntryInput,
    GithubGQLDeleteIssueCommentInput,
    GithubGQLDeleteIssueFieldInput,
    GithubGQLDeleteIssueFieldValueInput,
    GithubGQLDeleteIssueInput,
    GithubGQLDeleteIssueTypeInput,
    GithubGQLDeleteLabelInput,
    GithubGQLDeleteLinkedBranchInput,
    GithubGQLDeletePackageVersionInput,
    GithubGQLDeleteProjectCardInput,
    GithubGQLDeleteProjectColumnInput,
    GithubGQLDeleteProjectInput,
    GithubGQLDeleteProjectV2FieldInput,
    GithubGQLDeleteProjectV2Input,
    GithubGQLDeleteProjectV2ItemInput,
    GithubGQLDeleteProjectV2StatusUpdateInput,
    GithubGQLDeleteProjectV2ViewInput,
    GithubGQLDeleteProjectV2WorkflowInput,
    GithubGQLDeletePullRequestReviewCommentInput,
    GithubGQLDeletePullRequestReviewInput,
    GithubGQLDeleteRefInput,
    GithubGQLDeleteRepositoryCustomPropertyInput,
    GithubGQLDeleteRepositoryRulesetInput,
    GithubGQLDeleteUserListInput,
    GithubGQLDeleteVerifiableDomainInput,
    GithubGQLDeploymentOrder,
    GithubGQLDequeuePullRequestInput,
    GithubGQLDisablePullRequestAutoMergeInput,
    GithubGQLDiscussionOrder,
    GithubGQLDiscussionPollOptionOrder,
    GithubGQLDismissPullRequestReviewInput,
    GithubGQLDismissRepositoryVulnerabilityAlertInput,
    GithubGQLDismissalRestrictionInput,
    GithubGQLDraftPullRequestReviewComment,
    GithubGQLDraftPullRequestReviewThread,
    GithubGQLEnablePullRequestAutoMergeInput,
    GithubGQLEnqueuePullRequestInput,
    GithubGQLEnterpriseAdministratorInvitationOrder,
    GithubGQLEnterpriseMemberInvitationOrder,
    GithubGQLEnterpriseMemberOrder,
    GithubGQLEnterpriseOrder,
    GithubGQLEnterpriseServerInstallationOrder,
    GithubGQLEnterpriseServerUserAccountEmailOrder,
    GithubGQLEnterpriseServerUserAccountOrder,
    GithubGQLEnterpriseServerUserAccountsUploadOrder,
    GithubGQLEnterpriseTeamMemberOrder,
    GithubGQLEnterpriseTeamOrder,
    GithubGQLEnterpriseTeamOrganizationOrder,
    GithubGQLEnvironments,
    GithubGQLFileAddition,
    GithubGQLFileChanges,
    GithubGQLFileDeletion,
    GithubGQLFileExtensionRestrictionParametersInput,
    GithubGQLFilePathRestrictionParametersInput,
    GithubGQLFollowOrganizationInput,
    GithubGQLFollowUserInput,
    GithubGQLGistOrder,
    GithubGQLGrantEnterpriseOrganizationsMigratorRoleInput,
    GithubGQLGrantMigratorRoleInput,
    GithubGQLImportProjectInput,
    GithubGQLInviteEnterpriseAdminInput,
    GithubGQLInviteEnterpriseMemberInput,
    GithubGQLIpAllowListEntryOrder,
    GithubGQLIssueCommentOrder,
    GithubGQLIssueDependencyOrder,
    GithubGQLIssueFieldCreateOrUpdateInput,
    GithubGQLIssueFieldOrder,
    GithubGQLIssueFieldSingleSelectOptionInput,
    GithubGQLIssueFieldUpdateInput,
    GithubGQLIssueFieldValueFilter,
    GithubGQLIssueFilters,
    GithubGQLIssueOrder,
    GithubGQLIssueRelatesToOrder,
    GithubGQLIssueStateUpdateInput,
    GithubGQLIssueTypeOrder,
    GithubGQLIssueTypeUpdateInput,
    GithubGQLLabelOrder,
    GithubGQLLabelUpdateInput,
    GithubGQLLanguageOrder,
    GithubGQLLinkProjectV2ToRepositoryInput,
    GithubGQLLinkProjectV2ToTeamInput,
    GithubGQLLinkRepositoryToProjectInput,
    GithubGQLLockLockableInput,
    GithubGQLMannequinOrder,
    GithubGQLMarkDiscussionCommentAsAnswerInput,
    GithubGQLMarkFileAsViewedInput,
    GithubGQLMarkProjectV2AsTemplateInput,
    GithubGQLMarkPullRequestReadyForReviewInput,
    GithubGQLMaxFilePathLengthParametersInput,
    GithubGQLMaxFileSizeParametersInput,
    GithubGQLMergeBranchInput,
    GithubGQLMergePullRequestInput,
    GithubGQLMergeQueueParametersInput,
    GithubGQLMilestoneOrder,
    GithubGQLMinimizeCommentInput,
    GithubGQLMoveProjectCardInput,
    GithubGQLMoveProjectColumnInput,
    GithubGQLOrgEnterpriseOwnerOrder,
    GithubGQLOrganizationOrder,
    GithubGQLOrganizationPropertyConditionTargetInput,
    GithubGQLOrganizationPropertyTargetDefinitionInput,
    GithubGQLPackageFileOrder,
    GithubGQLPackageOrder,
    GithubGQLPackageVersionOrder,
    GithubGQLPendingIssueSuggestionRef,
    GithubGQLPinEnvironmentInput,
    GithubGQLPinIssueCommentInput,
    GithubGQLPinIssueInput,
    GithubGQLPinnedEnvironmentOrder,
    GithubGQLProjectCardImport,
    GithubGQLProjectColumnImport,
    GithubGQLProjectOrder,
    GithubGQLProjectV2Collaborator,
    GithubGQLProjectV2FieldOrder,
    GithubGQLProjectV2FieldValue,
    GithubGQLProjectV2Filters,
    GithubGQLProjectV2ItemFieldValueOrder,
    GithubGQLProjectV2ItemOrder,
    GithubGQLProjectV2Iteration,
    GithubGQLProjectV2IterationFieldConfigurationInput,
    GithubGQLProjectV2MultiSelectFieldOptionInput,
    GithubGQLProjectV2Order,
    GithubGQLProjectV2SingleSelectFieldOptionInput,
    GithubGQLProjectV2StatusOrder,
    GithubGQLProjectV2ViewConfigurationInput,
    GithubGQLProjectV2ViewOrder,
    GithubGQLProjectV2WorkflowOrder,
    GithubGQLPromoteRepositoryCustomPropertyInput,
    GithubGQLPropertyTargetDefinitionInput,
    GithubGQLPublishSponsorsTierInput,
    GithubGQLPullRequestOrder,
    GithubGQLPullRequestParametersInput,
    GithubGQLReactionOrder,
    GithubGQLRefNameConditionTargetInput,
    GithubGQLRefOrder,
    GithubGQLRefUpdate,
    GithubGQLRegenerateEnterpriseIdentityProviderRecoveryCodesInput,
    GithubGQLRegenerateVerifiableDomainTokenInput,
    GithubGQLRejectDeploymentsInput,
    GithubGQLRejectPendingIssueSuggestionsInput,
    GithubGQLReleaseOrder,
    GithubGQLRemoveAssigneesFromAssignableInput,
    GithubGQLRemoveBlockedByInput,
    GithubGQLRemoveCloseIssueReferencesInput,
    GithubGQLRemoveEnterpriseAdminInput,
    GithubGQLRemoveEnterpriseIdentityProviderInput,
    GithubGQLRemoveEnterpriseMemberInput,
    GithubGQLRemoveEnterpriseOrganizationInput,
    GithubGQLRemoveEnterpriseSupportEntitlementInput,
    GithubGQLRemoveLabelsFromLabelableInput,
    GithubGQLRemoveOutsideCollaboratorInput,
    GithubGQLRemovePullRequestCreationCapBypassUsersInput,
    GithubGQLRemoveReactionInput,
    GithubGQLRemoveRelatesToInput,
    GithubGQLRemoveStarInput,
    GithubGQLRemoveSubIssueInput,
    GithubGQLRemoveUpvoteInput,
    GithubGQLReopenDiscussionInput,
    GithubGQLReopenIssueInput,
    GithubGQLReopenPullRequestInput,
    GithubGQLReorderEnvironmentInput,
    GithubGQLReplaceActorsForAssignableInput,
    GithubGQLRepositoryIdConditionTargetInput,
    GithubGQLRepositoryInvitationOrder,
    GithubGQLRepositoryMigrationOrder,
    GithubGQLRepositoryNameConditionTargetInput,
    GithubGQLRepositoryOrder,
    GithubGQLRepositoryPropertyConditionTargetInput,
    GithubGQLRepositoryRuleConditionsInput,
    GithubGQLRepositoryRuleInput,
    GithubGQLRepositoryRuleOrder,
    GithubGQLRepositoryRulesetBypassActorInput,
    GithubGQLReprioritizeSubIssueInput,
    GithubGQLRequestCopilotCodeReviewInput,
    GithubGQLRequestReviewsByLoginInput,
    GithubGQLRequestReviewsInput,
    GithubGQLRequiredDeploymentsParametersInput,
    GithubGQLRequiredReviewerConfigurationInput,
    GithubGQLRequiredStatusCheckInput,
    GithubGQLRequiredStatusChecksParametersInput,
    GithubGQLRerequestCheckSuiteInput,
    GithubGQLRerequestReviewsInput,
    GithubGQLResolveReviewThreadInput,
    GithubGQLRetireSponsorsTierInput,
    GithubGQLRevertPullRequestInput,
    GithubGQLRevokeEnterpriseOrganizationsMigratorRoleInput,
    GithubGQLRevokeMigratorRoleInput,
    GithubGQLRuleParametersInput,
    GithubGQLSavedReplyOrder,
    GithubGQLSecurityAdvisoryIdentifierFilter,
    GithubGQLSecurityAdvisoryOrder,
    GithubGQLSecurityVulnerabilityOrder,
    GithubGQLSetEnterpriseIdentityProviderInput,
    GithubGQLSetIssueFieldValueInput,
    GithubGQLSetOrganizationInteractionLimitInput,
    GithubGQLSetRepositoryCustomPropertyValuesInput,
    GithubGQLSetRepositoryInteractionLimitInput,
    GithubGQLSetUserInteractionLimitInput,
    GithubGQLSponsorAndLifetimeValueOrder,
    GithubGQLSponsorOrder,
    GithubGQLSponsorableOrder,
    GithubGQLSponsorsActivityOrder,
    GithubGQLSponsorsTierOrder,
    GithubGQLSponsorshipNewsletterOrder,
    GithubGQLSponsorshipOrder,
    GithubGQLStarOrder,
    GithubGQLStartOrganizationMigrationInput,
    GithubGQLStartRepositoryMigrationInput,
    GithubGQLStatusCheckConfigurationInput,
    GithubGQLSubmitPullRequestReviewInput,
    GithubGQLTagNamePatternParametersInput,
    GithubGQLTeamMemberOrder,
    GithubGQLTeamOrder,
    GithubGQLTeamRepositoryOrder,
    GithubGQLTransferEnterpriseOrganizationInput,
    GithubGQLTransferIssueInput,
    GithubGQLUnarchiveProjectV2ItemInput,
    GithubGQLUnarchivePullRequestInput,
    GithubGQLUnarchiveRepositoryInput,
    GithubGQLUnfollowOrganizationInput,
    GithubGQLUnfollowUserInput,
    GithubGQLUnlinkProjectV2FromRepositoryInput,
    GithubGQLUnlinkProjectV2FromTeamInput,
    GithubGQLUnlinkRepositoryFromProjectInput,
    GithubGQLUnlockLockableInput,
    GithubGQLUnmarkDiscussionCommentAsAnswerInput,
    GithubGQLUnmarkFileAsViewedInput,
    GithubGQLUnmarkIssueAsDuplicateInput,
    GithubGQLUnmarkProjectV2AsTemplateInput,
    GithubGQLUnminimizeCommentInput,
    GithubGQLUnpinIssueCommentInput,
    GithubGQLUnpinIssueInput,
    GithubGQLUnresolveReviewThreadInput,
    GithubGQLUpdateBranchProtectionRuleInput,
    GithubGQLUpdateCheckRunInput,
    GithubGQLUpdateCheckSuitePreferencesInput,
    GithubGQLUpdateDiscussionCommentInput,
    GithubGQLUpdateDiscussionInput,
    GithubGQLUpdateEnterpriseAdministratorRoleInput,
    GithubGQLUpdateEnterpriseAllowPrivateRepositoryForkingSettingInput,
    GithubGQLUpdateEnterpriseCopilotCodeReviewPolicyInput,
    GithubGQLUpdateEnterpriseDefaultRepositoryPermissionSettingInput,
    GithubGQLUpdateEnterpriseDeployKeySettingInput,
    GithubGQLUpdateEnterpriseMembersCanChangeRepositoryVisibilitySettingInput,
    GithubGQLUpdateEnterpriseMembersCanCreateRepositoriesSettingInput,
    GithubGQLUpdateEnterpriseMembersCanDeleteIssuesSettingInput,
    GithubGQLUpdateEnterpriseMembersCanDeleteRepositoriesSettingInput,
    GithubGQLUpdateEnterpriseMembersCanInviteCollaboratorsSettingInput,
    GithubGQLUpdateEnterpriseMembersCanMakePurchasesSettingInput,
    GithubGQLUpdateEnterpriseMembersCanUpdateProtectedBranchesSettingInput,
    GithubGQLUpdateEnterpriseMembersCanViewDependencyInsightsSettingInput,
    GithubGQLUpdateEnterpriseOrganizationProjectsSettingInput,
    GithubGQLUpdateEnterpriseOwnerOrganizationRoleInput,
    GithubGQLUpdateEnterpriseProfileInput,
    GithubGQLUpdateEnterpriseRepositoryProjectsSettingInput,
    GithubGQLUpdateEnterpriseTwoFactorAuthenticationDisallowedMethodsSettingInput,
    GithubGQLUpdateEnterpriseTwoFactorAuthenticationRequiredSettingInput,
    GithubGQLUpdateEnvironmentInput,
    GithubGQLUpdateIpAllowListEnabledSettingInput,
    GithubGQLUpdateIpAllowListEntryInput,
    GithubGQLUpdateIpAllowListForInstalledAppsEnabledSettingInput,
    GithubGQLUpdateIpAllowListUserLevelEnforcementEnabledSettingInput,
    GithubGQLUpdateIssueCommentInput,
    GithubGQLUpdateIssueFieldInput,
    GithubGQLUpdateIssueFieldValueInput,
    GithubGQLUpdateIssueInput,
    GithubGQLUpdateIssueIssueTypeInput,
    GithubGQLUpdateIssueTypeInput,
    GithubGQLUpdateLabelInput,
    GithubGQLUpdateNotificationRestrictionSettingInput,
    GithubGQLUpdateOrganizationAllowPrivateRepositoryForkingSettingInput,
    GithubGQLUpdateOrganizationCopilotCodeReviewPolicyInput,
    GithubGQLUpdateOrganizationCopilotCodeReviewRunnerConfigurationInput,
    GithubGQLUpdateOrganizationCopilotCodeReviewSettingsInput,
    GithubGQLUpdateOrganizationWebCommitSignoffSettingInput,
    GithubGQLUpdateParametersInput,
    GithubGQLUpdatePatreonSponsorabilityInput,
    GithubGQLUpdateProjectCardInput,
    GithubGQLUpdateProjectColumnInput,
    GithubGQLUpdateProjectInput,
    GithubGQLUpdateProjectV2CollaboratorsInput,
    GithubGQLUpdateProjectV2DraftIssueInput,
    GithubGQLUpdateProjectV2FieldInput,
    GithubGQLUpdateProjectV2Input,
    GithubGQLUpdateProjectV2ItemFieldValueInput,
    GithubGQLUpdateProjectV2ItemPositionInput,
    GithubGQLUpdateProjectV2StatusUpdateInput,
    GithubGQLUpdateProjectV2ViewInput,
    GithubGQLUpdatePullRequestBranchInput,
    GithubGQLUpdatePullRequestInput,
    GithubGQLUpdatePullRequestReviewCommentInput,
    GithubGQLUpdatePullRequestReviewInput,
    GithubGQLUpdateRefInput,
    GithubGQLUpdateRefsInput,
    GithubGQLUpdateRepositoryCopilotCodeReviewSettingsInput,
    GithubGQLUpdateRepositoryCustomPropertyInput,
    GithubGQLUpdateRepositoryInput,
    GithubGQLUpdateRepositoryRulesetInput,
    GithubGQLUpdateRepositoryWebCommitSignoffSettingInput,
    GithubGQLUpdateSponsorshipPreferencesInput,
    GithubGQLUpdateSubscriptionInput,
    GithubGQLUpdateTeamReviewAssignmentInput,
    GithubGQLUpdateTeamsRepositoryInput,
    GithubGQLUpdateTopicsInput,
    GithubGQLUpdateUserListInput,
    GithubGQLUpdateUserListsForItemInput,
    GithubGQLUserStatusOrder,
    GithubGQLVerifiableDomainOrder,
    GithubGQLVerifyVerifiableDomainInput,
    GithubGQLWorkflowFileReferenceInput,
    GithubGQLWorkflowRunOrder,
    GithubGQLWorkflowsParametersInput,
    GithubGQLGetCommunicationCommentsQuery,
    GithubGQLGetCommunicationDiscussionsQuery,
    GithubGQLGetOrgDashboardProfileQuery,
    GithubGQLGetOrgProfileDetailsQuery,
    GithubGQLGetOrgProfileMembersQuery,
    GithubGQLGetOrgPublicRepositoriesQuery,
    GithubGQLGetRepoActivityBranchesQuery,
    GithubGQLGetRepoActivityQuery,
    GithubGQLGetRepoCommitStatusQuery,
    GithubGQLGetRepoCommitStatusPageInfoQuery,
    GithubGQLGetCommitTimesQuery,
    GithubGQLGetRepoIssueStatsPageQuery,
    GithubGQLGetRepoLanguagesQuery,
    GithubGQLGetRepoPopularIssuePageQuery,
    GithubGQLGetRepoProjectBranchesQuery,
    GithubGQLGetRepoProjectDeploymentStatusesQuery,
    GithubGQLGetRepoProjectDeploymentsQuery,
    GithubGQLGetRepoProjectOverviewQuery,
    GithubGQLGetRepoPullClosingIssuesQuery,
    GithubGQLGetRepoPullTotalsQuery,
    GithubGQLGetRepositoryDashboardProfileQuery,
    GithubGQLGetSearchUsersQuery,
    GithubGQLGetCommitActivityQuery,
    GithubGQLGetUserDashboardProfileQuery,
    GithubGQLGetUserQuery,
    GithubGQLGetUserPublicRepositoriesQuery,
    GithubGQLGetUserRecentActivityQuery,
    GithubGQLGetUserRecentCommitsQuery,
} from "../../../types/github/graphql/operations.generated";

type Properties<T> = {
    [K in keyof T]: z.ZodType<T[K], T[K] | undefined>;
};

type definedNonNullAny = {};

export const isDefinedNonNullAny = (v: any): v is definedNonNullAny =>
    v !== undefined && v !== null;

export const definedNonNullAnySchema = z.any().refine((v) => isDefinedNonNullAny(v));

export const GithubGQLActorTypeSchema: z.ZodType<GithubGQLActorType, GithubGQLActorType> =
    z.enum(GithubGQLActorType);

export const GithubGQLAuditLogOrderFieldSchema: z.ZodType<
    GithubGQLAuditLogOrderField,
    GithubGQLAuditLogOrderField
> = z.enum(GithubGQLAuditLogOrderField);

export const GithubGQLCheckAnnotationLevelSchema: z.ZodType<
    GithubGQLCheckAnnotationLevel,
    GithubGQLCheckAnnotationLevel
> = z.enum(GithubGQLCheckAnnotationLevel);

export const GithubGQLCheckConclusionStateSchema: z.ZodType<
    GithubGQLCheckConclusionState,
    GithubGQLCheckConclusionState
> = z.enum(GithubGQLCheckConclusionState);

export const GithubGQLCheckRunStateSchema: z.ZodType<
    GithubGQLCheckRunState,
    GithubGQLCheckRunState
> = z.enum(GithubGQLCheckRunState);

export const GithubGQLCheckRunTypeSchema: z.ZodType<GithubGQLCheckRunType, GithubGQLCheckRunType> =
    z.enum(GithubGQLCheckRunType);

export const GithubGQLCheckStatusStateSchema: z.ZodType<
    GithubGQLCheckStatusState,
    GithubGQLCheckStatusState
> = z.enum(GithubGQLCheckStatusState);

export const GithubGQLCodeQualitySeveritySchema: z.ZodType<
    GithubGQLCodeQualitySeverity,
    GithubGQLCodeQualitySeverity
> = z.enum(GithubGQLCodeQualitySeverity);

export const GithubGQLCollaboratorAffiliationSchema: z.ZodType<
    GithubGQLCollaboratorAffiliation,
    GithubGQLCollaboratorAffiliation
> = z.enum(GithubGQLCollaboratorAffiliation);

export const GithubGQLCommentAuthorAssociationSchema: z.ZodType<
    GithubGQLCommentAuthorAssociation,
    GithubGQLCommentAuthorAssociation
> = z.enum(GithubGQLCommentAuthorAssociation);

export const GithubGQLCommentCannotUpdateReasonSchema: z.ZodType<
    GithubGQLCommentCannotUpdateReason,
    GithubGQLCommentCannotUpdateReason
> = z.enum(GithubGQLCommentCannotUpdateReason);

export const GithubGQLCommitContributionOrderFieldSchema: z.ZodType<
    GithubGQLCommitContributionOrderField,
    GithubGQLCommitContributionOrderField
> = z.enum(GithubGQLCommitContributionOrderField);

export const GithubGQLComparisonStatusSchema: z.ZodType<
    GithubGQLComparisonStatus,
    GithubGQLComparisonStatus
> = z.enum(GithubGQLComparisonStatus);

export const GithubGQLContributionLevelSchema: z.ZodType<
    GithubGQLContributionLevel,
    GithubGQLContributionLevel
> = z.enum(GithubGQLContributionLevel);

export const GithubGQLCopilotCodeReviewEffortSchema: z.ZodType<
    GithubGQLCopilotCodeReviewEffort,
    GithubGQLCopilotCodeReviewEffort
> = z.enum(GithubGQLCopilotCodeReviewEffort);

export const GithubGQLCopilotCodeReviewEffortLevelSchema: z.ZodType<
    GithubGQLCopilotCodeReviewEffortLevel,
    GithubGQLCopilotCodeReviewEffortLevel
> = z.enum(GithubGQLCopilotCodeReviewEffortLevel);

export const GithubGQLCopilotCodeReviewRequestReasonSchema: z.ZodType<
    GithubGQLCopilotCodeReviewRequestReason,
    GithubGQLCopilotCodeReviewRequestReason
> = z.enum(GithubGQLCopilotCodeReviewRequestReason);

export const GithubGQLCopilotCodeReviewRunnerConfiguredBySchema: z.ZodType<
    GithubGQLCopilotCodeReviewRunnerConfiguredBy,
    GithubGQLCopilotCodeReviewRunnerConfiguredBy
> = z.enum(GithubGQLCopilotCodeReviewRunnerConfiguredBy);

export const GithubGQLCopilotCodeReviewRunnerTypeSchema: z.ZodType<
    GithubGQLCopilotCodeReviewRunnerType,
    GithubGQLCopilotCodeReviewRunnerType
> = z.enum(GithubGQLCopilotCodeReviewRunnerType);

export const GithubGQLCopilotCodeReviewSeverityFilterSchema: z.ZodType<
    GithubGQLCopilotCodeReviewSeverityFilter,
    GithubGQLCopilotCodeReviewSeverityFilter
> = z.enum(GithubGQLCopilotCodeReviewSeverityFilter);

export const GithubGQLCopilotCodeReviewSourceKindSchema: z.ZodType<
    GithubGQLCopilotCodeReviewSourceKind,
    GithubGQLCopilotCodeReviewSourceKind
> = z.enum(GithubGQLCopilotCodeReviewSourceKind);

export const GithubGQLCustomPropertyValueTypeSchema: z.ZodType<
    GithubGQLCustomPropertyValueType,
    GithubGQLCustomPropertyValueType
> = z.enum(GithubGQLCustomPropertyValueType);

export const GithubGQLDefaultRepositoryPermissionFieldSchema: z.ZodType<
    GithubGQLDefaultRepositoryPermissionField,
    GithubGQLDefaultRepositoryPermissionField
> = z.enum(GithubGQLDefaultRepositoryPermissionField);

export const GithubGQLDependencyGraphEcosystemSchema: z.ZodType<
    GithubGQLDependencyGraphEcosystem,
    GithubGQLDependencyGraphEcosystem
> = z.enum(GithubGQLDependencyGraphEcosystem);

export const GithubGQLDeploymentOrderFieldSchema: z.ZodType<
    GithubGQLDeploymentOrderField,
    GithubGQLDeploymentOrderField
> = z.enum(GithubGQLDeploymentOrderField);

export const GithubGQLDeploymentProtectionRuleTypeSchema: z.ZodType<
    GithubGQLDeploymentProtectionRuleType,
    GithubGQLDeploymentProtectionRuleType
> = z.enum(GithubGQLDeploymentProtectionRuleType);

export const GithubGQLDeploymentReviewStateSchema: z.ZodType<
    GithubGQLDeploymentReviewState,
    GithubGQLDeploymentReviewState
> = z.enum(GithubGQLDeploymentReviewState);

export const GithubGQLDeploymentStateSchema: z.ZodType<
    GithubGQLDeploymentState,
    GithubGQLDeploymentState
> = z.enum(GithubGQLDeploymentState);

export const GithubGQLDeploymentStatusStateSchema: z.ZodType<
    GithubGQLDeploymentStatusState,
    GithubGQLDeploymentStatusState
> = z.enum(GithubGQLDeploymentStatusState);

export const GithubGQLDiffSideSchema: z.ZodType<GithubGQLDiffSide, GithubGQLDiffSide> =
    z.enum(GithubGQLDiffSide);

export const GithubGQLDiscussionCloseReasonSchema: z.ZodType<
    GithubGQLDiscussionCloseReason,
    GithubGQLDiscussionCloseReason
> = z.enum(GithubGQLDiscussionCloseReason);

export const GithubGQLDiscussionOrderFieldSchema: z.ZodType<
    GithubGQLDiscussionOrderField,
    GithubGQLDiscussionOrderField
> = z.enum(GithubGQLDiscussionOrderField);

export const GithubGQLDiscussionPollOptionOrderFieldSchema: z.ZodType<
    GithubGQLDiscussionPollOptionOrderField,
    GithubGQLDiscussionPollOptionOrderField
> = z.enum(GithubGQLDiscussionPollOptionOrderField);

export const GithubGQLDiscussionStateSchema: z.ZodType<
    GithubGQLDiscussionState,
    GithubGQLDiscussionState
> = z.enum(GithubGQLDiscussionState);

export const GithubGQLDiscussionStateReasonSchema: z.ZodType<
    GithubGQLDiscussionStateReason,
    GithubGQLDiscussionStateReason
> = z.enum(GithubGQLDiscussionStateReason);

export const GithubGQLDismissReasonSchema: z.ZodType<
    GithubGQLDismissReason,
    GithubGQLDismissReason
> = z.enum(GithubGQLDismissReason);

export const GithubGQLEnterpriseAdministratorInvitationOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseAdministratorInvitationOrderField,
    GithubGQLEnterpriseAdministratorInvitationOrderField
> = z.enum(GithubGQLEnterpriseAdministratorInvitationOrderField);

export const GithubGQLEnterpriseAdministratorRoleSchema: z.ZodType<
    GithubGQLEnterpriseAdministratorRole,
    GithubGQLEnterpriseAdministratorRole
> = z.enum(GithubGQLEnterpriseAdministratorRole);

export const GithubGQLEnterpriseAllowPrivateRepositoryForkingPolicyValueSchema: z.ZodType<
    GithubGQLEnterpriseAllowPrivateRepositoryForkingPolicyValue,
    GithubGQLEnterpriseAllowPrivateRepositoryForkingPolicyValue
> = z.enum(GithubGQLEnterpriseAllowPrivateRepositoryForkingPolicyValue);

export const GithubGQLEnterpriseCopilotCodeReviewPolicyStateSchema: z.ZodType<
    GithubGQLEnterpriseCopilotCodeReviewPolicyState,
    GithubGQLEnterpriseCopilotCodeReviewPolicyState
> = z.enum(GithubGQLEnterpriseCopilotCodeReviewPolicyState);

export const GithubGQLEnterpriseDefaultRepositoryPermissionSettingValueSchema: z.ZodType<
    GithubGQLEnterpriseDefaultRepositoryPermissionSettingValue,
    GithubGQLEnterpriseDefaultRepositoryPermissionSettingValue
> = z.enum(GithubGQLEnterpriseDefaultRepositoryPermissionSettingValue);

export const GithubGQLEnterpriseDisallowedMethodsSettingValueSchema: z.ZodType<
    GithubGQLEnterpriseDisallowedMethodsSettingValue,
    GithubGQLEnterpriseDisallowedMethodsSettingValue
> = z.enum(GithubGQLEnterpriseDisallowedMethodsSettingValue);

export const GithubGQLEnterpriseEnabledDisabledSettingValueSchema: z.ZodType<
    GithubGQLEnterpriseEnabledDisabledSettingValue,
    GithubGQLEnterpriseEnabledDisabledSettingValue
> = z.enum(GithubGQLEnterpriseEnabledDisabledSettingValue);

export const GithubGQLEnterpriseEnabledSettingValueSchema: z.ZodType<
    GithubGQLEnterpriseEnabledSettingValue,
    GithubGQLEnterpriseEnabledSettingValue
> = z.enum(GithubGQLEnterpriseEnabledSettingValue);

export const GithubGQLEnterpriseMemberInvitationOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseMemberInvitationOrderField,
    GithubGQLEnterpriseMemberInvitationOrderField
> = z.enum(GithubGQLEnterpriseMemberInvitationOrderField);

export const GithubGQLEnterpriseMemberOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseMemberOrderField,
    GithubGQLEnterpriseMemberOrderField
> = z.enum(GithubGQLEnterpriseMemberOrderField);

export const GithubGQLEnterpriseMembersCanCreateRepositoriesSettingValueSchema: z.ZodType<
    GithubGQLEnterpriseMembersCanCreateRepositoriesSettingValue,
    GithubGQLEnterpriseMembersCanCreateRepositoriesSettingValue
> = z.enum(GithubGQLEnterpriseMembersCanCreateRepositoriesSettingValue);

export const GithubGQLEnterpriseMembersCanMakePurchasesSettingValueSchema: z.ZodType<
    GithubGQLEnterpriseMembersCanMakePurchasesSettingValue,
    GithubGQLEnterpriseMembersCanMakePurchasesSettingValue
> = z.enum(GithubGQLEnterpriseMembersCanMakePurchasesSettingValue);

export const GithubGQLEnterpriseMembershipTypeSchema: z.ZodType<
    GithubGQLEnterpriseMembershipType,
    GithubGQLEnterpriseMembershipType
> = z.enum(GithubGQLEnterpriseMembershipType);

export const GithubGQLEnterpriseOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseOrderField,
    GithubGQLEnterpriseOrderField
> = z.enum(GithubGQLEnterpriseOrderField);

export const GithubGQLEnterpriseServerInstallationOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseServerInstallationOrderField,
    GithubGQLEnterpriseServerInstallationOrderField
> = z.enum(GithubGQLEnterpriseServerInstallationOrderField);

export const GithubGQLEnterpriseServerUserAccountEmailOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseServerUserAccountEmailOrderField,
    GithubGQLEnterpriseServerUserAccountEmailOrderField
> = z.enum(GithubGQLEnterpriseServerUserAccountEmailOrderField);

export const GithubGQLEnterpriseServerUserAccountOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseServerUserAccountOrderField,
    GithubGQLEnterpriseServerUserAccountOrderField
> = z.enum(GithubGQLEnterpriseServerUserAccountOrderField);

export const GithubGQLEnterpriseServerUserAccountsUploadOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseServerUserAccountsUploadOrderField,
    GithubGQLEnterpriseServerUserAccountsUploadOrderField
> = z.enum(GithubGQLEnterpriseServerUserAccountsUploadOrderField);

export const GithubGQLEnterpriseServerUserAccountsUploadSyncStateSchema: z.ZodType<
    GithubGQLEnterpriseServerUserAccountsUploadSyncState,
    GithubGQLEnterpriseServerUserAccountsUploadSyncState
> = z.enum(GithubGQLEnterpriseServerUserAccountsUploadSyncState);

export const GithubGQLEnterpriseTeamMemberOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseTeamMemberOrderField,
    GithubGQLEnterpriseTeamMemberOrderField
> = z.enum(GithubGQLEnterpriseTeamMemberOrderField);

export const GithubGQLEnterpriseTeamOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseTeamOrderField,
    GithubGQLEnterpriseTeamOrderField
> = z.enum(GithubGQLEnterpriseTeamOrderField);

export const GithubGQLEnterpriseTeamOrganizationOrderFieldSchema: z.ZodType<
    GithubGQLEnterpriseTeamOrganizationOrderField,
    GithubGQLEnterpriseTeamOrganizationOrderField
> = z.enum(GithubGQLEnterpriseTeamOrganizationOrderField);

export const GithubGQLEnterpriseTeamOrganizationSelectionTypeSchema: z.ZodType<
    GithubGQLEnterpriseTeamOrganizationSelectionType,
    GithubGQLEnterpriseTeamOrganizationSelectionType
> = z.enum(GithubGQLEnterpriseTeamOrganizationSelectionType);

export const GithubGQLEnterpriseUserAccountMembershipRoleSchema: z.ZodType<
    GithubGQLEnterpriseUserAccountMembershipRole,
    GithubGQLEnterpriseUserAccountMembershipRole
> = z.enum(GithubGQLEnterpriseUserAccountMembershipRole);

export const GithubGQLEnterpriseUserDeploymentSchema: z.ZodType<
    GithubGQLEnterpriseUserDeployment,
    GithubGQLEnterpriseUserDeployment
> = z.enum(GithubGQLEnterpriseUserDeployment);

export const GithubGQLEnvironmentOrderFieldSchema: z.ZodType<
    GithubGQLEnvironmentOrderField,
    GithubGQLEnvironmentOrderField
> = z.enum(GithubGQLEnvironmentOrderField);

export const GithubGQLEnvironmentPinnedFilterFieldSchema: z.ZodType<
    GithubGQLEnvironmentPinnedFilterField,
    GithubGQLEnvironmentPinnedFilterField
> = z.enum(GithubGQLEnvironmentPinnedFilterField);

export const GithubGQLFileViewedStateSchema: z.ZodType<
    GithubGQLFileViewedState,
    GithubGQLFileViewedState
> = z.enum(GithubGQLFileViewedState);

export const GithubGQLFundingPlatformSchema: z.ZodType<
    GithubGQLFundingPlatform,
    GithubGQLFundingPlatform
> = z.enum(GithubGQLFundingPlatform);

export const GithubGQLGistOrderFieldSchema: z.ZodType<
    GithubGQLGistOrderField,
    GithubGQLGistOrderField
> = z.enum(GithubGQLGistOrderField);

export const GithubGQLGistPrivacySchema: z.ZodType<GithubGQLGistPrivacy, GithubGQLGistPrivacy> =
    z.enum(GithubGQLGistPrivacy);

export const GithubGQLGitSignatureStateSchema: z.ZodType<
    GithubGQLGitSignatureState,
    GithubGQLGitSignatureState
> = z.enum(GithubGQLGitSignatureState);

export const GithubGQLIdentityProviderConfigurationStateSchema: z.ZodType<
    GithubGQLIdentityProviderConfigurationState,
    GithubGQLIdentityProviderConfigurationState
> = z.enum(GithubGQLIdentityProviderConfigurationState);

export const GithubGQLIpAllowListEnabledSettingValueSchema: z.ZodType<
    GithubGQLIpAllowListEnabledSettingValue,
    GithubGQLIpAllowListEnabledSettingValue
> = z.enum(GithubGQLIpAllowListEnabledSettingValue);

export const GithubGQLIpAllowListEntryOrderFieldSchema: z.ZodType<
    GithubGQLIpAllowListEntryOrderField,
    GithubGQLIpAllowListEntryOrderField
> = z.enum(GithubGQLIpAllowListEntryOrderField);

export const GithubGQLIpAllowListForInstalledAppsEnabledSettingValueSchema: z.ZodType<
    GithubGQLIpAllowListForInstalledAppsEnabledSettingValue,
    GithubGQLIpAllowListForInstalledAppsEnabledSettingValue
> = z.enum(GithubGQLIpAllowListForInstalledAppsEnabledSettingValue);

export const GithubGQLIpAllowListUserLevelEnforcementEnabledSettingValueSchema: z.ZodType<
    GithubGQLIpAllowListUserLevelEnforcementEnabledSettingValue,
    GithubGQLIpAllowListUserLevelEnforcementEnabledSettingValue
> = z.enum(GithubGQLIpAllowListUserLevelEnforcementEnabledSettingValue);

export const GithubGQLIssueClosedStateReasonSchema: z.ZodType<
    GithubGQLIssueClosedStateReason,
    GithubGQLIssueClosedStateReason
> = z.enum(GithubGQLIssueClosedStateReason);

export const GithubGQLIssueCommentOrderFieldSchema: z.ZodType<
    GithubGQLIssueCommentOrderField,
    GithubGQLIssueCommentOrderField
> = z.enum(GithubGQLIssueCommentOrderField);

export const GithubGQLIssueCreationPolicySchema: z.ZodType<
    GithubGQLIssueCreationPolicy,
    GithubGQLIssueCreationPolicy
> = z.enum(GithubGQLIssueCreationPolicy);

export const GithubGQLIssueDependencyOrderFieldSchema: z.ZodType<
    GithubGQLIssueDependencyOrderField,
    GithubGQLIssueDependencyOrderField
> = z.enum(GithubGQLIssueDependencyOrderField);

export const GithubGQLIssueEventConfidenceLevelSchema: z.ZodType<
    GithubGQLIssueEventConfidenceLevel,
    GithubGQLIssueEventConfidenceLevel
> = z.enum(GithubGQLIssueEventConfidenceLevel);

export const GithubGQLIssueFieldDataTypeSchema: z.ZodType<
    GithubGQLIssueFieldDataType,
    GithubGQLIssueFieldDataType
> = z.enum(GithubGQLIssueFieldDataType);

export const GithubGQLIssueFieldOrderFieldSchema: z.ZodType<
    GithubGQLIssueFieldOrderField,
    GithubGQLIssueFieldOrderField
> = z.enum(GithubGQLIssueFieldOrderField);

export const GithubGQLIssueFieldSingleSelectOptionColorSchema: z.ZodType<
    GithubGQLIssueFieldSingleSelectOptionColor,
    GithubGQLIssueFieldSingleSelectOptionColor
> = z.enum(GithubGQLIssueFieldSingleSelectOptionColor);

export const GithubGQLIssueFieldUpdateOperationSchema: z.ZodType<
    GithubGQLIssueFieldUpdateOperation,
    GithubGQLIssueFieldUpdateOperation
> = z.enum(GithubGQLIssueFieldUpdateOperation);

export const GithubGQLIssueFieldVisibilitySchema: z.ZodType<
    GithubGQLIssueFieldVisibility,
    GithubGQLIssueFieldVisibility
> = z.enum(GithubGQLIssueFieldVisibility);

export const GithubGQLIssueOrderFieldSchema: z.ZodType<
    GithubGQLIssueOrderField,
    GithubGQLIssueOrderField
> = z.enum(GithubGQLIssueOrderField);

export const GithubGQLIssueRelatesToOrderFieldSchema: z.ZodType<
    GithubGQLIssueRelatesToOrderField,
    GithubGQLIssueRelatesToOrderField
> = z.enum(GithubGQLIssueRelatesToOrderField);

export const GithubGQLIssueSearchTypeSchema: z.ZodType<
    GithubGQLIssueSearchType,
    GithubGQLIssueSearchType
> = z.enum(GithubGQLIssueSearchType);

export const GithubGQLIssueStateSchema: z.ZodType<GithubGQLIssueState, GithubGQLIssueState> =
    z.enum(GithubGQLIssueState);

export const GithubGQLIssueStateReasonSchema: z.ZodType<
    GithubGQLIssueStateReason,
    GithubGQLIssueStateReason
> = z.enum(GithubGQLIssueStateReason);

export const GithubGQLIssueTimelineItemsItemTypeSchema: z.ZodType<
    GithubGQLIssueTimelineItemsItemType,
    GithubGQLIssueTimelineItemsItemType
> = z.enum(GithubGQLIssueTimelineItemsItemType);

export const GithubGQLIssueTypeColorSchema: z.ZodType<
    GithubGQLIssueTypeColor,
    GithubGQLIssueTypeColor
> = z.enum(GithubGQLIssueTypeColor);

export const GithubGQLIssueTypeOrderFieldSchema: z.ZodType<
    GithubGQLIssueTypeOrderField,
    GithubGQLIssueTypeOrderField
> = z.enum(GithubGQLIssueTypeOrderField);

export const GithubGQLLabelOrderFieldSchema: z.ZodType<
    GithubGQLLabelOrderField,
    GithubGQLLabelOrderField
> = z.enum(GithubGQLLabelOrderField);

export const GithubGQLLanguageOrderFieldSchema: z.ZodType<
    GithubGQLLanguageOrderField,
    GithubGQLLanguageOrderField
> = z.enum(GithubGQLLanguageOrderField);

export const GithubGQLLexicalFallbackReasonSchema: z.ZodType<
    GithubGQLLexicalFallbackReason,
    GithubGQLLexicalFallbackReason
> = z.enum(GithubGQLLexicalFallbackReason);

export const GithubGQLLockReasonSchema: z.ZodType<GithubGQLLockReason, GithubGQLLockReason> =
    z.enum(GithubGQLLockReason);

export const GithubGQLMannequinOrderFieldSchema: z.ZodType<
    GithubGQLMannequinOrderField,
    GithubGQLMannequinOrderField
> = z.enum(GithubGQLMannequinOrderField);

export const GithubGQLMergeCommitMessageSchema: z.ZodType<
    GithubGQLMergeCommitMessage,
    GithubGQLMergeCommitMessage
> = z.enum(GithubGQLMergeCommitMessage);

export const GithubGQLMergeCommitTitleSchema: z.ZodType<
    GithubGQLMergeCommitTitle,
    GithubGQLMergeCommitTitle
> = z.enum(GithubGQLMergeCommitTitle);

export const GithubGQLMergeQueueEntryStateSchema: z.ZodType<
    GithubGQLMergeQueueEntryState,
    GithubGQLMergeQueueEntryState
> = z.enum(GithubGQLMergeQueueEntryState);

export const GithubGQLMergeQueueGroupingStrategySchema: z.ZodType<
    GithubGQLMergeQueueGroupingStrategy,
    GithubGQLMergeQueueGroupingStrategy
> = z.enum(GithubGQLMergeQueueGroupingStrategy);

export const GithubGQLMergeQueueMergeMethodSchema: z.ZodType<
    GithubGQLMergeQueueMergeMethod,
    GithubGQLMergeQueueMergeMethod
> = z.enum(GithubGQLMergeQueueMergeMethod);

export const GithubGQLMergeQueueMergingStrategySchema: z.ZodType<
    GithubGQLMergeQueueMergingStrategy,
    GithubGQLMergeQueueMergingStrategy
> = z.enum(GithubGQLMergeQueueMergingStrategy);

export const GithubGQLMergeStateStatusSchema: z.ZodType<
    GithubGQLMergeStateStatus,
    GithubGQLMergeStateStatus
> = z.enum(GithubGQLMergeStateStatus);

export const GithubGQLMergeableStateSchema: z.ZodType<
    GithubGQLMergeableState,
    GithubGQLMergeableState
> = z.enum(GithubGQLMergeableState);

export const GithubGQLMigrationSourceTypeSchema: z.ZodType<
    GithubGQLMigrationSourceType,
    GithubGQLMigrationSourceType
> = z.enum(GithubGQLMigrationSourceType);

export const GithubGQLMigrationStateSchema: z.ZodType<
    GithubGQLMigrationState,
    GithubGQLMigrationState
> = z.enum(GithubGQLMigrationState);

export const GithubGQLMilestoneOrderFieldSchema: z.ZodType<
    GithubGQLMilestoneOrderField,
    GithubGQLMilestoneOrderField
> = z.enum(GithubGQLMilestoneOrderField);

export const GithubGQLMilestoneStateSchema: z.ZodType<
    GithubGQLMilestoneState,
    GithubGQLMilestoneState
> = z.enum(GithubGQLMilestoneState);

export const GithubGQLNotificationRestrictionSettingValueSchema: z.ZodType<
    GithubGQLNotificationRestrictionSettingValue,
    GithubGQLNotificationRestrictionSettingValue
> = z.enum(GithubGQLNotificationRestrictionSettingValue);

export const GithubGQLOidcProviderTypeSchema: z.ZodType<
    GithubGQLOidcProviderType,
    GithubGQLOidcProviderType
> = z.enum(GithubGQLOidcProviderType);

export const GithubGQLOauthApplicationCreateAuditEntryStateSchema: z.ZodType<
    GithubGQLOauthApplicationCreateAuditEntryState,
    GithubGQLOauthApplicationCreateAuditEntryState
> = z.enum(GithubGQLOauthApplicationCreateAuditEntryState);

export const GithubGQLOperationTypeSchema: z.ZodType<
    GithubGQLOperationType,
    GithubGQLOperationType
> = z.enum(GithubGQLOperationType);

export const GithubGQLOrderDirectionSchema: z.ZodType<
    GithubGQLOrderDirection,
    GithubGQLOrderDirection
> = z.enum(GithubGQLOrderDirection);

export const GithubGQLOrgAddMemberAuditEntryPermissionSchema: z.ZodType<
    GithubGQLOrgAddMemberAuditEntryPermission,
    GithubGQLOrgAddMemberAuditEntryPermission
> = z.enum(GithubGQLOrgAddMemberAuditEntryPermission);

export const GithubGQLOrgCreateAuditEntryBillingPlanSchema: z.ZodType<
    GithubGQLOrgCreateAuditEntryBillingPlan,
    GithubGQLOrgCreateAuditEntryBillingPlan
> = z.enum(GithubGQLOrgCreateAuditEntryBillingPlan);

export const GithubGQLOrgEnterpriseOwnerOrderFieldSchema: z.ZodType<
    GithubGQLOrgEnterpriseOwnerOrderField,
    GithubGQLOrgEnterpriseOwnerOrderField
> = z.enum(GithubGQLOrgEnterpriseOwnerOrderField);

export const GithubGQLOrgRemoveBillingManagerAuditEntryReasonSchema: z.ZodType<
    GithubGQLOrgRemoveBillingManagerAuditEntryReason,
    GithubGQLOrgRemoveBillingManagerAuditEntryReason
> = z.enum(GithubGQLOrgRemoveBillingManagerAuditEntryReason);

export const GithubGQLOrgRemoveMemberAuditEntryMembershipTypeSchema: z.ZodType<
    GithubGQLOrgRemoveMemberAuditEntryMembershipType,
    GithubGQLOrgRemoveMemberAuditEntryMembershipType
> = z.enum(GithubGQLOrgRemoveMemberAuditEntryMembershipType);

export const GithubGQLOrgRemoveMemberAuditEntryReasonSchema: z.ZodType<
    GithubGQLOrgRemoveMemberAuditEntryReason,
    GithubGQLOrgRemoveMemberAuditEntryReason
> = z.enum(GithubGQLOrgRemoveMemberAuditEntryReason);

export const GithubGQLOrgRemoveOutsideCollaboratorAuditEntryMembershipTypeSchema: z.ZodType<
    GithubGQLOrgRemoveOutsideCollaboratorAuditEntryMembershipType,
    GithubGQLOrgRemoveOutsideCollaboratorAuditEntryMembershipType
> = z.enum(GithubGQLOrgRemoveOutsideCollaboratorAuditEntryMembershipType);

export const GithubGQLOrgRemoveOutsideCollaboratorAuditEntryReasonSchema: z.ZodType<
    GithubGQLOrgRemoveOutsideCollaboratorAuditEntryReason,
    GithubGQLOrgRemoveOutsideCollaboratorAuditEntryReason
> = z.enum(GithubGQLOrgRemoveOutsideCollaboratorAuditEntryReason);

export const GithubGQLOrgUpdateDefaultRepositoryPermissionAuditEntryPermissionSchema: z.ZodType<
    GithubGQLOrgUpdateDefaultRepositoryPermissionAuditEntryPermission,
    GithubGQLOrgUpdateDefaultRepositoryPermissionAuditEntryPermission
> = z.enum(GithubGQLOrgUpdateDefaultRepositoryPermissionAuditEntryPermission);

export const GithubGQLOrgUpdateMemberAuditEntryPermissionSchema: z.ZodType<
    GithubGQLOrgUpdateMemberAuditEntryPermission,
    GithubGQLOrgUpdateMemberAuditEntryPermission
> = z.enum(GithubGQLOrgUpdateMemberAuditEntryPermission);

export const GithubGQLOrgUpdateMemberRepositoryCreationPermissionAuditEntryVisibilitySchema: z.ZodType<
    GithubGQLOrgUpdateMemberRepositoryCreationPermissionAuditEntryVisibility,
    GithubGQLOrgUpdateMemberRepositoryCreationPermissionAuditEntryVisibility
> = z.enum(GithubGQLOrgUpdateMemberRepositoryCreationPermissionAuditEntryVisibility);

export const GithubGQLOrganizationCopilotCodeReviewEffortSettingSchema: z.ZodType<
    GithubGQLOrganizationCopilotCodeReviewEffortSetting,
    GithubGQLOrganizationCopilotCodeReviewEffortSetting
> = z.enum(GithubGQLOrganizationCopilotCodeReviewEffortSetting);

export const GithubGQLOrganizationCopilotCodeReviewPolicyConflictSchema: z.ZodType<
    GithubGQLOrganizationCopilotCodeReviewPolicyConflict,
    GithubGQLOrganizationCopilotCodeReviewPolicyConflict
> = z.enum(GithubGQLOrganizationCopilotCodeReviewPolicyConflict);

export const GithubGQLOrganizationCopilotCodeReviewPolicyManagerSchema: z.ZodType<
    GithubGQLOrganizationCopilotCodeReviewPolicyManager,
    GithubGQLOrganizationCopilotCodeReviewPolicyManager
> = z.enum(GithubGQLOrganizationCopilotCodeReviewPolicyManager);

export const GithubGQLOrganizationCopilotCodeReviewPolicyStateSchema: z.ZodType<
    GithubGQLOrganizationCopilotCodeReviewPolicyState,
    GithubGQLOrganizationCopilotCodeReviewPolicyState
> = z.enum(GithubGQLOrganizationCopilotCodeReviewPolicyState);

export const GithubGQLOrganizationCopilotCodeReviewSettingsConflictSchema: z.ZodType<
    GithubGQLOrganizationCopilotCodeReviewSettingsConflict,
    GithubGQLOrganizationCopilotCodeReviewSettingsConflict
> = z.enum(GithubGQLOrganizationCopilotCodeReviewSettingsConflict);

export const GithubGQLOrganizationInvitationRoleSchema: z.ZodType<
    GithubGQLOrganizationInvitationRole,
    GithubGQLOrganizationInvitationRole
> = z.enum(GithubGQLOrganizationInvitationRole);

export const GithubGQLOrganizationInvitationSourceSchema: z.ZodType<
    GithubGQLOrganizationInvitationSource,
    GithubGQLOrganizationInvitationSource
> = z.enum(GithubGQLOrganizationInvitationSource);

export const GithubGQLOrganizationInvitationTypeSchema: z.ZodType<
    GithubGQLOrganizationInvitationType,
    GithubGQLOrganizationInvitationType
> = z.enum(GithubGQLOrganizationInvitationType);

export const GithubGQLOrganizationMemberRoleSchema: z.ZodType<
    GithubGQLOrganizationMemberRole,
    GithubGQLOrganizationMemberRole
> = z.enum(GithubGQLOrganizationMemberRole);

export const GithubGQLOrganizationMembersCanCreateRepositoriesSettingValueSchema: z.ZodType<
    GithubGQLOrganizationMembersCanCreateRepositoriesSettingValue,
    GithubGQLOrganizationMembersCanCreateRepositoriesSettingValue
> = z.enum(GithubGQLOrganizationMembersCanCreateRepositoriesSettingValue);

export const GithubGQLOrganizationMigrationStateSchema: z.ZodType<
    GithubGQLOrganizationMigrationState,
    GithubGQLOrganizationMigrationState
> = z.enum(GithubGQLOrganizationMigrationState);

export const GithubGQLOrganizationOrderFieldSchema: z.ZodType<
    GithubGQLOrganizationOrderField,
    GithubGQLOrganizationOrderField
> = z.enum(GithubGQLOrganizationOrderField);

export const GithubGQLPackageFileOrderFieldSchema: z.ZodType<
    GithubGQLPackageFileOrderField,
    GithubGQLPackageFileOrderField
> = z.enum(GithubGQLPackageFileOrderField);

export const GithubGQLPackageOrderFieldSchema: z.ZodType<
    GithubGQLPackageOrderField,
    GithubGQLPackageOrderField
> = z.enum(GithubGQLPackageOrderField);

export const GithubGQLPackageTypeSchema: z.ZodType<GithubGQLPackageType, GithubGQLPackageType> =
    z.enum(GithubGQLPackageType);

export const GithubGQLPackageVersionOrderFieldSchema: z.ZodType<
    GithubGQLPackageVersionOrderField,
    GithubGQLPackageVersionOrderField
> = z.enum(GithubGQLPackageVersionOrderField);

export const GithubGQLPatchStatusSchema: z.ZodType<GithubGQLPatchStatus, GithubGQLPatchStatus> =
    z.enum(GithubGQLPatchStatus);

export const GithubGQLPendingIssueSuggestionKindSchema: z.ZodType<
    GithubGQLPendingIssueSuggestionKind,
    GithubGQLPendingIssueSuggestionKind
> = z.enum(GithubGQLPendingIssueSuggestionKind);

export const GithubGQLPinnableItemTypeSchema: z.ZodType<
    GithubGQLPinnableItemType,
    GithubGQLPinnableItemType
> = z.enum(GithubGQLPinnableItemType);

export const GithubGQLPinnedDiscussionGradientSchema: z.ZodType<
    GithubGQLPinnedDiscussionGradient,
    GithubGQLPinnedDiscussionGradient
> = z.enum(GithubGQLPinnedDiscussionGradient);

export const GithubGQLPinnedDiscussionPatternSchema: z.ZodType<
    GithubGQLPinnedDiscussionPattern,
    GithubGQLPinnedDiscussionPattern
> = z.enum(GithubGQLPinnedDiscussionPattern);

export const GithubGQLPinnedEnvironmentOrderFieldSchema: z.ZodType<
    GithubGQLPinnedEnvironmentOrderField,
    GithubGQLPinnedEnvironmentOrderField
> = z.enum(GithubGQLPinnedEnvironmentOrderField);

export const GithubGQLProjectCardArchivedStateSchema: z.ZodType<
    GithubGQLProjectCardArchivedState,
    GithubGQLProjectCardArchivedState
> = z.enum(GithubGQLProjectCardArchivedState);

export const GithubGQLProjectCardStateSchema: z.ZodType<
    GithubGQLProjectCardState,
    GithubGQLProjectCardState
> = z.enum(GithubGQLProjectCardState);

export const GithubGQLProjectColumnPurposeSchema: z.ZodType<
    GithubGQLProjectColumnPurpose,
    GithubGQLProjectColumnPurpose
> = z.enum(GithubGQLProjectColumnPurpose);

export const GithubGQLProjectOrderFieldSchema: z.ZodType<
    GithubGQLProjectOrderField,
    GithubGQLProjectOrderField
> = z.enum(GithubGQLProjectOrderField);

export const GithubGQLProjectStateSchema: z.ZodType<GithubGQLProjectState, GithubGQLProjectState> =
    z.enum(GithubGQLProjectState);

export const GithubGQLProjectTemplateSchema: z.ZodType<
    GithubGQLProjectTemplate,
    GithubGQLProjectTemplate
> = z.enum(GithubGQLProjectTemplate);

export const GithubGQLProjectV2CustomFieldTypeSchema: z.ZodType<
    GithubGQLProjectV2CustomFieldType,
    GithubGQLProjectV2CustomFieldType
> = z.enum(GithubGQLProjectV2CustomFieldType);

export const GithubGQLProjectV2FieldOrderFieldSchema: z.ZodType<
    GithubGQLProjectV2FieldOrderField,
    GithubGQLProjectV2FieldOrderField
> = z.enum(GithubGQLProjectV2FieldOrderField);

export const GithubGQLProjectV2FieldTypeSchema: z.ZodType<
    GithubGQLProjectV2FieldType,
    GithubGQLProjectV2FieldType
> = z.enum(GithubGQLProjectV2FieldType);

export const GithubGQLProjectV2ItemArchivedStateSchema: z.ZodType<
    GithubGQLProjectV2ItemArchivedState,
    GithubGQLProjectV2ItemArchivedState
> = z.enum(GithubGQLProjectV2ItemArchivedState);

export const GithubGQLProjectV2ItemFieldValueOrderFieldSchema: z.ZodType<
    GithubGQLProjectV2ItemFieldValueOrderField,
    GithubGQLProjectV2ItemFieldValueOrderField
> = z.enum(GithubGQLProjectV2ItemFieldValueOrderField);

export const GithubGQLProjectV2ItemOrderFieldSchema: z.ZodType<
    GithubGQLProjectV2ItemOrderField,
    GithubGQLProjectV2ItemOrderField
> = z.enum(GithubGQLProjectV2ItemOrderField);

export const GithubGQLProjectV2ItemTypeSchema: z.ZodType<
    GithubGQLProjectV2ItemType,
    GithubGQLProjectV2ItemType
> = z.enum(GithubGQLProjectV2ItemType);

export const GithubGQLProjectV2OrderFieldSchema: z.ZodType<
    GithubGQLProjectV2OrderField,
    GithubGQLProjectV2OrderField
> = z.enum(GithubGQLProjectV2OrderField);

export const GithubGQLProjectV2PermissionLevelSchema: z.ZodType<
    GithubGQLProjectV2PermissionLevel,
    GithubGQLProjectV2PermissionLevel
> = z.enum(GithubGQLProjectV2PermissionLevel);

export const GithubGQLProjectV2RolesSchema: z.ZodType<
    GithubGQLProjectV2Roles,
    GithubGQLProjectV2Roles
> = z.enum(GithubGQLProjectV2Roles);

export const GithubGQLProjectV2SingleSelectFieldOptionColorSchema: z.ZodType<
    GithubGQLProjectV2SingleSelectFieldOptionColor,
    GithubGQLProjectV2SingleSelectFieldOptionColor
> = z.enum(GithubGQLProjectV2SingleSelectFieldOptionColor);

export const GithubGQLProjectV2StateSchema: z.ZodType<
    GithubGQLProjectV2State,
    GithubGQLProjectV2State
> = z.enum(GithubGQLProjectV2State);

export const GithubGQLProjectV2StatusUpdateOrderFieldSchema: z.ZodType<
    GithubGQLProjectV2StatusUpdateOrderField,
    GithubGQLProjectV2StatusUpdateOrderField
> = z.enum(GithubGQLProjectV2StatusUpdateOrderField);

export const GithubGQLProjectV2StatusUpdateStatusSchema: z.ZodType<
    GithubGQLProjectV2StatusUpdateStatus,
    GithubGQLProjectV2StatusUpdateStatus
> = z.enum(GithubGQLProjectV2StatusUpdateStatus);

export const GithubGQLProjectV2ViewLayoutSchema: z.ZodType<
    GithubGQLProjectV2ViewLayout,
    GithubGQLProjectV2ViewLayout
> = z.enum(GithubGQLProjectV2ViewLayout);

export const GithubGQLProjectV2ViewOrderFieldSchema: z.ZodType<
    GithubGQLProjectV2ViewOrderField,
    GithubGQLProjectV2ViewOrderField
> = z.enum(GithubGQLProjectV2ViewOrderField);

export const GithubGQLProjectV2WorkflowsOrderFieldSchema: z.ZodType<
    GithubGQLProjectV2WorkflowsOrderField,
    GithubGQLProjectV2WorkflowsOrderField
> = z.enum(GithubGQLProjectV2WorkflowsOrderField);

export const GithubGQLPullRequestAllowedMergeMethodsSchema: z.ZodType<
    GithubGQLPullRequestAllowedMergeMethods,
    GithubGQLPullRequestAllowedMergeMethods
> = z.enum(GithubGQLPullRequestAllowedMergeMethods);

export const GithubGQLPullRequestBranchUpdateMethodSchema: z.ZodType<
    GithubGQLPullRequestBranchUpdateMethod,
    GithubGQLPullRequestBranchUpdateMethod
> = z.enum(GithubGQLPullRequestBranchUpdateMethod);

export const GithubGQLPullRequestCreationPolicySchema: z.ZodType<
    GithubGQLPullRequestCreationPolicy,
    GithubGQLPullRequestCreationPolicy
> = z.enum(GithubGQLPullRequestCreationPolicy);

export const GithubGQLPullRequestMergeMethodSchema: z.ZodType<
    GithubGQLPullRequestMergeMethod,
    GithubGQLPullRequestMergeMethod
> = z.enum(GithubGQLPullRequestMergeMethod);

export const GithubGQLPullRequestOrderFieldSchema: z.ZodType<
    GithubGQLPullRequestOrderField,
    GithubGQLPullRequestOrderField
> = z.enum(GithubGQLPullRequestOrderField);

export const GithubGQLPullRequestReviewCommentStateSchema: z.ZodType<
    GithubGQLPullRequestReviewCommentState,
    GithubGQLPullRequestReviewCommentState
> = z.enum(GithubGQLPullRequestReviewCommentState);

export const GithubGQLPullRequestReviewDecisionSchema: z.ZodType<
    GithubGQLPullRequestReviewDecision,
    GithubGQLPullRequestReviewDecision
> = z.enum(GithubGQLPullRequestReviewDecision);

export const GithubGQLPullRequestReviewEventSchema: z.ZodType<
    GithubGQLPullRequestReviewEvent,
    GithubGQLPullRequestReviewEvent
> = z.enum(GithubGQLPullRequestReviewEvent);

export const GithubGQLPullRequestReviewStateSchema: z.ZodType<
    GithubGQLPullRequestReviewState,
    GithubGQLPullRequestReviewState
> = z.enum(GithubGQLPullRequestReviewState);

export const GithubGQLPullRequestReviewThreadResolutionReasonSchema: z.ZodType<
    GithubGQLPullRequestReviewThreadResolutionReason,
    GithubGQLPullRequestReviewThreadResolutionReason
> = z.enum(GithubGQLPullRequestReviewThreadResolutionReason);

export const GithubGQLPullRequestReviewThreadSubjectTypeSchema: z.ZodType<
    GithubGQLPullRequestReviewThreadSubjectType,
    GithubGQLPullRequestReviewThreadSubjectType
> = z.enum(GithubGQLPullRequestReviewThreadSubjectType);

export const GithubGQLPullRequestStateSchema: z.ZodType<
    GithubGQLPullRequestState,
    GithubGQLPullRequestState
> = z.enum(GithubGQLPullRequestState);

export const GithubGQLPullRequestTimelineItemsItemTypeSchema: z.ZodType<
    GithubGQLPullRequestTimelineItemsItemType,
    GithubGQLPullRequestTimelineItemsItemType
> = z.enum(GithubGQLPullRequestTimelineItemsItemType);

export const GithubGQLPullRequestUpdateStateSchema: z.ZodType<
    GithubGQLPullRequestUpdateState,
    GithubGQLPullRequestUpdateState
> = z.enum(GithubGQLPullRequestUpdateState);

export const GithubGQLReactionContentSchema: z.ZodType<
    GithubGQLReactionContent,
    GithubGQLReactionContent
> = z.enum(GithubGQLReactionContent);

export const GithubGQLReactionOrderFieldSchema: z.ZodType<
    GithubGQLReactionOrderField,
    GithubGQLReactionOrderField
> = z.enum(GithubGQLReactionOrderField);

export const GithubGQLRefOrderFieldSchema: z.ZodType<
    GithubGQLRefOrderField,
    GithubGQLRefOrderField
> = z.enum(GithubGQLRefOrderField);

export const GithubGQLReleaseOrderFieldSchema: z.ZodType<
    GithubGQLReleaseOrderField,
    GithubGQLReleaseOrderField
> = z.enum(GithubGQLReleaseOrderField);

export const GithubGQLRepoAccessAuditEntryVisibilitySchema: z.ZodType<
    GithubGQLRepoAccessAuditEntryVisibility,
    GithubGQLRepoAccessAuditEntryVisibility
> = z.enum(GithubGQLRepoAccessAuditEntryVisibility);

export const GithubGQLRepoAddMemberAuditEntryVisibilitySchema: z.ZodType<
    GithubGQLRepoAddMemberAuditEntryVisibility,
    GithubGQLRepoAddMemberAuditEntryVisibility
> = z.enum(GithubGQLRepoAddMemberAuditEntryVisibility);

export const GithubGQLRepoArchivedAuditEntryVisibilitySchema: z.ZodType<
    GithubGQLRepoArchivedAuditEntryVisibility,
    GithubGQLRepoArchivedAuditEntryVisibility
> = z.enum(GithubGQLRepoArchivedAuditEntryVisibility);

export const GithubGQLRepoChangeMergeSettingAuditEntryMergeTypeSchema: z.ZodType<
    GithubGQLRepoChangeMergeSettingAuditEntryMergeType,
    GithubGQLRepoChangeMergeSettingAuditEntryMergeType
> = z.enum(GithubGQLRepoChangeMergeSettingAuditEntryMergeType);

export const GithubGQLRepoCreateAuditEntryVisibilitySchema: z.ZodType<
    GithubGQLRepoCreateAuditEntryVisibility,
    GithubGQLRepoCreateAuditEntryVisibility
> = z.enum(GithubGQLRepoCreateAuditEntryVisibility);

export const GithubGQLRepoDestroyAuditEntryVisibilitySchema: z.ZodType<
    GithubGQLRepoDestroyAuditEntryVisibility,
    GithubGQLRepoDestroyAuditEntryVisibility
> = z.enum(GithubGQLRepoDestroyAuditEntryVisibility);

export const GithubGQLRepoRemoveMemberAuditEntryVisibilitySchema: z.ZodType<
    GithubGQLRepoRemoveMemberAuditEntryVisibility,
    GithubGQLRepoRemoveMemberAuditEntryVisibility
> = z.enum(GithubGQLRepoRemoveMemberAuditEntryVisibility);

export const GithubGQLReportedContentClassifiersSchema: z.ZodType<
    GithubGQLReportedContentClassifiers,
    GithubGQLReportedContentClassifiers
> = z.enum(GithubGQLReportedContentClassifiers);

export const GithubGQLRepositoryAffiliationSchema: z.ZodType<
    GithubGQLRepositoryAffiliation,
    GithubGQLRepositoryAffiliation
> = z.enum(GithubGQLRepositoryAffiliation);

export const GithubGQLRepositoryContributionTypeSchema: z.ZodType<
    GithubGQLRepositoryContributionType,
    GithubGQLRepositoryContributionType
> = z.enum(GithubGQLRepositoryContributionType);

export const GithubGQLRepositoryCopilotCodeReviewEffortSettingSchema: z.ZodType<
    GithubGQLRepositoryCopilotCodeReviewEffortSetting,
    GithubGQLRepositoryCopilotCodeReviewEffortSetting
> = z.enum(GithubGQLRepositoryCopilotCodeReviewEffortSetting);

export const GithubGQLRepositoryCustomPropertyValuesEditableBySchema: z.ZodType<
    GithubGQLRepositoryCustomPropertyValuesEditableBy,
    GithubGQLRepositoryCustomPropertyValuesEditableBy
> = z.enum(GithubGQLRepositoryCustomPropertyValuesEditableBy);

export const GithubGQLRepositoryInteractionLimitSchema: z.ZodType<
    GithubGQLRepositoryInteractionLimit,
    GithubGQLRepositoryInteractionLimit
> = z.enum(GithubGQLRepositoryInteractionLimit);

export const GithubGQLRepositoryInteractionLimitExpirySchema: z.ZodType<
    GithubGQLRepositoryInteractionLimitExpiry,
    GithubGQLRepositoryInteractionLimitExpiry
> = z.enum(GithubGQLRepositoryInteractionLimitExpiry);

export const GithubGQLRepositoryInteractionLimitOriginSchema: z.ZodType<
    GithubGQLRepositoryInteractionLimitOrigin,
    GithubGQLRepositoryInteractionLimitOrigin
> = z.enum(GithubGQLRepositoryInteractionLimitOrigin);

export const GithubGQLRepositoryInvitationOrderFieldSchema: z.ZodType<
    GithubGQLRepositoryInvitationOrderField,
    GithubGQLRepositoryInvitationOrderField
> = z.enum(GithubGQLRepositoryInvitationOrderField);

export const GithubGQLRepositoryLockReasonSchema: z.ZodType<
    GithubGQLRepositoryLockReason,
    GithubGQLRepositoryLockReason
> = z.enum(GithubGQLRepositoryLockReason);

export const GithubGQLRepositoryMigrationOrderDirectionSchema: z.ZodType<
    GithubGQLRepositoryMigrationOrderDirection,
    GithubGQLRepositoryMigrationOrderDirection
> = z.enum(GithubGQLRepositoryMigrationOrderDirection);

export const GithubGQLRepositoryMigrationOrderFieldSchema: z.ZodType<
    GithubGQLRepositoryMigrationOrderField,
    GithubGQLRepositoryMigrationOrderField
> = z.enum(GithubGQLRepositoryMigrationOrderField);

export const GithubGQLRepositoryOrderFieldSchema: z.ZodType<
    GithubGQLRepositoryOrderField,
    GithubGQLRepositoryOrderField
> = z.enum(GithubGQLRepositoryOrderField);

export const GithubGQLRepositoryPermissionSchema: z.ZodType<
    GithubGQLRepositoryPermission,
    GithubGQLRepositoryPermission
> = z.enum(GithubGQLRepositoryPermission);

export const GithubGQLRepositoryPrivacySchema: z.ZodType<
    GithubGQLRepositoryPrivacy,
    GithubGQLRepositoryPrivacy
> = z.enum(GithubGQLRepositoryPrivacy);

export const GithubGQLRepositoryRuleOrderFieldSchema: z.ZodType<
    GithubGQLRepositoryRuleOrderField,
    GithubGQLRepositoryRuleOrderField
> = z.enum(GithubGQLRepositoryRuleOrderField);

export const GithubGQLRepositoryRuleTypeSchema: z.ZodType<
    GithubGQLRepositoryRuleType,
    GithubGQLRepositoryRuleType
> = z.enum(GithubGQLRepositoryRuleType);

export const GithubGQLRepositoryRulesetBypassActorBypassModeSchema: z.ZodType<
    GithubGQLRepositoryRulesetBypassActorBypassMode,
    GithubGQLRepositoryRulesetBypassActorBypassMode
> = z.enum(GithubGQLRepositoryRulesetBypassActorBypassMode);

export const GithubGQLRepositoryRulesetTargetSchema: z.ZodType<
    GithubGQLRepositoryRulesetTarget,
    GithubGQLRepositoryRulesetTarget
> = z.enum(GithubGQLRepositoryRulesetTarget);

export const GithubGQLRepositorySuggestedActorFilterSchema: z.ZodType<
    GithubGQLRepositorySuggestedActorFilter,
    GithubGQLRepositorySuggestedActorFilter
> = z.enum(GithubGQLRepositorySuggestedActorFilter);

export const GithubGQLRepositoryVisibilitySchema: z.ZodType<
    GithubGQLRepositoryVisibility,
    GithubGQLRepositoryVisibility
> = z.enum(GithubGQLRepositoryVisibility);

export const GithubGQLRepositoryVulnerabilityAlertDependencyRelationshipSchema: z.ZodType<
    GithubGQLRepositoryVulnerabilityAlertDependencyRelationship,
    GithubGQLRepositoryVulnerabilityAlertDependencyRelationship
> = z.enum(GithubGQLRepositoryVulnerabilityAlertDependencyRelationship);

export const GithubGQLRepositoryVulnerabilityAlertDependencyScopeSchema: z.ZodType<
    GithubGQLRepositoryVulnerabilityAlertDependencyScope,
    GithubGQLRepositoryVulnerabilityAlertDependencyScope
> = z.enum(GithubGQLRepositoryVulnerabilityAlertDependencyScope);

export const GithubGQLRepositoryVulnerabilityAlertStateSchema: z.ZodType<
    GithubGQLRepositoryVulnerabilityAlertState,
    GithubGQLRepositoryVulnerabilityAlertState
> = z.enum(GithubGQLRepositoryVulnerabilityAlertState);

export const GithubGQLRequestableCheckStatusStateSchema: z.ZodType<
    GithubGQLRequestableCheckStatusState,
    GithubGQLRequestableCheckStatusState
> = z.enum(GithubGQLRequestableCheckStatusState);

export const GithubGQLRoleInOrganizationSchema: z.ZodType<
    GithubGQLRoleInOrganization,
    GithubGQLRoleInOrganization
> = z.enum(GithubGQLRoleInOrganization);

export const GithubGQLRuleEnforcementSchema: z.ZodType<
    GithubGQLRuleEnforcement,
    GithubGQLRuleEnforcement
> = z.enum(GithubGQLRuleEnforcement);

export const GithubGQLSamlDigestAlgorithmSchema: z.ZodType<
    GithubGQLSamlDigestAlgorithm,
    GithubGQLSamlDigestAlgorithm
> = z.enum(GithubGQLSamlDigestAlgorithm);

export const GithubGQLSamlSignatureAlgorithmSchema: z.ZodType<
    GithubGQLSamlSignatureAlgorithm,
    GithubGQLSamlSignatureAlgorithm
> = z.enum(GithubGQLSamlSignatureAlgorithm);

export const GithubGQLSavedReplyOrderFieldSchema: z.ZodType<
    GithubGQLSavedReplyOrderField,
    GithubGQLSavedReplyOrderField
> = z.enum(GithubGQLSavedReplyOrderField);

export const GithubGQLSearchTypeSchema: z.ZodType<GithubGQLSearchType, GithubGQLSearchType> =
    z.enum(GithubGQLSearchType);

export const GithubGQLSecurityAdvisoryClassificationSchema: z.ZodType<
    GithubGQLSecurityAdvisoryClassification,
    GithubGQLSecurityAdvisoryClassification
> = z.enum(GithubGQLSecurityAdvisoryClassification);

export const GithubGQLSecurityAdvisoryEcosystemSchema: z.ZodType<
    GithubGQLSecurityAdvisoryEcosystem,
    GithubGQLSecurityAdvisoryEcosystem
> = z.enum(GithubGQLSecurityAdvisoryEcosystem);

export const GithubGQLSecurityAdvisoryIdentifierTypeSchema: z.ZodType<
    GithubGQLSecurityAdvisoryIdentifierType,
    GithubGQLSecurityAdvisoryIdentifierType
> = z.enum(GithubGQLSecurityAdvisoryIdentifierType);

export const GithubGQLSecurityAdvisoryOrderFieldSchema: z.ZodType<
    GithubGQLSecurityAdvisoryOrderField,
    GithubGQLSecurityAdvisoryOrderField
> = z.enum(GithubGQLSecurityAdvisoryOrderField);

export const GithubGQLSecurityAdvisorySeveritySchema: z.ZodType<
    GithubGQLSecurityAdvisorySeverity,
    GithubGQLSecurityAdvisorySeverity
> = z.enum(GithubGQLSecurityAdvisorySeverity);

export const GithubGQLSecurityVulnerabilityOrderFieldSchema: z.ZodType<
    GithubGQLSecurityVulnerabilityOrderField,
    GithubGQLSecurityVulnerabilityOrderField
> = z.enum(GithubGQLSecurityVulnerabilityOrderField);

export const GithubGQLSocialAccountProviderSchema: z.ZodType<
    GithubGQLSocialAccountProvider,
    GithubGQLSocialAccountProvider
> = z.enum(GithubGQLSocialAccountProvider);

export const GithubGQLSponsorAndLifetimeValueOrderFieldSchema: z.ZodType<
    GithubGQLSponsorAndLifetimeValueOrderField,
    GithubGQLSponsorAndLifetimeValueOrderField
> = z.enum(GithubGQLSponsorAndLifetimeValueOrderField);

export const GithubGQLSponsorOrderFieldSchema: z.ZodType<
    GithubGQLSponsorOrderField,
    GithubGQLSponsorOrderField
> = z.enum(GithubGQLSponsorOrderField);

export const GithubGQLSponsorableOrderFieldSchema: z.ZodType<
    GithubGQLSponsorableOrderField,
    GithubGQLSponsorableOrderField
> = z.enum(GithubGQLSponsorableOrderField);

export const GithubGQLSponsorsActivityActionSchema: z.ZodType<
    GithubGQLSponsorsActivityAction,
    GithubGQLSponsorsActivityAction
> = z.enum(GithubGQLSponsorsActivityAction);

export const GithubGQLSponsorsActivityOrderFieldSchema: z.ZodType<
    GithubGQLSponsorsActivityOrderField,
    GithubGQLSponsorsActivityOrderField
> = z.enum(GithubGQLSponsorsActivityOrderField);

export const GithubGQLSponsorsActivityPeriodSchema: z.ZodType<
    GithubGQLSponsorsActivityPeriod,
    GithubGQLSponsorsActivityPeriod
> = z.enum(GithubGQLSponsorsActivityPeriod);

export const GithubGQLSponsorsCountryOrRegionCodeSchema: z.ZodType<
    GithubGQLSponsorsCountryOrRegionCode,
    GithubGQLSponsorsCountryOrRegionCode
> = z.enum(GithubGQLSponsorsCountryOrRegionCode);

export const GithubGQLSponsorsGoalKindSchema: z.ZodType<
    GithubGQLSponsorsGoalKind,
    GithubGQLSponsorsGoalKind
> = z.enum(GithubGQLSponsorsGoalKind);

export const GithubGQLSponsorsListingFeaturedItemFeatureableTypeSchema: z.ZodType<
    GithubGQLSponsorsListingFeaturedItemFeatureableType,
    GithubGQLSponsorsListingFeaturedItemFeatureableType
> = z.enum(GithubGQLSponsorsListingFeaturedItemFeatureableType);

export const GithubGQLSponsorsTierOrderFieldSchema: z.ZodType<
    GithubGQLSponsorsTierOrderField,
    GithubGQLSponsorsTierOrderField
> = z.enum(GithubGQLSponsorsTierOrderField);

export const GithubGQLSponsorshipNewsletterOrderFieldSchema: z.ZodType<
    GithubGQLSponsorshipNewsletterOrderField,
    GithubGQLSponsorshipNewsletterOrderField
> = z.enum(GithubGQLSponsorshipNewsletterOrderField);

export const GithubGQLSponsorshipOrderFieldSchema: z.ZodType<
    GithubGQLSponsorshipOrderField,
    GithubGQLSponsorshipOrderField
> = z.enum(GithubGQLSponsorshipOrderField);

export const GithubGQLSponsorshipPaymentSourceSchema: z.ZodType<
    GithubGQLSponsorshipPaymentSource,
    GithubGQLSponsorshipPaymentSource
> = z.enum(GithubGQLSponsorshipPaymentSource);

export const GithubGQLSponsorshipPrivacySchema: z.ZodType<
    GithubGQLSponsorshipPrivacy,
    GithubGQLSponsorshipPrivacy
> = z.enum(GithubGQLSponsorshipPrivacy);

export const GithubGQLSquashMergeCommitMessageSchema: z.ZodType<
    GithubGQLSquashMergeCommitMessage,
    GithubGQLSquashMergeCommitMessage
> = z.enum(GithubGQLSquashMergeCommitMessage);

export const GithubGQLSquashMergeCommitTitleSchema: z.ZodType<
    GithubGQLSquashMergeCommitTitle,
    GithubGQLSquashMergeCommitTitle
> = z.enum(GithubGQLSquashMergeCommitTitle);

export const GithubGQLStarOrderFieldSchema: z.ZodType<
    GithubGQLStarOrderField,
    GithubGQLStarOrderField
> = z.enum(GithubGQLStarOrderField);

export const GithubGQLStatusStateSchema: z.ZodType<GithubGQLStatusState, GithubGQLStatusState> =
    z.enum(GithubGQLStatusState);

export const GithubGQLSubscriptionStateSchema: z.ZodType<
    GithubGQLSubscriptionState,
    GithubGQLSubscriptionState
> = z.enum(GithubGQLSubscriptionState);

export const GithubGQLTeamMemberOrderFieldSchema: z.ZodType<
    GithubGQLTeamMemberOrderField,
    GithubGQLTeamMemberOrderField
> = z.enum(GithubGQLTeamMemberOrderField);

export const GithubGQLTeamMemberRoleSchema: z.ZodType<
    GithubGQLTeamMemberRole,
    GithubGQLTeamMemberRole
> = z.enum(GithubGQLTeamMemberRole);

export const GithubGQLTeamMembershipTypeSchema: z.ZodType<
    GithubGQLTeamMembershipType,
    GithubGQLTeamMembershipType
> = z.enum(GithubGQLTeamMembershipType);

export const GithubGQLTeamNotificationSettingSchema: z.ZodType<
    GithubGQLTeamNotificationSetting,
    GithubGQLTeamNotificationSetting
> = z.enum(GithubGQLTeamNotificationSetting);

export const GithubGQLTeamOrderFieldSchema: z.ZodType<
    GithubGQLTeamOrderField,
    GithubGQLTeamOrderField
> = z.enum(GithubGQLTeamOrderField);

export const GithubGQLTeamPrivacySchema: z.ZodType<GithubGQLTeamPrivacy, GithubGQLTeamPrivacy> =
    z.enum(GithubGQLTeamPrivacy);

export const GithubGQLTeamRepositoryOrderFieldSchema: z.ZodType<
    GithubGQLTeamRepositoryOrderField,
    GithubGQLTeamRepositoryOrderField
> = z.enum(GithubGQLTeamRepositoryOrderField);

export const GithubGQLTeamReviewAssignmentAlgorithmSchema: z.ZodType<
    GithubGQLTeamReviewAssignmentAlgorithm,
    GithubGQLTeamReviewAssignmentAlgorithm
> = z.enum(GithubGQLTeamReviewAssignmentAlgorithm);

export const GithubGQLTeamRoleSchema: z.ZodType<GithubGQLTeamRole, GithubGQLTeamRole> =
    z.enum(GithubGQLTeamRole);

export const GithubGQLThreadSubscriptionFormActionSchema: z.ZodType<
    GithubGQLThreadSubscriptionFormAction,
    GithubGQLThreadSubscriptionFormAction
> = z.enum(GithubGQLThreadSubscriptionFormAction);

export const GithubGQLThreadSubscriptionStateSchema: z.ZodType<
    GithubGQLThreadSubscriptionState,
    GithubGQLThreadSubscriptionState
> = z.enum(GithubGQLThreadSubscriptionState);

export const GithubGQLTopicSuggestionDeclineReasonSchema: z.ZodType<
    GithubGQLTopicSuggestionDeclineReason,
    GithubGQLTopicSuggestionDeclineReason
> = z.enum(GithubGQLTopicSuggestionDeclineReason);

export const GithubGQLTrackedIssueStatesSchema: z.ZodType<
    GithubGQLTrackedIssueStates,
    GithubGQLTrackedIssueStates
> = z.enum(GithubGQLTrackedIssueStates);

export const GithubGQLTwoFactorCredentialSecurityTypeSchema: z.ZodType<
    GithubGQLTwoFactorCredentialSecurityType,
    GithubGQLTwoFactorCredentialSecurityType
> = z.enum(GithubGQLTwoFactorCredentialSecurityType);

export const GithubGQLUserBlockDurationSchema: z.ZodType<
    GithubGQLUserBlockDuration,
    GithubGQLUserBlockDuration
> = z.enum(GithubGQLUserBlockDuration);

export const GithubGQLUserStatusOrderFieldSchema: z.ZodType<
    GithubGQLUserStatusOrderField,
    GithubGQLUserStatusOrderField
> = z.enum(GithubGQLUserStatusOrderField);

export const GithubGQLUserViewTypeSchema: z.ZodType<GithubGQLUserViewType, GithubGQLUserViewType> =
    z.enum(GithubGQLUserViewType);

export const GithubGQLVerifiableDomainOrderFieldSchema: z.ZodType<
    GithubGQLVerifiableDomainOrderField,
    GithubGQLVerifiableDomainOrderField
> = z.enum(GithubGQLVerifiableDomainOrderField);

export const GithubGQLWorkflowRunOrderFieldSchema: z.ZodType<
    GithubGQLWorkflowRunOrderField,
    GithubGQLWorkflowRunOrderField
> = z.enum(GithubGQLWorkflowRunOrderField);

export const GithubGQLWorkflowStateSchema: z.ZodType<
    GithubGQLWorkflowState,
    GithubGQLWorkflowState
> = z.enum(GithubGQLWorkflowState);

export function GithubGQLGetCommunicationCommentsQuerySchema(): z.ZodType<GithubGQLGetCommunicationCommentsQuery> {
    return z.object({
        node: z
            .union([
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({
                    comments: z.object({
                        nodes: z
                            .array(
                                z
                                    .object({
                                        id: z.string(),
                                        replies: z.object({
                                            totalCount: z.number(),
                                        }),
                                        createdAt: z.string(),
                                        author: z
                                            .union([
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("Bot"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("EnterpriseUserAccount"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("Mannequin"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("Organization"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("User"),
                                                }),
                                            ])
                                            .nullable(),
                                    })
                                    .nullable(),
                            )
                            .nullable(),
                        pageInfo: z.object({
                            hasNextPage: z.boolean(),
                            endCursor: z.string().nullable(),
                        }),
                    }),
                }),
                z.object({}),
                z.object({
                    replies: z.object({
                        nodes: z
                            .array(
                                z
                                    .object({
                                        id: z.string(),
                                        createdAt: z.string(),
                                        author: z
                                            .union([
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("Bot"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("EnterpriseUserAccount"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("Mannequin"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("Organization"),
                                                }),
                                                z.object({
                                                    id: z.string(),
                                                    __typename: z.literal("User"),
                                                }),
                                            ])
                                            .nullable(),
                                    })
                                    .nullable(),
                            )
                            .nullable(),
                        pageInfo: z.object({
                            hasNextPage: z.boolean(),
                            endCursor: z.string().nullable(),
                        }),
                    }),
                }),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
            ])
            .nullable(),
    });
}

export function GithubGQLGetCommunicationDiscussionsQuerySchema(): z.ZodType<GithubGQLGetCommunicationDiscussionsQuery> {
    return z.object({
        repository: z
            .object({
                hasDiscussionsEnabled: z.boolean(),
                discussionCategories: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    id: z.string(),
                                    name: z.string(),
                                    isAnswerable: z.boolean(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
                discussions: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    id: z.string(),
                                    number: z.number(),
                                    title: z.string(),
                                    url: z.string(),
                                    createdAt: z.string(),
                                    author: z
                                        .union([
                                            z.object({
                                                id: z.string(),
                                            }),
                                            z.object({
                                                id: z.string(),
                                            }),
                                            z.object({
                                                id: z.string(),
                                            }),
                                            z.object({
                                                id: z.string(),
                                            }),
                                            z.object({
                                                id: z.string(),
                                            }),
                                        ])
                                        .nullable(),
                                    upvoteCount: z.number(),
                                    category: z.object({
                                        id: z.string(),
                                        name: z.string(),
                                        isAnswerable: z.boolean(),
                                    }),
                                    answer: z
                                        .object({
                                            id: z.string(),
                                        })
                                        .nullable(),
                                    comments: z.object({
                                        totalCount: z.number(),
                                    }),
                                })
                                .nullable(),
                        )
                        .nullable(),
                    pageInfo: z.object({
                        hasNextPage: z.boolean(),
                        endCursor: z.string().nullable(),
                    }),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetOrgDashboardProfileQuerySchema(): z.ZodType<GithubGQLGetOrgDashboardProfileQuery> {
    return z.object({
        organization: z
            .object({
                login: z.string(),
                name: z.string().nullable(),
                avatarUrl: z.string(),
                url: z.string(),
                description: z.string().nullable(),
                location: z.string().nullable(),
                websiteUrl: z.string().nullable(),
                twitterUsername: z.string().nullable(),
                membersWithRole: z.object({
                    totalCount: z.number(),
                }),
                repositories: z.object({
                    totalCount: z.number(),
                }),
                createdAt: z.string(),
            })
            .nullable(),
    });
}

export function GithubGQLGetOrgProfileDetailsQuerySchema(): z.ZodType<GithubGQLGetOrgProfileDetailsQuery> {
    return z.object({
        organization: z
            .object({
                login: z.string(),
                name: z.string().nullable(),
                avatarUrl: z.string(),
                url: z.string(),
                description: z.string().nullable(),
                location: z.string().nullable(),
                websiteUrl: z.string().nullable(),
                twitterUsername: z.string().nullable(),
                repositories: z.object({
                    totalCount: z.number(),
                }),
                createdAt: z.string(),
            })
            .nullable(),
    });
}

export function GithubGQLGetOrgProfileMembersQuerySchema(): z.ZodType<GithubGQLGetOrgProfileMembersQuery> {
    return z.object({
        organization: z
            .object({
                membersWithRole: z.object({
                    totalCount: z.number(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetOrgPublicRepositoriesQuerySchema(): z.ZodType<GithubGQLGetOrgPublicRepositoriesQuery> {
    return z.object({
        organization: z
            .object({
                repositories: z.object({
                    totalCount: z.number(),
                    pageInfo: z.object({
                        hasNextPage: z.boolean(),
                        endCursor: z.string().nullable(),
                    }),
                    nodes: z
                        .array(
                            z
                                .object({
                                    name: z.string(),
                                    nameWithOwner: z.string(),
                                    url: z.string(),
                                    stargazerCount: z.number(),
                                    forkCount: z.number(),
                                    updatedAt: z.string(),
                                    primaryLanguage: z
                                        .object({
                                            name: z.string(),
                                            color: z.string().nullable(),
                                        })
                                        .nullable(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoActivityBranchesQuerySchema(): z.ZodType<GithubGQLGetRepoActivityBranchesQuery> {
    return z.object({
        repository: z
            .object({
                visibility: GithubGQLRepositoryVisibilitySchema,
                defaultBranchRef: z
                    .object({
                        name: z.string(),
                    })
                    .nullable(),
                refs: z
                    .object({
                        nodes: z
                            .array(
                                z
                                    .object({
                                        name: z.string(),
                                    })
                                    .nullable(),
                            )
                            .nullable(),
                        pageInfo: z.object({
                            hasNextPage: z.boolean(),
                            endCursor: z.string().nullable(),
                        }),
                    })
                    .nullable(),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoActivityQuerySchema(): z.ZodType<GithubGQLGetRepoActivityQuery> {
    return z.object({
        repository: z
            .object({
                visibility: GithubGQLRepositoryVisibilitySchema,
                name: z.string(),
                owner: z.union([
                    z.object({
                        login: z.string(),
                    }),
                    z.object({
                        login: z.string(),
                    }),
                ]),
                defaultBranchRef: z
                    .object({
                        name: z.string(),
                        target: z
                            .union([
                                z.object({}),
                                z.object({
                                    history: z.object({
                                        pageInfo: z.object({
                                            endCursor: z.string().nullable(),
                                            hasNextPage: z.boolean(),
                                        }),
                                        nodes: z
                                            .array(
                                                z
                                                    .object({
                                                        oid: z.string(),
                                                        abbreviatedOid: z.string(),
                                                        committedDate: z.string(),
                                                        messageHeadline: z.string(),
                                                        url: z.string(),
                                                        changedFilesIfAvailable: z
                                                            .number()
                                                            .nullable()
                                                            .optional(),
                                                        author: z
                                                            .object({
                                                                name: z.string().nullable(),
                                                                user: z
                                                                    .object({
                                                                        login: z.string(),
                                                                    })
                                                                    .nullable(),
                                                            })
                                                            .nullable(),
                                                    })
                                                    .nullable(),
                                            )
                                            .nullable(),
                                    }),
                                }),
                                z.object({}),
                                z.object({}),
                            ])
                            .nullable(),
                    })
                    .nullable()
                    .optional(),
                selectedBranch: z
                    .object({
                        name: z.string(),
                        target: z
                            .union([
                                z.object({}),
                                z.object({
                                    history: z.object({
                                        pageInfo: z.object({
                                            endCursor: z.string().nullable(),
                                            hasNextPage: z.boolean(),
                                        }),
                                        nodes: z
                                            .array(
                                                z
                                                    .object({
                                                        oid: z.string(),
                                                        abbreviatedOid: z.string(),
                                                        committedDate: z.string(),
                                                        messageHeadline: z.string(),
                                                        url: z.string(),
                                                        changedFilesIfAvailable: z
                                                            .number()
                                                            .nullable()
                                                            .optional(),
                                                        author: z
                                                            .object({
                                                                name: z.string().nullable(),
                                                                user: z
                                                                    .object({
                                                                        login: z.string(),
                                                                    })
                                                                    .nullable(),
                                                            })
                                                            .nullable(),
                                                    })
                                                    .nullable(),
                                            )
                                            .nullable(),
                                    }),
                                }),
                                z.object({}),
                                z.object({}),
                            ])
                            .nullable(),
                    })
                    .nullable()
                    .optional(),
                pullRequests: z
                    .object({
                        pageInfo: z.object({
                            endCursor: z.string().nullable(),
                            hasNextPage: z.boolean(),
                        }),
                        nodes: z
                            .array(
                                z
                                    .object({
                                        id: z.string(),
                                        number: z.number(),
                                        title: z.string(),
                                        url: z.string(),
                                        createdAt: z.string(),
                                        updatedAt: z.string(),
                                        mergedAt: z.string().nullable(),
                                        baseRefName: z.string(),
                                        isDraft: z.boolean(),
                                        author: z
                                            .union([
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                            ])
                                            .nullable(),
                                        mergedBy: z
                                            .union([
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                            ])
                                            .nullable(),
                                        reviews: z
                                            .object({
                                                totalCount: z.number(),
                                            })
                                            .nullable()
                                            .optional(),
                                        statusCheckRollup: z
                                            .object({
                                                state: GithubGQLStatusStateSchema,
                                            })
                                            .nullable()
                                            .optional(),
                                    })
                                    .nullable(),
                            )
                            .nullable(),
                    })
                    .optional(),
                issues: z
                    .object({
                        pageInfo: z.object({
                            endCursor: z.string().nullable(),
                            hasNextPage: z.boolean(),
                        }),
                        nodes: z
                            .array(
                                z
                                    .object({
                                        id: z.string(),
                                        number: z.number(),
                                        title: z.string(),
                                        url: z.string(),
                                        createdAt: z.string(),
                                        updatedAt: z.string(),
                                        closedAt: z.string().nullable(),
                                        stateReason: GithubGQLIssueStateReasonSchema.nullable(),
                                        author: z
                                            .union([
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                                z.object({
                                                    login: z.string(),
                                                }),
                                            ])
                                            .nullable(),
                                        labels: z
                                            .object({
                                                nodes: z
                                                    .array(
                                                        z
                                                            .object({
                                                                name: z.string(),
                                                            })
                                                            .nullable(),
                                                    )
                                                    .nullable(),
                                            })
                                            .nullable()
                                            .optional(),
                                        timelineItems: z
                                            .object({
                                                nodes: z
                                                    .array(
                                                        z
                                                            .union([
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({
                                                                    createdAt: z.string(),
                                                                    actor: z
                                                                        .union([
                                                                            z.object({
                                                                                login: z.string(),
                                                                            }),
                                                                            z.object({
                                                                                login: z.string(),
                                                                            }),
                                                                            z.object({
                                                                                login: z.string(),
                                                                            }),
                                                                            z.object({
                                                                                login: z.string(),
                                                                            }),
                                                                            z.object({
                                                                                login: z.string(),
                                                                            }),
                                                                        ])
                                                                        .nullable(),
                                                                }),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                                z.object({}),
                                                            ])
                                                            .nullable(),
                                                    )
                                                    .nullable(),
                                            })
                                            .optional(),
                                    })
                                    .nullable(),
                            )
                            .nullable(),
                    })
                    .optional(),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoCommitStatusQuerySchema(): z.ZodType<GithubGQLGetRepoCommitStatusQuery> {
    return z.object({
        repository: z
            .object({
                visibility: GithubGQLRepositoryVisibilitySchema,
                defaultBranchRef: z
                    .object({
                        name: z.string(),
                        target: z
                            .union([
                                z.object({}),
                                z.object({
                                    oid: z.string(),
                                    history: z.object({
                                        totalCount: z.number(),
                                        pageInfo: z.object({
                                            hasNextPage: z.boolean(),
                                            endCursor: z.string().nullable(),
                                        }),
                                        nodes: z
                                            .array(
                                                z
                                                    .object({
                                                        oid: z.string(),
                                                        committedDate: z.string(),
                                                        additions: z.number(),
                                                        deletions: z.number(),
                                                    })
                                                    .nullable(),
                                            )
                                            .nullable(),
                                    }),
                                }),
                                z.object({}),
                                z.object({}),
                            ])
                            .nullable(),
                    })
                    .nullable(),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoCommitStatusPageInfoQuerySchema(): z.ZodType<GithubGQLGetRepoCommitStatusPageInfoQuery> {
    return z.object({
        repository: z
            .object({
                defaultBranchRef: z
                    .object({
                        target: z
                            .union([
                                z.object({}),
                                z.object({
                                    history: z.object({
                                        pageInfo: z.object({
                                            hasNextPage: z.boolean(),
                                            endCursor: z.string().nullable(),
                                        }),
                                    }),
                                }),
                                z.object({}),
                                z.object({}),
                            ])
                            .nullable(),
                    })
                    .nullable(),
            })
            .nullable(),
    });
}

export function GithubGQLGetCommitTimesQuerySchema(): z.ZodType<GithubGQLGetCommitTimesQuery> {
    return z.object({
        user: z
            .object({
                repositories: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    name: z.string(),
                                    defaultBranchRef: z
                                        .object({
                                            target: z
                                                .union([
                                                    z.object({}),
                                                    z.object({
                                                        history: z.object({
                                                            nodes: z
                                                                .array(
                                                                    z
                                                                        .object({
                                                                            committedDate:
                                                                                z.string(),
                                                                        })
                                                                        .nullable(),
                                                                )
                                                                .nullable(),
                                                        }),
                                                    }),
                                                    z.object({}),
                                                    z.object({}),
                                                ])
                                                .nullable(),
                                        })
                                        .nullable(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoIssueStatsPageQuerySchema(): z.ZodType<GithubGQLGetRepoIssueStatsPageQuery> {
    return z.object({
        repository: z
            .object({
                issues: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    state: GithubGQLIssueStateSchema,
                                    stateReason: GithubGQLIssueStateReasonSchema.nullable(),
                                    createdAt: z.string(),
                                    closedAt: z.string().nullable(),
                                    comments: z.object({
                                        totalCount: z.number(),
                                    }),
                                    assignees: z.object({
                                        totalCount: z.number(),
                                    }),
                                    labels: z
                                        .object({
                                            nodes: z
                                                .array(
                                                    z
                                                        .object({
                                                            name: z.string(),
                                                        })
                                                        .nullable(),
                                                )
                                                .nullable(),
                                            pageInfo: z.object({
                                                hasNextPage: z.boolean(),
                                            }),
                                        })
                                        .nullable(),
                                    issueType: z
                                        .object({
                                            name: z.string(),
                                        })
                                        .nullable(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                    pageInfo: z.object({
                        endCursor: z.string().nullable(),
                        hasNextPage: z.boolean(),
                    }),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoLanguagesQuerySchema(): z.ZodType<GithubGQLGetRepoLanguagesQuery> {
    return z.object({
        user: z
            .object({
                repositories: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    name: z.string(),
                                    languages: z
                                        .object({
                                            totalSize: z.number(),
                                            edges: z
                                                .array(
                                                    z
                                                        .object({
                                                            size: z.number(),
                                                            node: z.object({
                                                                name: z.string(),
                                                            }),
                                                        })
                                                        .nullable(),
                                                )
                                                .nullable(),
                                        })
                                        .nullable(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoPopularIssuePageQuerySchema(): z.ZodType<GithubGQLGetRepoPopularIssuePageQuery> {
    return z.object({
        repository: z
            .object({
                issues: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    number: z.number(),
                                    title: z.string(),
                                    url: z.string(),
                                    updatedAt: z.string(),
                                    comments: z.object({
                                        totalCount: z.number(),
                                    }),
                                    reactionGroups: z
                                        .array(
                                            z.object({
                                                content: GithubGQLReactionContentSchema,
                                                reactors: z.object({
                                                    totalCount: z.number(),
                                                }),
                                            }),
                                        )
                                        .nullable(),
                                    reactions: z.object({
                                        totalCount: z.number(),
                                        nodes: z
                                            .array(
                                                z
                                                    .object({
                                                        createdAt: z.string(),
                                                    })
                                                    .nullable(),
                                            )
                                            .nullable(),
                                    }),
                                })
                                .nullable(),
                        )
                        .nullable(),
                    pageInfo: z.object({
                        endCursor: z.string().nullable(),
                        hasNextPage: z.boolean(),
                    }),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoProjectBranchesQuerySchema(): z.ZodType<GithubGQLGetRepoProjectBranchesQuery> {
    return z.object({
        repository: z
            .object({
                visibility: GithubGQLRepositoryVisibilitySchema,
                defaultBranchRef: z
                    .object({
                        name: z.string(),
                    })
                    .nullable(),
                refs: z
                    .object({
                        totalCount: z.number(),
                        pageInfo: z.object({
                            endCursor: z.string().nullable(),
                            hasNextPage: z.boolean(),
                        }),
                        nodes: z
                            .array(
                                z
                                    .object({
                                        name: z.string(),
                                        target: z
                                            .union([
                                                z.object({}),
                                                z.object({
                                                    committedDate: z.string(),
                                                }),
                                                z.object({}),
                                                z.object({}),
                                            ])
                                            .nullable(),
                                    })
                                    .nullable(),
                            )
                            .nullable(),
                    })
                    .nullable(),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoProjectDeploymentStatusesQuerySchema(): z.ZodType<GithubGQLGetRepoProjectDeploymentStatusesQuery> {
    return z.object({
        node: z
            .union([
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({
                    statuses: z
                        .object({
                            pageInfo: z.object({
                                hasNextPage: z.boolean(),
                                endCursor: z.string().nullable(),
                            }),
                            nodes: z
                                .array(
                                    z
                                        .object({
                                            id: z.string(),
                                            state: GithubGQLDeploymentStatusStateSchema,
                                            createdAt: z.string(),
                                        })
                                        .nullable(),
                                )
                                .nullable(),
                        })
                        .nullable(),
                }),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
                z.object({}),
            ])
            .nullable(),
    });
}

export function GithubGQLGetRepoProjectDeploymentsQuerySchema(): z.ZodType<GithubGQLGetRepoProjectDeploymentsQuery> {
    return z.object({
        repository: z
            .object({
                visibility: GithubGQLRepositoryVisibilitySchema,
                deployments: z.object({
                    pageInfo: z.object({
                        hasNextPage: z.boolean(),
                        endCursor: z.string().nullable(),
                    }),
                    nodes: z
                        .array(
                            z
                                .object({
                                    id: z.string(),
                                    createdAt: z.string(),
                                    statuses: z
                                        .object({
                                            pageInfo: z.object({
                                                hasNextPage: z.boolean(),
                                                endCursor: z.string().nullable(),
                                            }),
                                            nodes: z
                                                .array(
                                                    z
                                                        .object({
                                                            id: z.string(),
                                                            state: GithubGQLDeploymentStatusStateSchema,
                                                            createdAt: z.string(),
                                                        })
                                                        .nullable(),
                                                )
                                                .nullable(),
                                        })
                                        .nullable(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoProjectOverviewQuerySchema(): z.ZodType<GithubGQLGetRepoProjectOverviewQuery> {
    return z.object({
        repository: z
            .object({
                id: z.string(),
                name: z.string(),
                owner: z.union([
                    z.object({
                        login: z.string(),
                    }),
                    z.object({
                        login: z.string(),
                    }),
                ]),
                visibility: GithubGQLRepositoryVisibilitySchema,
                defaultBranchRef: z
                    .object({
                        target: z
                            .union([
                                z.object({}),
                                z.object({
                                    tree: z.object({
                                        oid: z.string(),
                                    }),
                                }),
                                z.object({}),
                                z.object({}),
                            ])
                            .nullable(),
                    })
                    .nullable(),
                diskUsage: z.number().nullable(),
                languages: z
                    .object({
                        totalSize: z.number(),
                        edges: z
                            .array(
                                z
                                    .object({
                                        size: z.number(),
                                        node: z.object({
                                            name: z.string(),
                                        }),
                                    })
                                    .nullable(),
                            )
                            .nullable(),
                    })
                    .nullable(),
                openIssues: z.object({
                    totalCount: z.number(),
                }),
                closedIssues: z.object({
                    totalCount: z.number(),
                }),
                openPullRequests: z.object({
                    totalCount: z.number(),
                }),
                mergedPullRequests: z.object({
                    totalCount: z.number(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoPullClosingIssuesQuerySchema(): z.ZodType<GithubGQLGetRepoPullClosingIssuesQuery> {
    return z.object({
        repository: z
            .object({
                pullRequest: z
                    .object({
                        closingIssuesReferences: z
                            .object({
                                nodes: z
                                    .array(
                                        z
                                            .object({
                                                id: z.string(),
                                                repository: z.object({
                                                    nameWithOwner: z.string(),
                                                }),
                                            })
                                            .nullable(),
                                    )
                                    .nullable(),
                                pageInfo: z.object({
                                    endCursor: z.string().nullable(),
                                    hasNextPage: z.boolean(),
                                }),
                            })
                            .nullable(),
                    })
                    .nullable(),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepoPullTotalsQuerySchema(): z.ZodType<GithubGQLGetRepoPullTotalsQuery> {
    return z.object({
        repository: z
            .object({
                open: z.object({
                    totalCount: z.number(),
                }),
                merged: z.object({
                    totalCount: z.number(),
                }),
                closed: z.object({
                    totalCount: z.number(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetRepositoryDashboardProfileQuerySchema(): z.ZodType<GithubGQLGetRepositoryDashboardProfileQuery> {
    return z.object({
        repository: z
            .object({
                name: z.string(),
                nameWithOwner: z.string(),
                description: z.string().nullable(),
                visibility: GithubGQLRepositoryVisibilitySchema,
                url: z.string(),
                pushedAt: z.string().nullable(),
                owner: z.union([
                    z.object({
                        login: z.string(),
                        avatarUrl: z.string(),
                    }),
                    z.object({
                        login: z.string(),
                        avatarUrl: z.string(),
                    }),
                ]),
                licenseInfo: z
                    .object({
                        name: z.string(),
                    })
                    .nullable(),
                defaultBranchRef: z
                    .object({
                        name: z.string(),
                    })
                    .nullable(),
                repositoryTopics: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    topic: z.object({
                                        name: z.string(),
                                    }),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
                stargazerCount: z.number(),
                forkCount: z.number(),
                watchers: z.object({
                    totalCount: z.number(),
                }),
                issues: z.object({
                    totalCount: z.number(),
                }),
                pullRequests: z.object({
                    totalCount: z.number(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetSearchUsersQuerySchema(): z.ZodType<GithubGQLGetSearchUsersQuery> {
    return z.object({
        search: z.object({
            userCount: z.number(),
            pageInfo: z.object({
                hasNextPage: z.boolean(),
                endCursor: z.string().nullable(),
            }),
            nodes: z
                .array(
                    z
                        .union([
                            z.object({
                                __typename: z.literal("App"),
                            }),
                            z.object({
                                __typename: z.literal("Discussion"),
                            }),
                            z.object({
                                __typename: z.literal("Issue"),
                            }),
                            z.object({
                                __typename: z.literal("MarketplaceListing"),
                            }),
                            z.object({
                                __typename: z.literal("Organization"),
                                id: z.string(),
                                login: z.string(),
                                name: z.string().nullable(),
                                avatarUrl: z.string(),
                                url: z.string(),
                                bio: z.string().nullable(),
                                location: z.string().nullable(),
                                updatedAt: z.string(),
                            }),
                            z.object({
                                __typename: z.literal("PullRequest"),
                            }),
                            z.object({
                                __typename: z.literal("Repository"),
                            }),
                            z.object({
                                __typename: z.literal("User"),
                                id: z.string(),
                                login: z.string(),
                                name: z.string().nullable(),
                                avatarUrl: z.string(),
                                url: z.string(),
                                bio: z.string().nullable(),
                                location: z.string().nullable(),
                                updatedAt: z.string(),
                            }),
                        ])
                        .nullable(),
                )
                .nullable(),
        }),
    });
}

export function GithubGQLGetCommitActivityQuerySchema(): z.ZodType<GithubGQLGetCommitActivityQuery> {
    return z.object({
        user: z
            .object({
                contributionsCollection: z.object({
                    totalCommitContributions: z.number(),
                    commitContributionsByRepository: z.array(
                        z.object({
                            repository: z.object({
                                name: z.string(),
                                nameWithOwner: z.string(),
                            }),
                            contributions: z.object({
                                nodes: z
                                    .array(
                                        z
                                            .object({
                                                occurredAt: z.string(),
                                                commitCount: z.number(),
                                            })
                                            .nullable(),
                                    )
                                    .nullable(),
                                pageInfo: z.object({
                                    hasNextPage: z.boolean(),
                                    endCursor: z.string().nullable(),
                                }),
                            }),
                        }),
                    ),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetUserDashboardProfileQuerySchema(): z.ZodType<GithubGQLGetUserDashboardProfileQuery> {
    return z.object({
        user: z
            .object({
                login: z.string(),
                name: z.string().nullable(),
                avatarUrl: z.string(),
                url: z.string(),
                bio: z.string().nullable(),
                location: z.string().nullable(),
                company: z.string().nullable(),
                websiteUrl: z.string().nullable(),
                createdAt: z.string(),
                followers: z.object({
                    totalCount: z.number(),
                }),
                following: z.object({
                    totalCount: z.number(),
                }),
                socialAccounts: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    url: z.string(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
                contributionsCollection: z.object({
                    contributionCalendar: z.object({
                        totalContributions: z.number(),
                        weeks: z.array(
                            z.object({
                                contributionDays: z.array(
                                    z.object({
                                        date: z.string(),
                                        contributionCount: z.number(),
                                    }),
                                ),
                            }),
                        ),
                    }),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetUserQuerySchema(): z.ZodType<GithubGQLGetUserQuery> {
    return z.object({
        user: z
            .object({
                login: z.string(),
                avatarUrl: z.string(),
            })
            .nullable(),
    });
}

export function GithubGQLGetUserPublicRepositoriesQuerySchema(): z.ZodType<GithubGQLGetUserPublicRepositoriesQuery> {
    return z.object({
        user: z
            .object({
                repositories: z.object({
                    totalCount: z.number(),
                    pageInfo: z.object({
                        hasNextPage: z.boolean(),
                        endCursor: z.string().nullable(),
                    }),
                    nodes: z
                        .array(
                            z
                                .object({
                                    name: z.string(),
                                    nameWithOwner: z.string(),
                                    url: z.string(),
                                    stargazerCount: z.number(),
                                    forkCount: z.number(),
                                    updatedAt: z.string(),
                                    primaryLanguage: z
                                        .object({
                                            name: z.string(),
                                            color: z.string().nullable(),
                                        })
                                        .nullable(),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetUserRecentActivityQuerySchema(): z.ZodType<GithubGQLGetUserRecentActivityQuery> {
    return z.object({
        user: z
            .object({
                id: z.string(),
                issues: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    id: z.string(),
                                    number: z.number(),
                                    title: z.string(),
                                    state: GithubGQLIssueStateSchema,
                                    createdAt: z.string(),
                                    url: z.string(),
                                    author: z
                                        .union([
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                        ])
                                        .nullable(),
                                    comments: z.object({
                                        totalCount: z.number(),
                                    }),
                                    repository: z.object({
                                        nameWithOwner: z.string(),
                                        visibility: GithubGQLRepositoryVisibilitySchema,
                                    }),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
                pullRequests: z.object({
                    nodes: z
                        .array(
                            z
                                .object({
                                    id: z.string(),
                                    number: z.number(),
                                    title: z.string(),
                                    state: GithubGQLPullRequestStateSchema,
                                    createdAt: z.string(),
                                    url: z.string(),
                                    author: z
                                        .union([
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                            z.object({
                                                login: z.string(),
                                            }),
                                        ])
                                        .nullable(),
                                    comments: z.object({
                                        totalCount: z.number(),
                                    }),
                                    repository: z.object({
                                        nameWithOwner: z.string(),
                                        visibility: GithubGQLRepositoryVisibilitySchema,
                                    }),
                                })
                                .nullable(),
                        )
                        .nullable(),
                }),
                contributionsCollection: z.object({
                    commitContributionsByRepository: z.array(
                        z.object({
                            repository: z.object({
                                id: z.string(),
                                visibility: GithubGQLRepositoryVisibilitySchema,
                            }),
                        }),
                    ),
                }),
            })
            .nullable(),
    });
}

export function GithubGQLGetUserRecentCommitsQuerySchema(): z.ZodType<GithubGQLGetUserRecentCommitsQuery> {
    return z.object({
        nodes: z.array(
            z
                .union([
                    z.object({
                        __typename: z.literal("AddedToMergeQueueEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AddedToProjectEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AddedToProjectV2Event"),
                    }),
                    z.object({
                        __typename: z.literal("AddedToStackEvent"),
                    }),
                    z.object({
                        __typename: z.literal("App"),
                    }),
                    z.object({
                        __typename: z.literal("AssignedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AutoMergeDisabledEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AutoMergeEnabledEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AutoRebaseEnabledEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AutoSquashEnabledEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AutomaticBaseChangeFailedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("AutomaticBaseChangeSucceededEvent"),
                    }),
                    z.object({
                        __typename: z.literal("BaseRefChangedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("BaseRefDeletedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("BaseRefForcePushedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Blob"),
                    }),
                    z.object({
                        __typename: z.literal("BlockedByAddedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("BlockedByRemovedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("BlockingAddedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("BlockingRemovedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Bot"),
                    }),
                    z.object({
                        __typename: z.literal("BranchProtectionRule"),
                    }),
                    z.object({
                        __typename: z.literal("BypassForcePushAllowance"),
                    }),
                    z.object({
                        __typename: z.literal("BypassPullRequestAllowance"),
                    }),
                    z.object({
                        __typename: z.literal("CWE"),
                    }),
                    z.object({
                        __typename: z.literal("CheckRun"),
                    }),
                    z.object({
                        __typename: z.literal("CheckSuite"),
                    }),
                    z.object({
                        __typename: z.literal("ClosedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("CodeOfConduct"),
                    }),
                    z.object({
                        __typename: z.literal("CommentDeletedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Commit"),
                    }),
                    z.object({
                        __typename: z.literal("CommitComment"),
                    }),
                    z.object({
                        __typename: z.literal("CommitCommentThread"),
                    }),
                    z.object({
                        __typename: z.literal("Comparison"),
                    }),
                    z.object({
                        __typename: z.literal("ConnectedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ConvertToDraftEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ConvertedFromDraftEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ConvertedNoteToIssueEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ConvertedToDiscussionEvent"),
                    }),
                    z.object({
                        __typename: z.literal("CrossReferencedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("DemilestonedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("DependencyGraphManifest"),
                    }),
                    z.object({
                        __typename: z.literal("DeployKey"),
                    }),
                    z.object({
                        __typename: z.literal("DeployedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Deployment"),
                    }),
                    z.object({
                        __typename: z.literal("DeploymentEnvironmentChangedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("DeploymentReview"),
                    }),
                    z.object({
                        __typename: z.literal("DeploymentStatus"),
                    }),
                    z.object({
                        __typename: z.literal("DisconnectedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Discussion"),
                    }),
                    z.object({
                        __typename: z.literal("DiscussionCategory"),
                    }),
                    z.object({
                        __typename: z.literal("DiscussionComment"),
                    }),
                    z.object({
                        __typename: z.literal("DiscussionPoll"),
                    }),
                    z.object({
                        __typename: z.literal("DiscussionPollOption"),
                    }),
                    z.object({
                        __typename: z.literal("DraftIssue"),
                    }),
                    z.object({
                        __typename: z.literal("Enterprise"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseAdministratorInvitation"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseIdentityProvider"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseMemberInvitation"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseRepositoryInfo"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseServerInstallation"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseServerUserAccount"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseServerUserAccountEmail"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseServerUserAccountsUpload"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseTeam"),
                    }),
                    z.object({
                        __typename: z.literal("EnterpriseUserAccount"),
                    }),
                    z.object({
                        __typename: z.literal("Environment"),
                    }),
                    z.object({
                        __typename: z.literal("ExternalIdentity"),
                    }),
                    z.object({
                        __typename: z.literal("Gist"),
                    }),
                    z.object({
                        __typename: z.literal("GistComment"),
                    }),
                    z.object({
                        __typename: z.literal("HeadRefDeletedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("HeadRefForcePushedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("HeadRefRestoredEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IpAllowListEntry"),
                    }),
                    z.object({
                        __typename: z.literal("Issue"),
                    }),
                    z.object({
                        __typename: z.literal("IssueComment"),
                    }),
                    z.object({
                        __typename: z.literal("IssueCommentPinnedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IssueCommentUnpinnedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldAddedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldChangedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldDate"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldDateValue"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldMultiSelect"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldMultiSelectValue"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldNumber"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldNumberValue"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldRemovedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldSingleSelect"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldSingleSelectOption"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldSingleSelectValue"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldText"),
                    }),
                    z.object({
                        __typename: z.literal("IssueFieldTextValue"),
                    }),
                    z.object({
                        __typename: z.literal("IssueType"),
                    }),
                    z.object({
                        __typename: z.literal("IssueTypeAddedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IssueTypeChangedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("IssueTypeRemovedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Label"),
                    }),
                    z.object({
                        __typename: z.literal("LabeledEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Language"),
                    }),
                    z.object({
                        __typename: z.literal("License"),
                    }),
                    z.object({
                        __typename: z.literal("LinkedBranch"),
                    }),
                    z.object({
                        __typename: z.literal("LockedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Mannequin"),
                    }),
                    z.object({
                        __typename: z.literal("MarkedAsDuplicateEvent"),
                    }),
                    z.object({
                        __typename: z.literal("MarketplaceCategory"),
                    }),
                    z.object({
                        __typename: z.literal("MarketplaceListing"),
                    }),
                    z.object({
                        __typename: z.literal("MemberFeatureRequestNotification"),
                    }),
                    z.object({
                        __typename: z.literal("MembersCanDeleteReposClearAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("MembersCanDeleteReposDisableAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("MembersCanDeleteReposEnableAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("MentionedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("MergeQueue"),
                    }),
                    z.object({
                        __typename: z.literal("MergeQueueEntry"),
                    }),
                    z.object({
                        __typename: z.literal("MergedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("MigrationSource"),
                    }),
                    z.object({
                        __typename: z.literal("Milestone"),
                    }),
                    z.object({
                        __typename: z.literal("MilestonedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("MovedColumnsInProjectEvent"),
                    }),
                    z.object({
                        __typename: z.literal("OIDCProvider"),
                    }),
                    z.object({
                        __typename: z.literal("OauthApplicationCreateAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgAddBillingManagerAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgAddMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgBlockUserAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgConfigDisableCollaboratorsOnlyAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgConfigEnableCollaboratorsOnlyAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgCreateAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgDisableOauthAppRestrictionsAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgDisableSamlAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgDisableTwoFactorRequirementAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgEnableOauthAppRestrictionsAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgEnableSamlAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgEnableTwoFactorRequirementAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgInviteMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgInviteToBusinessAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgOauthAppAccessApprovedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgOauthAppAccessBlockedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgOauthAppAccessDeniedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgOauthAppAccessRequestedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgOauthAppAccessUnblockedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgRemoveBillingManagerAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgRemoveMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgRemoveOutsideCollaboratorAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgRestoreMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgUnblockUserAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgUpdateDefaultRepositoryPermissionAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("OrgUpdateMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal(
                            "OrgUpdateMemberRepositoryCreationPermissionAuditEntry",
                        ),
                    }),
                    z.object({
                        __typename: z.literal(
                            "OrgUpdateMemberRepositoryInvitationPermissionAuditEntry",
                        ),
                    }),
                    z.object({
                        __typename: z.literal("Organization"),
                    }),
                    z.object({
                        __typename: z.literal("OrganizationIdentityProvider"),
                    }),
                    z.object({
                        __typename: z.literal("OrganizationInvitation"),
                    }),
                    z.object({
                        __typename: z.literal("OrganizationMigration"),
                    }),
                    z.object({
                        __typename: z.literal("Package"),
                    }),
                    z.object({
                        __typename: z.literal("PackageFile"),
                    }),
                    z.object({
                        __typename: z.literal("PackageTag"),
                    }),
                    z.object({
                        __typename: z.literal("PackageVersion"),
                    }),
                    z.object({
                        __typename: z.literal("ParentIssueAddedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ParentIssueRemovedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("PendingAssigneeSuggestion"),
                    }),
                    z.object({
                        __typename: z.literal("PendingCloseSuggestion"),
                    }),
                    z.object({
                        __typename: z.literal("PendingFieldSuggestion"),
                    }),
                    z.object({
                        __typename: z.literal("PendingLabelSuggestion"),
                    }),
                    z.object({
                        __typename: z.literal("PendingTypeSuggestion"),
                    }),
                    z.object({
                        __typename: z.literal("PinnedDiscussion"),
                    }),
                    z.object({
                        __typename: z.literal("PinnedEnvironment"),
                    }),
                    z.object({
                        __typename: z.literal("PinnedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("PinnedIssue"),
                    }),
                    z.object({
                        __typename: z.literal("PinnedIssueComment"),
                    }),
                    z.object({
                        __typename: z.literal("PrivateRepositoryForkingDisableAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("PrivateRepositoryForkingEnableAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("Project"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectCard"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectColumn"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2Field"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2Item"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2ItemFieldDateValue"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2ItemFieldIterationValue"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2ItemFieldMultiSelectValue"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2ItemFieldNumberValue"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2ItemFieldSingleSelectValue"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2ItemFieldTextValue"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2ItemStatusChangedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2IterationField"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2MultiSelectField"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2SingleSelectField"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2StatusUpdate"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2View"),
                    }),
                    z.object({
                        __typename: z.literal("ProjectV2Workflow"),
                    }),
                    z.object({
                        __typename: z.literal("PublicKey"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequest"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestCommit"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestCommitCommentThread"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestReview"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestReviewComment"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestReviewThread"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestStack"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestStackEntry"),
                    }),
                    z.object({
                        __typename: z.literal("PullRequestThread"),
                    }),
                    z.object({
                        __typename: z.literal("Push"),
                    }),
                    z.object({
                        __typename: z.literal("PushAllowance"),
                    }),
                    z.object({
                        __typename: z.literal("Query"),
                    }),
                    z.object({
                        __typename: z.literal("Reaction"),
                    }),
                    z.object({
                        __typename: z.literal("ReadyForReviewEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Ref"),
                    }),
                    z.object({
                        __typename: z.literal("ReferencedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Release"),
                    }),
                    z.object({
                        __typename: z.literal("ReleaseAsset"),
                    }),
                    z.object({
                        __typename: z.literal("RemovedFromMergeQueueEvent"),
                    }),
                    z.object({
                        __typename: z.literal("RemovedFromProjectEvent"),
                    }),
                    z.object({
                        __typename: z.literal("RemovedFromProjectV2Event"),
                    }),
                    z.object({
                        __typename: z.literal("RemovedFromStackEvent"),
                    }),
                    z.object({
                        __typename: z.literal("RenamedTitleEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ReopenedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("RepoAccessAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoAddMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoAddTopicAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoArchivedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoChangeMergeSettingAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigDisableAnonymousGitAccessAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigDisableCollaboratorsOnlyAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigDisableContributorsOnlyAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigDisableSockpuppetDisallowedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigEnableAnonymousGitAccessAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigEnableCollaboratorsOnlyAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigEnableContributorsOnlyAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigEnableSockpuppetDisallowedAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigLockAnonymousGitAccessAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoConfigUnlockAnonymousGitAccessAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoCreateAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoDestroyAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoRemoveMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepoRemoveTopicAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("Repository"),
                        nameWithOwner: z.string(),
                        visibility: GithubGQLRepositoryVisibilitySchema,
                        defaultBranchRef: z
                            .object({
                                target: z
                                    .union([
                                        z.object({
                                            __typename: z.literal("Blob"),
                                        }),
                                        z.object({
                                            __typename: z.literal("Commit"),
                                            history: z.object({
                                                nodes: z
                                                    .array(
                                                        z
                                                            .object({
                                                                oid: z.string(),
                                                                abbreviatedOid: z.string(),
                                                                messageHeadline: z.string(),
                                                                committedDate: z.string(),
                                                                committedViaWeb: z.boolean(),
                                                                url: z.string(),
                                                            })
                                                            .nullable(),
                                                    )
                                                    .nullable(),
                                            }),
                                        }),
                                        z.object({
                                            __typename: z.literal("Tag"),
                                        }),
                                        z.object({
                                            __typename: z.literal("Tree"),
                                        }),
                                    ])
                                    .nullable(),
                            })
                            .nullable(),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryCustomProperty"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryInvitation"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryMigration"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryRule"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryRuleset"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryRulesetBypassActor"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryTopic"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryVisibilityChangeDisableAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryVisibilityChangeEnableAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("RepositoryVulnerabilityAlert"),
                    }),
                    z.object({
                        __typename: z.literal("ReviewDismissalAllowance"),
                    }),
                    z.object({
                        __typename: z.literal("ReviewDismissedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ReviewRequest"),
                    }),
                    z.object({
                        __typename: z.literal("ReviewRequestRemovedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("ReviewRequestedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("SavedReply"),
                    }),
                    z.object({
                        __typename: z.literal("SecurityAdvisory"),
                    }),
                    z.object({
                        __typename: z.literal("SponsorsActivity"),
                    }),
                    z.object({
                        __typename: z.literal("SponsorsListing"),
                    }),
                    z.object({
                        __typename: z.literal("SponsorsListingFeaturedItem"),
                    }),
                    z.object({
                        __typename: z.literal("SponsorsTier"),
                    }),
                    z.object({
                        __typename: z.literal("Sponsorship"),
                    }),
                    z.object({
                        __typename: z.literal("SponsorshipNewsletter"),
                    }),
                    z.object({
                        __typename: z.literal("Status"),
                    }),
                    z.object({
                        __typename: z.literal("StatusCheckRollup"),
                    }),
                    z.object({
                        __typename: z.literal("StatusContext"),
                    }),
                    z.object({
                        __typename: z.literal("SubIssueAddedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("SubIssueRemovedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("SubscribedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Tag"),
                    }),
                    z.object({
                        __typename: z.literal("Team"),
                    }),
                    z.object({
                        __typename: z.literal("TeamAddMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("TeamAddRepositoryAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("TeamChangeParentTeamAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("TeamRemoveMemberAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("TeamRemoveRepositoryAuditEntry"),
                    }),
                    z.object({
                        __typename: z.literal("Topic"),
                    }),
                    z.object({
                        __typename: z.literal("TransferredEvent"),
                    }),
                    z.object({
                        __typename: z.literal("Tree"),
                    }),
                    z.object({
                        __typename: z.literal("UnassignedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("UnlabeledEvent"),
                    }),
                    z.object({
                        __typename: z.literal("UnlockedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("UnmarkedAsDuplicateEvent"),
                    }),
                    z.object({
                        __typename: z.literal("UnpinnedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("UnsubscribedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("User"),
                    }),
                    z.object({
                        __typename: z.literal("UserBlockedEvent"),
                    }),
                    z.object({
                        __typename: z.literal("UserContentEdit"),
                    }),
                    z.object({
                        __typename: z.literal("UserList"),
                    }),
                    z.object({
                        __typename: z.literal("UserNamespaceRepository"),
                    }),
                    z.object({
                        __typename: z.literal("UserStatus"),
                    }),
                    z.object({
                        __typename: z.literal("VerifiableDomain"),
                    }),
                    z.object({
                        __typename: z.literal("Workflow"),
                    }),
                    z.object({
                        __typename: z.literal("WorkflowRun"),
                    }),
                    z.object({
                        __typename: z.literal("WorkflowRunFile"),
                    }),
                ])
                .nullable(),
        ),
    });
}
