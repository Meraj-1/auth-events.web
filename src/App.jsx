import { useState, useCallback, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

// Pages
import Home from "./pages/Home";
import Installation from "./pages/Installation";
import Authentication from "./pages/Authentication";
import UseCases from "./pages/UseCases";
import APIReference from "./pages/ApiReference";
import FAQ from "./pages/Faq";
import GettingStarted from "./pages/GettingStarted";
import NotificationBar from "./components/NotificationBar";

/* ---------------------------------- */
/* Central Route Configuration        */
/* ---------------------------------- */
const ROUTES = [
  { path: "/", label: "Home", component: Home },
  { path: "/getting-started", label: "Getting Started", component: GettingStarted },
  { path: "/installation", label: "Installation", component: Installation },
  { path: "/authentication", label: "Authentication", component: Authentication },
  { path: "/usecases", label: "Use Cases", component: UseCases },
  { path: "/api", label: "API Reference", component: APIReference },
  { path: "/faq", label: "FAQ", component: FAQ },
];

export default function App() {
  const [currentSection, setCurrentSection] = useState("/");
  const [rightPanelOpen, setRightPanelOpen] = useState(false);

  /* Resolve current page component */
  const CurrentPage = useMemo(() => {
    const activeRoute = ROUTES.find(route => route.path === currentSection);
    return activeRoute ? activeRoute.component : Home;
  }, [currentSection]);

  /* Scroll to top helper */
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NotificationBar/>
      {/* Header */}
      <Header />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="fixed left-0 w-64 h-full z-20 bg-white shadow-md">
          <Sidebar
            routes={ROUTES}
            currentSection={currentSection}
            onSelect={(path) => {
              setCurrentSection(path);
              setRightPanelOpen(true); // Open right panel on section select
            }}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 relative">
          <div className="min-h-screen p-8 md:p-12 lg:p-16">
            <CurrentPage />
          </div>

          {/* Scroll To Top Button */}
          <ScrollToTopButton onClick={scrollToTop} />
        </main>

        {/* Right Slide Panel */}
        <aside
          className={`fixed top-0 right-0 h-full w-96 bg-white shadow-lg z-30 transform transition-transform duration-300
                      ${rightPanelOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Section Info</h2>
            <p>
              Detailed info about <span className="font-semibold">{currentSection}</span> will appear here.
            </p>
            <button
              onClick={() => setRightPanelOpen(false)}
              className="mt-4 bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md text-sm"
            >
              Close
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------------------------------- */
/* UI Helpers                         */
/* ---------------------------------- */
function ScrollToTopButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Scroll to top"
      className="fixed bottom-8 right-8 z-40 bg-blue-600 text-white p-4 rounded-full shadow-lg
                 hover:bg-blue-700 hover:scale-110 transition-all duration-300"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        />
      </svg>
    </button>
  );
}
