// src/components/Header.jsx
import React from "react";

export default function Header() {
  return (
    <header className="bg-black text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-14 text-center">

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-gray-100">
          Auth-Events
        </h1>

        {/* Subtitle / Description */}
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto mb-5 md:mb-6">
          Event-driven authentication and security layer for Node.js applications. 
          Build scalable and secure auth workflows without coupling logic to side-effects.
        </p>

        {/* Install Command */}
        <div className="inline-block bg-gray-700 px-4 py-2 rounded-md mb-5 md:mb-6">
          <code className="text-green-400 font-mono text-sm md:text-base">
            npm install auth-events
          </code>
        </div>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="#getting-started"
            className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-5 rounded-md transition-colors"
          >
            Get Started
          </a>
          <a
            href="https://www.npmjs.com/package/auth-events"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-green-500 hover:bg-green-500 hover:text-white text-green-500 font-medium py-2 px-5 rounded-md transition-colors"
          >
            View on NPM
          </a>
        </div>

      </div>
    </header>
  );
}
