import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import WorkspaceContent from "@/components/workspace/WorkspaceContent";
import EntitiesService from "@/services/entities/EntitiesService";
import { Loader2, AlertCircle } from "lucide-react";
import PlaceholderPage from "@/components/common/PlaceholderPage";
import { TABS_CONFIG } from "@/lib/config";

export default function EntityPage() {
  const navigate = useNavigate();
  const [entity, setEntity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("details");
  const { id, type } = useParams();
  useEffect(() => {
    const fetchEntity = async () => {
      setLoading(true);

      try {
        const { success, result } = await EntitiesService.get(id); // ✔️ שולחת מחרוזת
        if (success) {
          setEntity(result);
        } else {
          setError("הישות המבוקשת לא נמצאה.");
        }
      } catch (err) {
        setError("אירעה שגיאה בטעינת נתוני הישות.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEntity();
  }, [id, type]);

  useEffect(() => {
    if (!entity) {
      document.title = "מערכת ניהול PAI";
      return;
    }

    const isAgent = type === "agent";
    const entityTypeTitle = isAgent ? "משווק" : "לקוח";
    const idValue = entity.id_entity;
    const entityName = entity.display_name;
    const tabsForEntityType = TABS_CONFIG[type] || [];
    const currentTab = tabsForEntityType.find((t) => t.id === activeTab);
    const tabTitle = currentTab?.title || "";
    const pageTitlePrefix =
      activeTab !== "details" && tabTitle ? `${tabTitle} - ` : "";

    const fullTitle = `${pageTitlePrefix}${entityTypeTitle}: ${entityName} [${idValue}] - PAI`;

    // אם השם קצר, מציבים את הכותרת רגיל
    if (fullTitle.length <= 50) {
      document.title = fullTitle;
      return () => {
        document.title = "מערכת ניהול PAI";
      };
    }

    // אם השם ארוך, עושים גלילה
    let scrollIndex = 0;
    const scrollSpeed = 300; // עדכון כל 300ms
    const maxLength = 30; // כמה תווים להראות בו זמנית
    const scrollInterval = setInterval(() => {
      const displayTitle =
        fullTitle.slice(scrollIndex, scrollIndex + maxLength) +
        (scrollIndex + maxLength < fullTitle.length ? "…" : "");
      document.title = displayTitle;
      scrollIndex++;
      if (scrollIndex > fullTitle.length) scrollIndex = 0;
    }, scrollSpeed);

    // ניקוי כאשר הקומפוננט או התלות משתנים
    return () => {
      clearInterval(scrollInterval);
      document.title = "מערכת ניהול PAI";
    };
  }, [entity, type, activeTab]);

  const handleEntityUpdate = (updatedEntity) => {
    setEntity(updatedEntity);
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full w-full bg-gray-50">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full w-full bg-gray-50">
          <PlaceholderPage icon={AlertCircle} title="שגיאה" message={error} />
        </div>
      </Layout>
    );
  }

  return (
    <Layout entityType={type} activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="flex-1 p-6">
        <WorkspaceContent
          selectedEntity={entity}
          searchType={type}
          activeTab={activeTab}
          onEntityUpdate={handleEntityUpdate}
          onBack={() => navigate("/search")}
        />
      </div>
    </Layout>
  );
}
