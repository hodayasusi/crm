import React, { useState, useEffect } from "react";
import {
  Users,
  Building,
  CreditCard,
  Banknote,
  UserPlus,
  Package,
  FileText,
  Key,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import StatsCard from "./StatsCard";
import QuickAccessCard from "./QuickAccessCard";
import { Badge } from "@/components/ui/badge";
import { createPageUrl } from "@/lib/utils";
import { customers, agents, bcards } from "@/lib/mockData";
import { useAuth } from "@/hooks/AuthProvider.jsx"; // ייבוא ה-hook

export default function QuickAccess({ navigate }) {
  const [user] = useState(() => {
    const storedUser = localStorage.getItem("demo_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const { counters } = useAuth(); // כאן נקבל את counters מה־AuthProvider

  const [stats, setStats] = useState({
    activeCustomers: 0,
    activeAgents: 0,
    activeCards: 0,
    monthlyCommissions: 0,
  });

  const [loadingStats, setLoadingStats] = useState(true);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      // כאן אנחנו משתמשים ב-counters במקום ב-mockData
      const activeCustomers = counters.customers || 0;
      const activeAgents = counters.agents || 0;
      const activeCards = 0; // אם אין מספר כרטיסים ב-counters, אפשר להשאיר 0
      const monthlyCommissions = 0; // או לחשב ממקורות אחרים

      // הפעילויות האחרונות ניתן להשאיר כפי שהן, או לעדכן לפי נתונים אמיתיים
      const activity = [];

      setStats({
        activeCustomers,
        activeAgents,
        activeCards,
        monthlyCommissions,
      });

      setRecentActivity(activity);
      setLoadingStats(false);
    }, 800);
  }, [counters]); // הרצה מחדש כש-counters משתנה
  const handleNewCustomer = () => navigate(createPageUrl("NewCustomer"));
  const handleNewAgent = () => navigate(createPageUrl("NewAgent"));
  const handleCardInventory = () => navigate(createPageUrl("CardInventory"));
  const handleCommissionReport = () =>
    navigate(createPageUrl("CommissionReport"));
  const handleReports = () => navigate(createPageUrl("AdvancedReports"));
  const handlePermissions = () => navigate(createPageUrl("PermissionsAdmin"));
  const handleSystemSettings = () => {
    if (user?.role !== "Admin") {
      alert("גישה מוגבלת - נדרשות הרשאות מנהל מערכת");
      return;
    }
    navigate(createPageUrl("SystemSettings"));
  };

  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <BarChart3 className="w-7 h-7 text-indigo-600" />
          סטטיסטיקות מערכת
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="לקוחות פעילים"
            value={stats.activeCustomers.toLocaleString()}
            icon={Users}
            color="bg-gradient-to-br from-blue-500 to-blue-600"
            // trend={`+${Math.round(
            //   (stats.activeCustomers / customers.length) * 100
            // )}% מהכלל`}
            loading={loadingStats}
          />
          <StatsCard
            title="משווקים פעילים"
            value={stats.activeAgents.toLocaleString()}
            icon={Building}
            color="bg-gradient-to-br from-purple-500 to-purple-600"
            // trend={`${Math.round(
            //   (stats.activeAgents / agents.length) * 100
            // )}% מהכלל`}
            loading={loadingStats}
          />
          <StatsCard
            title="כרטיסים פעילים"
            value={stats.activeCards.toLocaleString()}
            icon={CreditCard}
            color="bg-gradient-to-br from-green-500 to-green-600"
            // trend={`${Math.round(
            //   (stats.activeCards / bcards.length) * 100
            // )}% מהכלל`}
            loading={loadingStats}
          />
          <StatsCard
            title="עמלות החודש"
            value={`₪${stats.monthlyCommissions.toLocaleString()}`}
            icon={Banknote}
            color="bg-gradient-to-br from-orange-500 to-red-500"
            // trend={`ממוצע ₪${Math.round(
            //   stats.monthlyCommissions / (stats.activeAgents || 1)
            // )}`}
            loading={loadingStats}
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <ArrowRight className="w-7 h-7 text-indigo-600" />
          פעולות מהירות
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <QuickAccessCard
            icon={UserPlus}
            title="יצירת לקוח חדש"
            description="הוסף לקוח חדש למערכת עם פרטים מלאים והקצאת משווק"
            color="border-blue-500"
            onClick={handleNewCustomer}
          />
          <QuickAccessCard
            icon={Building}
            title="יצירת משווק חדש"
            description="רישום משווק חדש והגדרת הרשאות, אזורי פעילות ותכניות עמלות"
            color="border-purple-500"
            onClick={handleNewAgent}
          />
          <QuickAccessCard
            icon={Package}
            title="מלאי כרטיסים"
            description="צפייה במלאי כרטיסים זמינים, התפלגות לפי סוגים ודוח תחזוקה"
            color="border-green-500"
            onClick={handleCardInventory}
          />
          <QuickAccessCard
            icon={Banknote}
            title="דוח עמלות ודמי שימוש"
            description="סיכום עמלות חודשי, דמי שימוש ונתונים פיננסיים מפורטים"
            color="border-orange-500"
            onClick={handleCommissionReport}
          />
          <QuickAccessCard
            icon={FileText}
            title="דוחות מתקדמים"
            description="דוחות פעילות, ניתוחים סטטיסטיים ומחוונים עסקיים"
            color="border-indigo-500"
            onClick={handleReports}
          />
          <QuickAccessCard
            icon={Key}
            title="ניהול הרשאות"
            description="הגדרת גישה לפעולות במערכת לפי תפקידים שונים"
            color="border-cyan-500"
            badge="חדש"
            onClick={handlePermissions}
          />
        </div>
      </section>

      <section className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-3">
          <ArrowRight className="w-6 h-6 text-indigo-600" />
          פעילות אחרונה
        </h3>
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Badge className={activity.color}>{activity.action}</Badge>
                <span className="text-gray-700">{activity.details}</span>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
