// import { useEffect, useState } from "react";

// export default function Preloader() {
//   const [count, setCount] = useState(3);

//   useEffect(() => {
//     if (count === 0) return;

//     const timer = setTimeout(() => {
//       setCount((prev) => prev - 1);
//     }, 1000);

//     return () => clearTimeout(timer);
//   }, [count]);

//   return (
//     <div className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0B1220]">
//       <div className="flex flex-col items-center">

//         {/* Logo */}
//         <div className="mb-6">
//           <div className="h-14 w-14 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg">
//             <span className="text-xl font-bold text-white">AE</span>
//           </div>
//         </div>

//         {/* Title */}
//         <h1 className="text-2xl font-semibold tracking-wide text-gray-100 animate-fade-up">
//           Auth-Events
//         </h1>

//         {/* Subtitle */}
//         <p className="mt-2 text-xs tracking-widest uppercase text-gray-500">
//           Initializing Authentication Layer
//         </p>

//         {/* Divider */}
//         <div className="mt-4 h-[1px] w-32 bg-gray-700" />

//         {/* Countdown */}
//         <div className="mt-6">
//           {count > 0 ? (
//             <span
//               key={count}
//               className="text-3xl font-bold text-indigo-400 animate-scale-fade"
//             >
//               {count}
//             </span>
//           ) : (
//             <span className="text-sm text-gray-500 tracking-wide">
//               Ready
//             </span>
//           )}
//         </div>
//       </div>

//       <style>{`
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .animate-fade-up {
//           animation: fadeUp 0.8s ease-out forwards;
//         }

//         @keyframes scaleFade {
//           0% { opacity: 0; transform: scale(0.6); }
//           50% { opacity: 1; transform: scale(1.1); }
//           100% { opacity: 1; transform: scale(1); }
//         }

//         .animate-scale-fade {
//           animation: scaleFade 0.6s ease-out;
//         }
//       `}</style>
//     </div>
//   );
// }

import { useEffect, useState } from "react";

export default function Preloader({ duration = 3, onComplete }) {
  const [count, setCount] = useState(duration);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (count === 0) {
      const doneTimer = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 500);

      return () => clearTimeout(doneTimer);
    }

    const timer = setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onComplete]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0B1220] transition-opacity duration-500"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center">

        {/* Logo */}
        <div className="mb-6">
          <div className="h-14 w-14 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg animate-logo-pulse">
            <span className="text-xl font-bold text-white">AE</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-semibold tracking-wide text-gray-100 animate-fade-up">
          Auth-Events
        </h1>

        {/* Subtitle */}
        <p className="mt-2 text-xs tracking-widest uppercase text-gray-500">
          Initializing authentication layer
        </p>

        {/* Divider */}
        <div className="mt-4 h-px w-32 bg-gray-700" />

        {/* Countdown */}
        <div className="mt-6 min-h-[40px]">
          {count > 0 ? (
            <span
              key={count}
              className="text-3xl font-bold text-indigo-400 animate-scale-fade"
            >
              {count}
            </span>
          ) : (
            <span className="text-sm text-gray-500 tracking-wide">
              Ready
            </span>
          )}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-up {
          animation: fadeUp 0.8s ease-out forwards;
        }

        @keyframes scaleFade {
          0% { opacity: 0; transform: scale(0.6); }
          60% { opacity: 1; transform: scale(1.1); }
          100% { opacity: 1; transform: scale(1); }
        }

        .animate-scale-fade {
          animation: scaleFade 0.6s ease-out;
        }

        @keyframes logoPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .animate-logo-pulse {
          animation: logoPulse 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
