import React, { useState } from "react";

export default function NotificationBar() {
  const [showPanel, setShowPanel] = useState(false);

  const versionInfo = "Auth-Events v1.0.0 released! Check changelog for details. ";

  // Repeat the text multiple times to fill width
  const repeatedText = new Array(20).fill(versionInfo).join(` | | `); // 20 times, use bullet or space
// •
  return (
    <div className="relative bg-[#EDEDCE] border-b border-gray-700 py-[0.5px]  text-[#0C2C55] overflow-hidden">
      {/* Marquee */}
      <div className="overflow-hidden whitespace-nowrap">
        <div className="inline-block text-sm font-medium animate-marquee">
          {repeatedText}
        </div>
      </div>

      {/* Info Button */}
      {/* <button
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-md text-sm"
        onClick={() => setShowPanel(!showPanel)}
      >
        Info
      </button> */}

      {/* Slide Down Panel */}
      {/* {showPanel && (
        <div className="bg-black border border-b p-4 transition-all duration-300">
          <p className="font-extralight">
            Version 0.0.10 includes bug fixes, new auth event types, and improved security listeners.
            You can view the full changelog on our NPM page.
          </p>
        </div>
      )} */}

      {/* CSS for marquee */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-4%);
          }
        }
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          padding-right: 100%;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
