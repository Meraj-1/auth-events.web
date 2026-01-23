// src/App.jsx
import React, { useState, useCallback } from "react";
import Sidebar from "./components/Sidebar";

// Pages
import Home from "./pages/Home";
import Installation from "./pages/Installation";
import Authentication from "./pages/Authentication";
import UseCases from "./pages/UseCases";
import APIReference from "./pages/ApiReference";
import FAQ from "./pages/Faq";

// Centralized route config
const ROUTES = {
  "/": Home,
  "/installation": Installation,
  "/authentication": Authentication,
  "/usecases": UseCases,
  "/api": APIReference,
  "/faq": FAQ
};

export default function App() {
  const [currentSection, setCurrentSection] = useState("/");

  const CurrentPage = ROUTES[currentSection] || Home;

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="flex min-h-screen bg-white overflow-hidden">
      
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 z-30">
        <Sidebar
          currentSection={currentSection}
          onSelect={setCurrentSection}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 relative">
        
        {/* Background effects */}
        <BackgroundDecor />

        {/* Page Container */}
        <div className="relative z-10 min-h-screen p-8 md:p-12 lg:p-16 transition-all duration-300">
          <CurrentPage />
        </div>

        {/* Scroll To Top */}
        <ScrollToTopButton onClick={scrollToTop} />
      </main>
    </div>
  );
}

/* ---------------------------------- */
/* Reusable UI components below       */
/* ---------------------------------- */

function BackgroundDecor() {
  return (
    <>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply blur-3xl opacity-20 animate-pulse delay-1000" />
    </>
  );
}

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
