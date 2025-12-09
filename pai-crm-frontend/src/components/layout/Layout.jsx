import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { Button } from "@/components/ui/button";
import { LogOut, ChevronLeft, User, Menu, X } from "lucide-react";
import { TABS_CONFIG } from "@/lib/config";
import { useAuth } from "@/hooks/AuthProvider.jsx";
import { createPageUrl } from "@/lib/utils";
import LogoutButton from "@/components/features/auth/LogoutButton";
// --- Logo Component ---
const Logo = () => (
  <div className="flex items-center justify-center h-24 p-4 border-b border-[var(--pai-border-subtle)]">
    <div className="text-center">
      <img
        src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/30bb95f91_pailogo.png"
        alt="PAI Logo"
        className="h-10 w-auto filter brightness-0 invert mx-auto"
      />
      <p className="text-xs text-[var(--pai-text-secondary)] mt-2 tracking-widest font-light">
        פורטל ניהול
      </p>
    </div>
  </div>
);

// --- Sidebar Navigation Item ---
const NavItem = ({ icon: Icon, text, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`nav-item group w-full flex items-center justify-between px-4 py-3 rounded-lg text-[var(--pai-text-primary)] transition-all duration-300 ease-in-out text-right ${
      isActive ? "nav-item-active" : "hover:bg-[var(--pai-bg-secondary)]"
    }`}
  >
    <div className="flex items-center gap-4">
      <Icon
        className={`w-5 h-5 transition-colors duration-300 ${
          isActive
            ? "text-[var(--pai-accent-primary)]"
            : "text-[var(--pai-text-secondary)] group-hover:text-[var(--pai-text-primary)]"
        }`}
      />
      <span className="font-semibold">{text}</span>
    </div>
    <ChevronLeft className="w-4 h-4 text-[var(--pai-text-secondary)] transition-transform duration-300 group-hover:translate-x-[-4px]" />
  </button>
);

// --- User Profile Section ---
const UserProfile = ({ user }) => {
  const { logout } = useAuth();
  return (
    <div className="p-3 mt-auto border-t border-[var(--pai-border-subtle)]">
      <div className="flex items-center gap-3 p-2 rounded-lg transition-colors duration-300 hover:bg-[var(--pai-bg-secondary)]">
        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--pai-bg-secondary)]">
          <User className="w-5 h-5 text-[var(--pai-accent-secondary)]" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-white text-sm truncate">
            {user.full_name || user.fullname || "User"}
          </p>
          <p className="text-xs text-[var(--pai-text-secondary)] capitalize">
            {user.role || "שירות לקוחות"}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={logout}
          className="text-[var(--pai-text-secondary)] hover:text-white hover:bg-[var(--pai-accent-primary)] rounded-full"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

// --- Main Layout Component ---
export default function Layout({
  children,
  entityType,
  activeTab,
  onTabChange,
}) {
  const { loading, user } = useAuth();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = entityType ? TABS_CONFIG[entityType] || [] : [];

  useEffect(() => {
    if (!loading && !user && location.pathname !== "/SignIn") {
      navigate("/SignIn");
    }
  }, [user, loading, location.pathname, navigate]);

  const handleNavItemClick = (tabId) => {
    if (onTabChange) onTabChange(tabId);
    setIsMobileSidebarOpen(false);
  };

  if (loading)
    return <div className="h-screen w-screen bg-[var(--pai-bg-main)]" />;

  if (location.pathname === "/SignIn" || !user) {
    return <ErrorBoundary>{children}</ErrorBoundary>;
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <Logo />
      <nav className="flex-1 p-3 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            text={item.title}
            onClick={() => handleNavItemClick(item.id)}
            isActive={item.id === activeTab}
          />
        ))}
      </nav>
      <UserProfile user={user} />
    </div>
  );

  return (
    <ErrorBoundary>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;700;800&family=Inter:wght@400;500;600;700&display=swap');
        :root {
          --pai-bg-primary: #111827;
          --pai-bg-secondary: #1F2937;
          --pai-bg-main: #F9FAFB;
          --pai-accent-primary: #F26A1B;
          --pai-accent-secondary: #F8A521;
          --pai-text-primary: #F3F4F6;
          --pai-text-secondary: #9CA3AF;
          --pai-border-subtle: rgba(255, 255, 255, 0.07);
          --pai-border-main: #E5E7EB;
        }

        * { font-family: 'Heebo', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; }

        .pai-sidebar { background: var(--pai-bg-primary); }
        .nav-item-active { background-color: var(--pai-bg-secondary); }
        .nav-item-active::before { content: ''; position: absolute; right: 0; top: 20%; bottom: 20%; width: 3px; background: var(--pai-accent-primary); border-radius: 3px; }

        .mobile-overlay { background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); }
        .mobile-sidebar.open { transform: translateX(0); }
        .mobile-sidebar { transform: translateX(100%); }
      `}</style>

      <div dir="rtl" className="flex h-screen bg-[var(--pai-bg-main)]">
        {/* Mobile Overlay */}
        {isMobileSidebarOpen && entityType && (
          <div
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 z-40 mobile-overlay md:hidden"
          />
        )}

        {/* Sidebar (Desktop & Mobile) */}
        {entityType && (
          <>
            {/* Desktop Sidebar */}
            <aside className="pai-sidebar w-64 text-white flex-col shadow-2xl hidden md:flex">
              {sidebarContent}
            </aside>
            {/* Mobile Sidebar */}
            <aside
              className={`mobile-sidebar fixed top-0 right-0 h-full w-72 pai-sidebar text-white flex flex-col shadow-2xl z-50 transition-transform duration-300 ease-in-out md:hidden ${
                isMobileSidebarOpen ? "open" : ""
              }`}
            >
              {sidebarContent}
            </aside>
          </>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          <header className="flex items-center justify-between bg-white shadow-sm p-4 sticky top-0 z-30 border-b border-[var(--pai-border-main)] h-16">
            {entityType ? (
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-gray-600"
                onClick={() => setIsMobileSidebarOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/30bb95f91_pailogo.png"
                  alt="PAI Logo"
                  className="h-8 w-auto"
                />
              </div>
            )}
            <h2 className="font-bold text-lg text-gray-800 md:hidden">
              {TABS_CONFIG[entityType]?.find((t) => t.id === activeTab)
                ?.title || ""}
            </h2>
            <div className="flex items-center gap-4">
              {!entityType && (
                <div className="text-right hidden md:block">
                  <LogoutButton className="w-6 h-6 text-gray-500" />
                  <p className="font-semibold text-gray-800">
                    {user.full_name || user.fullname}
                  </p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
              )}
              <div className="md:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate(createPageUrl("search"))}
                >
                  <X className="w-6 h-6 text-gray-500" />
                </Button>
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </ErrorBoundary>
  );
}
