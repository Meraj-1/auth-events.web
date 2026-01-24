import React from "react";
import { ChevronsLeftRightEllipsis } from "lucide-react";

export default function NotificationBar() {
  const itemsCount = 20; // jitna zyada, utna smooth loop

  return (
    <div className=" sticky top-0  bg-[#BBE1FA] text-[#26282B] overflow-hidden">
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
                className="text-[#26282B]"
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
