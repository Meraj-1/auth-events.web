// // src/components/DataPrivacy.jsx
// import React from "react";

// export default function DataPrivacy() {
//   return (
//     <section className="">
//       {/* Title */}
//       <h2 className="text-2xl font-semibold text-gray-100 mb-3">
//         Data & Privacy
//       </h2>

//       {/* Intro */}
//       <p className="text-gray-400 mb-6 leading-relaxed">
//         auth-events is designed with privacy-first principles. The library
//         operates entirely within your application and does not introduce
//         any external data exposure or compliance risk.
//       </p>

//       {/* Points */}
//       <ul className="space-y-3 text-gray-300">
//         <li className="flex gap-2">
//           <span className="text-indigo-400">•</span>
//           auth-events does not collect, store, or transmit user data
//         </li>
//         <li className="flex gap-2">
//           <span className="text-indigo-400">•</span>
//           No telemetry, analytics, or remote tracking is included
//         </li>
//         <li className="flex gap-2">
//           <span className="text-indigo-400">•</span>
//           All events remain strictly within your application boundary
//         </li>
//         <li className="flex gap-2">
//           <span className="text-indigo-400">•</span>
//           Full control and ownership remain with the application owner
//         </li>
//       </ul>

//       {/* Divider */}
//       <div className="my-8 h-px bg-gray-800" />

//       {/* Origin Section */}
//       <h3 className="text-lg font-semibold text-gray-100 mb-2">
//         Library Origin & Compliance
//       </h3>

//       <p className="text-gray-400 leading-relaxed">
//         auth-events is an open-source, self-hosted library that runs entirely
//         inside your backend environment. Since no data is transmitted
//         externally, country of origin is not applicable from a data
//         compliance or regulatory perspective.
//       </p>

//       {/* Highlight Box */}
//       <div className="mt-6 rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-4">
//         <p className="text-sm text-indigo-300">
//           Suitable for enterprise environments, regulated systems, and
//           privacy-sensitive applications.
//         </p>
//       </div>
//     </section>
//   );
// }
// src/components/DataPrivacy.jsx
import React from "react";

export default function DataPrivacy() {
  return (
    <section>
      {/* Title */}
      <h2 className="text-2xl font-semibold text-gray-100 mb-3">
        Data & Privacy
      </h2>

      {/* Intro */}
      <p className="text-gray-400 mb-6 leading-relaxed max-w-3xl">
        auth-events is built with <b>privacy-first principles</b> and is designed
        to operate entirely within your application.
        It introduces <b>no external data exposure</b>, background network calls,
        or hidden compliance risks.
      </p>

      {/* Key Guarantees */}
      <ul className="space-y-3 text-gray-300 max-w-3xl">
        <li className="flex gap-2">
          <span className="text-indigo-400">•</span>
          auth-events does <b>not collect, store, or transmit</b> user data
        </li>
        <li className="flex gap-2">
          <span className="text-indigo-400">•</span>
          No telemetry, analytics, tracking pixels, or outbound requests
        </li>
        <li className="flex gap-2">
          <span className="text-indigo-400">•</span>
          All authentication events remain strictly inside your infrastructure
        </li>
        <li className="flex gap-2">
          <span className="text-indigo-400">•</span>
          Full ownership, visibility, and control stay with the application owner
        </li>
      </ul>

      {/* Divider */}
      <div className="my-8 h-px bg-gray-800" />

      {/* Compliance */}
      <h3 className="text-lg font-semibold text-gray-100 mb-2">
        Library Origin & Compliance
      </h3>

      <p className="text-gray-400 leading-relaxed max-w-3xl">
        auth-events is an <b>open-source, self-hosted</b> library that executes
        entirely within your backend runtime.
        <br />
        Because no data is transmitted externally, concerns such as data
        residency, cross-border transfers, or third-party processors do not apply.
      </p>

      {/* Highlight */}
      <div className="mt-6 rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-4 max-w-3xl">
        <p className="text-sm text-indigo-300">
          Suitable for enterprise environments, regulated industries, and
          privacy-sensitive systems where data isolation is mandatory.
        </p>
      </div>
    </section>
  );
}
