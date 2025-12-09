import React from "react";
import { useAuth } from "@/hooks/AuthProvider.jsx";
import { Button } from "@/components/ui/button";
import { LogOut, ChevronLeft, User, Menu, X } from 'lucide-react';

export default function LogoutButton() {
  const { logout, loading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
      // אפשר להציג הודעת שגיאה אם תרצי
    }
  };

  return (
    <LogOut onClick={handleLogout} disabled={loading}>
      יציאה
    </LogOut>
  );
}
