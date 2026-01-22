// src/App.jsx
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Installation from "./pages/Installation";
import Home from "./pages/Home";
import Authentication from "./pages/Authentication";
import UseCases from "./pages/UseCases";
import APIReference from "./pages/ApiReference";
import FAQ from "./pages/FAQ";

export default function App() {
  const [currentSection, setCurrentSection] = useState("/");

  const renderPage = () => {
    switch (currentSection) {
      case "/": return <Home />;
      case "/installation": return <Installation />;
      case "/authentication": return <Authentication />;
      case "/usecases": return <UseCases />;
      case "/api": return <APIReference />;
      case "/faq": return <FAQ />;
      default: return <Home />;
    }
  };

  return (
<div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Sidebar with enhanced styling */}
      <div className="relative">
        <div className="fixed h-screen">
          <Sidebar currentSection={currentSection} onSelect={setCurrentSection} />
        </div>
      </div>
      
      {/* Main content area with enhanced container */}
      <main className="flex-1 ml-64 relative">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        
        {/* Content wrapper with smooth transitions */}
        <div className="relative z-10 p-8 md:p-12 lg:p-16 min-h-screen">
          <div className="transition-all duration-500 ease-in-out transform">
            {renderPage()}
          </div>
        </div>
        
        {/* Scroll to top button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 hover:scale-110 z-20"
          aria-label="Scroll to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </main>
    </div>
  );
}
