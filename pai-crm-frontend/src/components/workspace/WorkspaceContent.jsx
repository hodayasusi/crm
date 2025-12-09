// WorkspaceContent.jsx
import React from "react";
import WorkspaceView from "./WorkspaceView";
import CommunicationsView from "@/components/workspace/entities/communications/CommunicationsView";
import BCardsView from "@/components/workspace/entities/bcards/BCardsView";
import WalletsView from "@/components/workspace/entities/wallets/WalletsView";
import CreditCardsView from "@/components/workspace/entities/creditCards/CreditCardsView";
import BankAccountsView from "@/components/workspace/entities/bankAccounts/BankAccountsView";
import GroupsView from "@/components/workspace/entities/groups/GroupsView";
import DocumentsView from "@/components/workspace/entities/documents/DocumentsView";
import CallLogsView from "@/components/workspace/entities/callLogs/CallLogsView";
import SystemUsersView from "@/components/workspace/entities/systemUsers/SystemUsersView";
import StakeholdersView from "@/components/workspace/entities/stakeholders/StakeholdersView";
import PricingPlansView from "@/components/workspace/entities/pricingPlans/PricingPlansView";
import PreferencesView from "@/components/workspace/entities/preferences/PreferencesView";
import PlaceholderPage from "@/components/common/PlaceholderPage";
import { AlertCircle } from "lucide-react";
import { TABS_CONFIG } from "@/lib/config";

export default function WorkspaceContent({
  selectedEntity,
  searchType,
  activeTab,
  onEntityUpdate,
  onBack,
}) {
  const currentTab = TABS_CONFIG[searchType]?.find((t) => t.id === activeTab);

  switch (activeTab) {
    case "details":
      return (
        <WorkspaceView
          entity={selectedEntity}
          entityType={searchType}
          onBack={onBack}
          key={selectedEntity.id}
          onEntityUpdate={onEntityUpdate}
        />
      );
    case "communications":
      return <CommunicationsView entity={selectedEntity} entityType={searchType} />;
    case "bcards":
      return <BCardsView entity={selectedEntity} entityType={searchType} />;
    case "wallets":
      return <WalletsView entity={selectedEntity} entityType={searchType} />;
    case "credit-cards":
      return <CreditCardsView entity={selectedEntity} entityType={searchType} />;
    case "bank-accounts":
      return <BankAccountsView entity={selectedEntity} entityType={searchType} />;
    case "groups":
      return <GroupsView entity={selectedEntity} entityType={searchType} />;
    case "documents":
      return <DocumentsView entity={selectedEntity} entityType={searchType} />;
    case "calls":
      return <CallLogsView entity={selectedEntity} entityType={searchType} />;
    case "users":
      return <SystemUsersView entity={selectedEntity} entityType={searchType} />;
    case "stakeholders":
      return <StakeholdersView entity={selectedEntity} entityType={searchType} />;
    case "pricing":
      return <PricingPlansView entity={selectedEntity} entityType={searchType} />;
    case "preferences":
      return <PreferencesView entity={selectedEntity} entityType={searchType} />;
    default:
      return (
        <PlaceholderPage
          icon={currentTab?.icon || AlertCircle}
          title={`${currentTab?.title || "דף"} בבנייה`}
          message="התכונה שביקשת נמצאת בפיתוח ותהיה זמינה בקרוב."
        />
      );
  }
}
