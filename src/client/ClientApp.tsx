import { useState } from "react";
import ClientSidebar from "./components/ClientSidebar";
import ClientMobileNav from "./components/ClientMobileNav";
import Discover from "./pages/Discover";
import Appointments from "./pages/Appointments";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";

type Page = "discover" | "appointments" | "favorites" | "profile";

export default function ClientApp() {
  const [page, setPage] = useState<Page>("discover");

  const renderPage = () => {
    switch (page) {
      case "discover":      return <Discover />;
      case "appointments":  return <Appointments />;
      case "favorites":     return <Favorites />;
      case "profile":       return <Profile />;
      default:              return <Discover />;
    }
  };

  const isDiscover = page === "discover";

  return (
    <div className="flex min-h-screen bg-white">
      {/* Fixed sidebar — desktop only */}
      <div className="hidden md:block">
        <ClientSidebar active={page} onNavigate={(p) => setPage(p as Page)} />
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
      <ClientMobileNav active={page} onNavigate={(p) => setPage(p as Page)} />
    </div>
  );
}
