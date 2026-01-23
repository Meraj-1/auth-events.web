// src/App.jsx
import { useState, useCallback, useMemo } from "react";
import Sidebar from "./components/Sidebar";

// Pages
import Home from "./pages/Home";
import Installation from "./pages/Installation";
import Authentication from "./pages/Authentication";
import UseCases from "./pages/UseCases";
import APIReference from "./pages/ApiReference";
import FAQ from "./pages/Faq";
import GettingStarted from "./pages/GettingStarted";
import Header from "./components/Header";

/* ---------------------------------- */
/* Central Route Configuration        */
/* ---------------------------------- */
/*
  Single source of truth:
  - Sidebar uses this
  - Page rendering uses this
  - Adding a new page = add one entry here
*/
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

  /* Resolve current page component safely */
  const CurrentPage = useMemo(() => {
    const activeRoute = ROUTES.find(
      (route) => route.path === currentSection
    );
    return activeRoute ? activeRoute.component : Home;
  }, [currentSection]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
    <Header/>
    <div className="flex min-h-screen bg-white overflow-hidden">
   
      {/* Sidebar */}
      <aside className="fixed  left-0 w-64 z-30">
        <Sidebar
          routes={ROUTES}
          currentSection={currentSection}
          onSelect={setCurrentSection}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 relative">
        {/* <BackgroundDecor /> */}

        <div className="relative z-10 min-h-screen p-8 md:p-12 lg:p-16">
          <CurrentPage />
        </div>

        <ScrollToTopButton onClick={scrollToTop} />
      </main>
    </div>
    </>
  );
}

/* ---------------------------------- */
/* UI Helpers (Internal Components)   */
/* ---------------------------------- */

// function BackgroundDecor() {
//   return (
//     <>
//       <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20 animate-pulse" />
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />
//     </>
//   );
// }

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
