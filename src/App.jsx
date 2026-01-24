import { useState, useMemo, useCallback, useRef } from "react";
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

const ROUTES = [
  { path: "/", label: "Home", component: Home },
  {
    path: "/getting-started",
    label: "Getting Started",
    component: GettingStarted,
  },
  { path: "/installation", label: "Installation", component: Installation },
  {
    path: "/authentication",
    label: "Authentication",
    component: Authentication,
  },
  { path: "/usecases", label: "Use Cases", component: UseCases },
  { path: "/api", label: "API Reference", component: APIReference },
  { path: "/faq", label: "FAQ", component: FAQ },
];

export default function App() {
  const [currentSection, setCurrentSection] = useState("/");
  const contentRef = useRef(null);

  const CurrentPage = useMemo(() => {
    const active = ROUTES.find((r) => r.path === currentSection);
    return active ? active.component : Home;
  }, [currentSection]);

  // ✅ Container-based scroll
  const scrollToTop = useCallback(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-[#0e1116] text-gray-200">
      <NotificationBar />
      <Header />

      {/* CENTERED LAYOUT */}
      <div className="flex justify-center px-4 py-6">
        <div className="w-full max-w-7xl rounded-2xl border border-[#1f2937] bg-[#121723] shadow-2xl">
          <div className="flex h-[100vh]">
            {/* Sidebar */}
            <aside className="w-64 bg-[#0b0f1a] border-r border-[#1f2937] overflow-hidden rounded-l-2xl">
              <Sidebar
                routes={ROUTES}
                currentSection={currentSection}
                onSelect={setCurrentSection}
              />
            </aside>

            {/* Main Content (SCROLLABLE) */}
            <main
              ref={contentRef}
              className="flex-1 overflow-y-auto no-scrollbar bg-[#121723] rounded-r-2xl relative"
            >
              <div className="p-8 md:p-12 max-w-4xl mx-auto">
                <CurrentPage />
              </div>

              <ScrollToTopButton onClick={scrollToTop} />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Scroll Button */
function ScrollToTopButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Scroll to top"
      className="sticky bottom-6 float-right mr-6 mb-6 z-40
                 bg-indigo-600 text-white
                 p-3 rounded-full shadow-lg
                 hover:bg-indigo-500 hover:scale-110 transition-all"
    >
      ↑
    </button>
  );
}
