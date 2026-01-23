import React from "react";
import { ChevronsLeftRightEllipsis } from "lucide-react";

export default function NotificationBar() {
  const itemsCount = 20; // jitna zyada, utna smooth loop

  return (
    <div className="relative bg-[#EDEDCE] border-b border-gray-300 text-[#0C2C55] overflow-hidden">
      <div className="whitespace-nowrap">
        <div className="inline-flex items-center animate-marquee">
          {Array.from({ length: itemsCount }).map((i) => (
            <div
              key={i}
              className="flex items-center gap-2 mr-10 text-sm font-medium"
            >
              <ChevronsLeftRightEllipsis
                size={16}
                strokeWidth={1.25}
                className="text-[#0C2C55]"
              />
              <span>
                Auth-Events v1.0.0 released! Check changelog for details.
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-3%);
          }
        }

        .animate-marquee {
          display: inline-flex;
          width: max-content;
          animation: marquee 18s linear infinite;
        }
      `}</style>
    </div>
  );
}
