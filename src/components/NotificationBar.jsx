import React from "react";
import { ChevronsLeftRightEllipsis } from "lucide-react";

export default function NotificationBar() {
  const itemsCount = 20;

  return (
    <div className=" sticky top-0  bg-[#1B211A] text-[#FAF3E1] border-b  overflow-hidden">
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
                className="text-[#FAF3E1]"
              />
              <a href="https://www.npmjs.com/package/auth-events">
              <span>
                Auth-Events v1.2.0 released! Replaced unknown context in EventBus.emit with a strictly typed AuthEventContext to ensure safer handler execution and better TypeScript inference.
              </span>
              </a>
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
