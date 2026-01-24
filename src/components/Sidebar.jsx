// src/components/Sidebar.jsx
import React from "react";

const sections = [
  { title: "Home", path: "/" },
  { title: "Installation", path: "/installation" },
    {title: "getting-started", path: "/getting-started"},
  { title: "Authentication", path: "/authentication" },
  { title: "Use Cases", path: "/usecases" },
  { title: "API Reference", path: "/api" },
  { title: "FAQ", path: "/faq" },
  {title: "data-privacy", path: "/data-privacy"}

  
];

  
export default function Sidebar({ currentSection, onSelect }) {
  return (
    <div className="w-64 h-full border-r border-gray-200 bg-[#1B211A] fixed">
      <div className="p-6 text-xl font-semibold border-b border-gray-200">
        Auth-Events Docs
      </div>
      <nav className="mt-6">
        {sections.map((section) => (
          <button
            key={section.title}
            onClick={() => onSelect(section.path)}
            className={`w-full text-left cursor-pointer  px-4 py-2 hover:text-[#222222] hover:bg-[#FAF3E1] focus:outline-none ${
              currentSection === section.path ? "bg-[#FAF3E1] text-[#222222] font-medium" : ""
            }`}
          >
            {section.title}
          </button>
        ))}
      </nav>
    </div>
  );
}














// [
//   { title: "Home", path: "/" },
//   { title: "Getting Started", path: "/getting-started" },
//   { title: "Installation", path: "/installation" },
//   { title: "Core Concepts", path: "/core-concepts" },
//   { title: "Authentication Events", path: "/authentication-events" },
//   { title: "Workflow", path: "/workflow" },
//   { title: "Security", path: "/security" },
//   { title: "Examples", path: "/examples" },
//   { title: "API Reference", path: "/api" },
//   { title: "Use Cases", path: "/use-cases" },
//   { title: "FAQ", path: "/faq" }
// ]