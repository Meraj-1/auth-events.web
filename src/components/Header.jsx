import React, { useState } from "react";
import { Github , Download } from "lucide-react";
import CountUp from "./aimations/CountUp";


export default function Header() {
  const [copied, setCopied] = useState(false);

  const copyCommand = async () => {
    await navigator.clipboard.writeText("npm install auth-events");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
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
    <header className="sticky  top-0 z-40 bg-[#1B211A] backdrop-blur border-b">
      <div className="flex justify-around px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-3">

          {/* Logo */}
          {/* <span className="text-lg sm:text-xl font-semibold text-gray-100">
            Auth-Events
          </span> */}
          <div className="flex items-center">
            <img
              src="/Logo.png"
              alt="Auth-Events Logo"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </div>
          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="text-[#DCD7C9] nav_item text-[1.2em]  hover:text-[#4E9F3D] transition-colors"
              >
                {link.title}
              </a>
            ))}
          </nav>

          {/* Copy Button */}
          <button
            onClick={copyCommand}
            className="relative w-60 h-10 overflow-hidden rounded-md
                        border-b border-[#DCD7C9]   bg-[#000000]
                       font-mono text-sm
                       cursor-pointer
                       transition-transform active:scale-95"
          >
            {/* Left to right sweep */}
            <span
              className={`absolute inset-0 bg-[#26282B]  transition-transform duration-700 ease-out
              ${copied ? "translate-x-0" : "-translate-x-full"}`}
            />

            {/* Default text */}
            <span
              className={`absolute inset-0 z-10 flex items-center justify-center
              text-[#4E9F3D] transition-opacity duration-300
              ${copied ? "opacity-0" : "opacity-100"}`}
            >
              npm install auth-events
            </span>

            {/* Copied text */}
            <span
              className={`absolute inset-0 z-10 flex items-center justify-center gap-2
              font-semibold text-[#DCD7C9] transition-opacity duration-300
              ${copied ? "opacity-100" : "opacity-0"}`}
            >
              ✓ Copied
            </span>
          </button>
     <a
  href="https://github.com/your-repo/auth-events"
  target="_blank"
  rel="noreferrer"
  className="relative inline-flex"
>
  <Github size={25} className="text-[#fdfdfdce]" />

  {/* Pulse ring */}
  <span className="absolute -top-1 -right-1 flex h-3 w-3">
    <span className="absolute inline-flex h-full w-full rounded-full bg-[#DCD7C9] opacity-75 animate-ping"></span>
    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#e6e2da]"></span>
  </span>
</a>
 

    <div className="flex items-top  text-[#DCD7C9]">
      
      {/* Number */}
      <CountUp
        from={0}
        to={900}
        duration={1}
        start={true}
        separator=","
        className="font-clock text-2xl tracking-widest"
      />

      {/* Plus */}
      <span className="font-clock relative text-2xl">+</span>

      {/* Label */}
      <span className="text-sm font-medium tracking-wide text-[#DCD7C9]">
        <Download size={14} />
      </span>
    </div>

        </div>

      </div>
    </header>
  );
}
