// AuthProvider.jsx
// קומפוננטה שמנהלת את ההקשר (context) של אימות המשתמש בכל האפליקציה
// כאן מרוכזים הפונקציות והסטייט שקשורים להתחברות/התנתקות/בדיקת סטטוס המשתמש
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CodeTablesService from "@/services/codeTables/CodeTablesService";

// יצירת context גלובלי שיאפשר גישה לסטייט של המשתמש מכל מקום באפליקציה
const AuthContext = createContext();

export function AuthProvider({ children }) {
  // user יכול להיות:
  // undefined = עדיין טוען (loading)
  // null = אין משתמש מחובר
  // object = משתמש מחובר עם נתונים מהשרת
  const [user, setUser] = useState(undefined);
  const [counters, setCounters] = useState({
    entities: 0,
    customers: 0,
    agents: 0,
    users: 0,
  });
  const navigate = useNavigate();

  // --- פונקציה: בדיקת סטטוס המשתמש ---
  // שולחת בקשה לשרת כדי לקבל את פרטי המשתמש הנוכחי (ע"י cookie מאובטח)
  const fetchUser = async () => {
    try {
      const res = await fetch("http://localhost:1337/api/users/me", {
        method: "GET",
        credentials: "include", // שולח cookie לשרת
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error("Not authenticated");

      const data = await res.json();
      setUser(data); // שומר את פרטי המשתמש ב-state
      const cache = await CodeTablesService.initializeCache();
      // initializeCache may return null on network failure — keep existing counters in that case
      if (cache && typeof cache === "object" && ("entities" in cache || "customers" in cache)) {
        setCounters(cache);
      } else {
        console.warn("Cache not available, leaving counters unchanged.");
      }
      //console.log("User fetched:", data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      setUser(null); // במידה ואין התחברות, מציינים שאין משתמש מחובר
    }
  };

  // --- useEffect: טעינה ראשונית ---
  // בעת טעינת האפליקציה בודקים אם המשתמש כבר מחובר (ע"י קריאה ל-fetchUser)
  useEffect(() => {
    fetchUser();
  }, []);

  // --- פונקציה: login ---
  // נקראת אחרי שהמשתמש התחבר בשרת (ה-cookie הוגדר בצד השרת)
  // מבצעת fetchUser כדי לעדכן את הסטטוס של המשתמש בצד הלקוח
  const login = async () => {
    await fetchUser();
  };

  // --- פונקציה: logout ---
  // שולחת בקשה לשרת להתנתקות (מחיקת cookie)
  // ואז מנקה את המשתמש ומפנה לעמוד SignIn
  const logout = async () => {
    try {
      await fetch("http://localhost:1337/api/logout", {
        method: "POST",
        credentials: "include", // כדי למחוק את ה-cookie
      });
      setUser(null);
      navigate("/SignIn"); // הפניה לעמוד התחברות
    } catch (error) {
      console.error("Logout failed:", error);
      // אפשר להוסיף הודעת שגיאה ידידותית למשתמש
    }
  };

  // בעתיד אפשר להרחיב כאן עם פונקציות נוספות: register, changePassword, וכו'

  return (
    // value = הערכים והפונקציות שיהיו זמינים לכל קומפוננטה שמשתמשת ב-useAuth
    <AuthContext.Provider
      value={{
        user,
        loading: user === undefined,
        login,
        logout,
        counters,
        setCounters,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// hook מותאם אישית לשימוש ב-context של Auth
// במקום לייבא גם useContext וגם את AuthContext בכל פעם
export const useAuth = () => useContext(AuthContext);
