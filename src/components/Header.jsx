import React from "react";

export default function Header() {
  const copyCommand = () => {
    navigator.clipboard.writeText("npm install auth-events");
    alert("Command copied to clipboard!");
  };

  const navLinks = [
    { title: "Home", href: "#home" },
    { title: "Installation", href: "#installation" },
    { title: "Authentication", href: "#authentication" },
    { title: "Use Cases", href: "#usecases" },
    { title: "API Reference", href: "#api" },
    { title: "FAQ", href: "#faq" },
    { title: "Getting Started", href: "#getting-started" },
  ];

  return (
    <header className="bg-black text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-4 md:py-3">
        {/* Logo */}
        <div className="text-2xl font-bold">Auth-Events</div>

        {/* Navigation */}
        <nav className="flex flex-wrap gap-3 md:gap-5 mt-3 md:mt-0">
          {navLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="text-gray-300 hover:text-green-500 transition-colors font-medium"
            >
              {link.title}
            </a>
          ))}
        </nav>

        {/* Install Command */}
        <button
          onClick={copyCommand}
          className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-md text-green-400 font-mono text-sm md:text-base mt-3 md:mt-0"
        >
          npm install auth-events
        </button>
      </div>
    </header>
  );
}
