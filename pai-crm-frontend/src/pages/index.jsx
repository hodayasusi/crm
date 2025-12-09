// Pages.jsx
// קובץ זה מרכז את כל ה-Routes (עמודים) באפליקציה
// מגדיר אילו עמודים נגישים רק אחרי התחברות (ProtectedRoute)
// וגם עוטף כל עמוד ב-Layout כדי לשמור על תפריט/עיצוב אחיד

import Layout from "./Layout.jsx";

import SignIn from "./SignIn.jsx";
import Home from "./Home";
import GroupsAdmin from "./GroupsAdmin.jsx";
import NewCustomer from "./NewCustomer.jsx";
import NewAgent from "./NewAgent.jsx";
import CardInventory from "./CardInventory.jsx";
import CommissionReport from "./CommissionReport.jsx";
import SystemSettings from "./SystemSettings.jsx";
import AdvancedReports from "./AdvancedReports.jsx";
import Search from "./search.jsx";
import PermissionsAdmin from "./PermissionsAdmin.jsx";
import ProtectedRoute from "@/lib/ProtectedRoute.jsx"; // קומפוננטה שמונעת גישה לעמודים ללא התחברות
import EntityPage from "./EntityPage.jsx";

import { Route, Routes, useLocation } from "react-router-dom";

// מיפוי בין שם עמוד לרכיב שלו
// משמש בעיקר כדי לדעת מהו ה-currentPageName (לצורך Layout)
const PAGES = {
  SignIn: SignIn,
  Home: Home,
  GroupsAdmin: GroupsAdmin,
  NewCustomer: NewCustomer,
  NewAgent: NewAgent,
  CardInventory: CardInventory,
  CommissionReport: CommissionReport,
  SystemSettings: SystemSettings,
  AdvancedReports: AdvancedReports,
  search: Search,
  PermissionsAdmin: PermissionsAdmin,
};

// --- פונקציה פנימית: זיהוי העמוד הנוכחי מתוך ה-URL ---
function _getCurrentPage(url) {
  if (url.endsWith("/")) {
    url = url.slice(0, -1); // מסיר "/" בסוף אם יש
  }
  let urlLastPart = url.split("/").pop(); // לוקח את החלק האחרון מה-URL
  if (urlLastPart.includes("?")) {
    urlLastPart = urlLastPart.split("?")[0]; // מסיר query string אם קיים
  }

  // מחפש אם החלק האחרון מתאים לאחד מהעמודים שהוגדרו ב-PAGES
  const pageName = Object.keys(PAGES).find(
    (page) => page.toLowerCase() === urlLastPart.toLowerCase()
  );

  // אם לא נמצא – ברירת מחדל: העמוד הראשון ברשימה (במקרה הזה SignIn)
  return pageName || Object.keys(PAGES)[0];
}

// --- קומפוננטה פנימית: אחראית על הצגת תוכן העמודים בתוך Layout ---
function PagesContent() {
  const location = useLocation();
  const currentPage = _getCurrentPage(location.pathname); // זיהוי העמוד הנוכחי

  return (
    <Layout currentPageName={currentPage}>
      <Routes>
        {/* עמודים פתוחים (לא דורשים התחברות) */}
        <Route path="/" element={<SignIn />} />
        <Route path="/SignIn" element={<SignIn />} />

        {/* עמודים מוגנים (דורשים התחברות) */}
        <Route
          path="/Home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* דוגמה לנתיב דינמי: entity/{type}/{id} */}
        <Route
          path="/entity/:type/:id"
          element={
            <ProtectedRoute>
              <EntityPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/GroupsAdmin"
          element={
            <ProtectedRoute>
              <GroupsAdmin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/NewCustomer"
          element={
            <ProtectedRoute>
              <NewCustomer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/NewAgent"
          element={
            <ProtectedRoute>
              <NewAgent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/CardInventory"
          element={
            <ProtectedRoute>
              <CardInventory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/CommissionReport"
          element={
            <ProtectedRoute>
              <CommissionReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/SystemSettings"
          element={
            <ProtectedRoute>
              <SystemSettings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/AdvancedReports"
          element={
            <ProtectedRoute>
              <AdvancedReports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <Search />
            </ProtectedRoute>
          }
        />

        <Route
          path="/PermissionsAdmin"
          element={
            <ProtectedRoute>
              <PermissionsAdmin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Layout>
  );
}

// הקומפוננטה הראשית שמייצאת את ה-PagesContent
// היא מחזירה רק את PagesContent כי BrowserRouter מוגדר כבר ב-root (main.jsx)
export default function Pages() {
  return <PagesContent />;
}
