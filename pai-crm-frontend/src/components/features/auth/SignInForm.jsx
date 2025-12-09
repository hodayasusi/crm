// SignInForm.jsx
// טופס התחברות: קולט שם משתמש + סיסמה, שולח לשרת, מטפל בשגיאות

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/AuthProvider.jsx";
import ErrorMessage from "@/components/ui/ErrorMessage";
import "@/styles/SignInStyles.css";
import CodeTablesService from "@/services/codeTables/CodeTablesService";
export default function SignInForm() {
  // סטייטים לניהול שדות, טעינה, שגיאות וזכור אותי
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  const navigate = useNavigate();
  const { login, loading: authLoading, user, setCounters } = useAuth();
  // אם המשתמש כבר מחובר – מעבירים אותו למסך הראשי (search)
  useEffect(() => {
    if (!authLoading && user) {
      navigate(createPageUrl("search"));
    }
  }, [user, authLoading, navigate]);

  // טיפול בהתחברות
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("יש למלא שם משתמש וסיסמה");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:1337/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // שומר cookie מהשרת
        body: JSON.stringify({
          login_user_name: username,
          login_password: password,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error?.message);
      console.log("Login successful:", data);
      const cache = await CodeTablesService.initializeCache();
      await setCounters(cache);
      await login(); // עדכון סטטוס המשתמש ב-AuthProvider
    } catch (err) {
      console.error(err);
      setError(
        err.name === "TypeError"
          ?err.message
          : "לא ניתן להתחבר לשרת. ודא שהשרת פועל."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      {/* שדה שם משתמש */}
      <Input
        type="text"
        placeholder="שם משתמש"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        disabled={loading}
        className="h-14 text-center pai-input font-medium"
      />

      {/* שדה סיסמה */}
      <Input
        type="password"
        placeholder="סיסמה"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={loading}
        className="h-14 text-center pai-input font-medium"
      />

      {/* זכור אותי */}
      <div className="flex items-center justify-center">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="mr-2"
        />
        <label>זכור אותי</label>
      </div>

      {/* הודעת שגיאה */}
      <ErrorMessage error={error} />

      {/* כפתור התחברות */}
      <Button
        type="submit"
        className="w-full h-14 text-lg pai-login-button font-bold"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="ml-2 h-5 w-5 animate-spin" />
            מתחבר...
          </>
        ) : (
          "כניסה"
        )}
      </Button>
    </form>
  );
}
