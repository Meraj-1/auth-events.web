import { useState, useCallback, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NotificationBar from "./components/NotificationBar";

// Pages
import Home from "./pages/Home";
import Installation from "./pages/Installation";
import Authentication from "./pages/Authentication";
import UseCases from "./pages/UseCases";
import APIReference from "./pages/ApiReference";
import FAQ from "./pages/Faq";
import GettingStarted from "./pages/GettingStarted";

/* ---------------------------------- */
/* Routes                             */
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);

  const CurrentPage = useMemo(() => {
    const active = ROUTES.find(r => r.path === currentSection);
    return active ? active.component : Home;
  }, [currentSection]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <NotificationBar />

      {/* Header */}
      <Header onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex flex-1 justify-center">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:static left-0 top-0 h-full w-64 bg-white shadow-md z-40
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0`}
        >
          <Sidebar
            routes={ROUTES}
            currentSection={currentSection}
            onSelect={(path) => {
              setCurrentSection(path);
              setSidebarOpen(false);
              setRightPanelOpen(true);
            }}
          />
        </aside>

        {/* CONTENT WRAPPER (CENTER MAGIC HERE) */}
        <div className="flex-1 flex justify-center">
          <main className="w-full max-w-6xl lg:ml-64 min-h-screen relative">
            <div className="px-4 sm:px-6 md:px-10 lg:px-14 py-10">
              <CurrentPage />
            </div>

            <ScrollToTopButton onClick={scrollToTop} />
          </main>
        </div>

        {/* Right Panel */}
        <aside
          className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-lg z-40
          transform transition-transform duration-300
          ${rightPanelOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Section Info</h2>
            <p className="text-gray-600">
              Detailed info about{" "}
              <span className="font-semibold">{currentSection}</span>
            </p>

            <button
              onClick={() => setRightPanelOpen(false)}
              className="mt-6 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md text-sm"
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
/* Scroll Button                      */
/* ---------------------------------- */
function ScrollToTopButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 bg-blue-600 text-white
                 p-3 sm:p-4 rounded-full shadow-lg
                 hover:bg-blue-700 hover:scale-110 transition-all duration-300"
    >
      <svg
        className="w-5 h-5 sm:w-6 sm:h-6"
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
