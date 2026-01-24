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

  /* Preloader duration */
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 100); // 3 sec = countdown sync

    return () => clearTimeout(timer);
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
      {/* AUTH PRELOADER */}
      {loading && <Preloader />}

      {/* MAIN APP WRAPPER */}
      <div className={`min-h-screen bg-[#222222] text-gray-200 transition-opacity duration-700 
        ${loading ? "opacity-0" : "opacity-100"}`}>
        
        <NotificationBar />
        <Header />

        <div className="flex justify-center px-4 py-6">
          <div className="w-full max-w-7xl rounded-2xl border border-[#1f2937] bg-[#121723] shadow-2xl overflow-hidden">
            <div className="flex h-[85vh]">
              
              {/* SIDEBAR (No Scrollbar) */}
              <aside className="w-64 bg-[#0b0f1a] border-r border-[#1f2937] overflow-y-auto no-scrollbar">
                <Sidebar
                  routes={ROUTES}
                  currentSection={currentSection}
                  onSelect={setCurrentSection}
                />
              </aside>

              {/* MAIN CONTENT (No Scrollbar) */}
              <main
                ref={contentRef}
                className="flex-1 overflow-y-auto no-scrollbar bg-[#121723] relative"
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

/* Scroll Button */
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
