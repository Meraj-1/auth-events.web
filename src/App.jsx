import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NotificationBar from "./components/NotificationBar";
import Preloader from "./components/Preloader";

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
  { path: "/getting-started", label: "Getting Started", component: GettingStarted },
  { path: "/installation", label: "Installation", component: Installation },
  { path: "/authentication", label: "Authentication", component: Authentication },
  { path: "/usecases", label: "Use Cases", component: UseCases },
  { path: "/api", label: "API Reference", component: APIReference },
  { path: "/faq", label: "FAQ", component: FAQ },
];

export default function App() {
  const [currentSection, setCurrentSection] = useState("/");
  const [loading, setLoading] = useState(true);

  const contentRef = useRef(null);
  const headerRef = useRef(null);
  const [topOffset, setTopOffset] = useState(0);

  /* Preloader */
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  /* Auto calculate Header + Notification height */
  useEffect(() => {
    if (!headerRef.current) return;

    const updateOffset = () => {
      setTopOffset(headerRef.current.offsetHeight);
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, []);

  const CurrentPage = useMemo(() => {
    const active = ROUTES.find((r) => r.path === currentSection);
    return active ? active.component : Home;
  }, [currentSection]);

  const scrollToTop = useCallback(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* PRELOADER */}
      {loading && <Preloader />}

      {/* APP */}
      <div
        className={`min-h-screen bg-[#000000] text-gray-200 transition-opacity duration-700
        ${loading ? "opacity-0" : "opacity-100"}`}
      >
        {/* FIXED HEADER AREA */}
        <div ref={headerRef} className="fixed top-0 left-0 w-full z-50">
          <NotificationBar />
          <Header />
        </div>

        {/* CONTENT */}
        <div
          className="flex justify-center"
          style={{ paddingTop: topOffset }}
        >
          <div className="w-full max-w-7xl rounded-2xl border border-[#1f2937] bg-[#000000] shadow-2xl overflow-hidden">
            <div className="flex min-h-[calc(100vh-120px)]">
              
              {/* SIDEBAR */}
              <aside className="w-64 bg-[#000000] border-r border-[#1f2937] overflow-y-auto no-scrollbar">
                <Sidebar
                  routes={ROUTES}
                  currentSection={currentSection}
                  onSelect={setCurrentSection}
                />
              </aside>

              {/* MAIN CONTENT */}
              <main
                ref={contentRef}
                className="flex-1 overflow-y-auto no-scrollbar bg-[#000000] relative"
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
    </>
  );
}

/* Scroll To Top Button */
function ScrollToTopButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 bg-indigo-600 text-white p-3 rounded-full shadow-lg
                 hover:bg-indigo-500 hover:scale-110 transition-all"
    >
      ↑
    </button>
  );
}
