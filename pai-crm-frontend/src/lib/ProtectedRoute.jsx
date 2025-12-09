import { useAuth } from "@/hooks/AuthProvider.jsx";
import { Loader2 } from "lucide-react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div className="flex items-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
        טוען...
      </div>
    );

  if (!user) return <Navigate to="/SignIn" replace />;

  return children;
}
