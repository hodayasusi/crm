// קובץ הכניסה הראשי של האפליקציה
// כאן נטענת האפליקציה כולה לתוך ה-HTML ומוגדרים כל ה-Providers הגלובליים

import React from "react";
import ReactDOM from "react-dom/client";
import App from "@/App.jsx"; // הקומפוננטה הראשית של האפליקציה
import "@/index.css"; // קובץ ה-CSS הראשי (Tailwind או עיצוב מותאם אישית)
import { AuthProvider } from "@/hooks/AuthProvider.jsx"; // Provider לניהול אימות משתמשים (Login/Logout/Session)
import { BrowserRouter } from "react-router-dom"; // Router לניהול ניווט בין עמודים

// מציאת האלמנט עם id="root" ב-HTML והרצת האפליקציה בתוכו
ReactDOM.createRoot(document.getElementById("root")).render(
  // BrowserRouter מאפשר שימוש בנתיבים (Routes) בתוך האפליקציה
  <BrowserRouter>
    {/* AuthProvider מספק הקשר (context) גלובלי למידע על המשתמש המחובר */}
    <AuthProvider>
      {/* App הוא ה-root component שמרכז את כל המערכת */}
      <App />
    </AuthProvider>
  </BrowserRouter>
);
