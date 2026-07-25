import { useState } from "react";
import ClientSidebar from "./components/ClientSidebar";
import ClientMobileNav from "./components/ClientMobileNav";
import Discover from "./pages/Discover";
import Appointments from "./pages/Appointments";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import AuthPage from "./pages/Auth";

type Page = "discover" | "appointments" | "favorites" | "messages" | "profile" | "auth";

export default function ClientApp() {
  const [page, setPage] = useState<Page>("discover");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [intendedPage, setIntendedPage] = useState<Page | null>(null);

  const handleNavigate = (newPage: string) => {
    const p = newPage as Page;
    if (!isAuthenticated && p !== "discover" && p !== "auth") {
      setIntendedPage(p);
      setPage("auth");
    } else {
      setPage(p);
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setPage(intendedPage || "discover");
    setIntendedPage(null);
  };

  if (page === "auth") {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  const renderPage = () => {
    switch (page) {
      case "discover":      return <Discover onRequireAuth={() => handleNavigate("auth")} isAuthenticated={isAuthenticated} />;
      case "appointments":  return <Appointments />;
      case "favorites":     return <Favorites />;
      case "profile":       return <Profile onLogout={() => { setIsAuthenticated(false); setPage("discover"); }} />;
      default:              return <Discover onRequireAuth={() => handleNavigate("auth")} isAuthenticated={isAuthenticated} />;
    }
  };

  const isDiscover = page === "discover";

  return (
    <div className="flex min-h-screen bg-white">
      {/* Fixed sidebar — desktop only */}
      <div className="hidden md:block">
        <ClientSidebar 
          active={page} 
          onNavigate={handleNavigate} 
          isAuthenticated={isAuthenticated} 
        />
      </div>

      {/* Main content area */}
      <main
        className={`flex-1 md:ml-[220px] ${
          isDiscover ? "" : "overflow-y-auto"
        }`}
      >
        {renderPage()}
      </main>

      {/* Mobile bottom nav */}
      <ClientMobileNav 
        active={page} 
        onNavigate={handleNavigate} 
      />
    </div>
  );
}
