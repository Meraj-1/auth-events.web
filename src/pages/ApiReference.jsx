// // src/pages/APIReference.jsx
// import React from "react";
// import CodeBlock from "../components/CodeBlock";

// export default function ApiReference() {
//   return (
//     <div className=" p-10 content max-w-5xl">
//       {/* Page Header */}
//       <h1 className="text-3xl font-bold mb-4">API Reference</h1>
//       <p className="text-gray-600 max-w-3xl mb-10">
//         This document provides a detailed reference for the <b>auth-events</b> API.
//         It explains the event model, available methods, and recommended usage
//         patterns for building scalable, event-driven authentication systems.
//       </p>

//       {/* Event Model */}
//       <section className="mb-12">
//         <h2 className="text-2xl font-semibold mb-3">Event Model</h2>
//         <p className="text-gray-600 mb-4">
//           Every authentication-related action is represented as a structured
//           event object. This object captures the context of the action and is
//           passed to all registered listeners.
//         </p>

//         <CodeBlock
//           language="ts"
//           code={`interface AuthEvent {
//   type: AuthEventType;

//   // User
//   userId: string;
//   email?: string;
//   roles?: string[];

//   // Session & Token
//   sessionId?: string;
//   tokenId?: string;
//   tokenType?: "jwt" | "session";
//   tokenIssuedAt?: Date;
//   tokenExpiresAt?: Date;

//   // Network
//   ip?: string;
//   isp?: string;
//   country?: string;
//   region?: string;
//   city?: string;
//   timezone?: string;

//   // Device
//   deviceId?: string;
//   deviceType?: "mobile" | "desktop" | "tablet";
//   os?: string;
//   browser?: string;
//   userAgent?: string;

//   // Auth context
//   provider?: "google" | "firebase" | "auth0" | "custom";
//   origin?: "web" | "mobile" | "api";
//   referrer?: string;
//   status?: "success" | "failed";
//   failureReason?: string;
//   attemptCount?: number;
//   authMethod?: "password" | "oauth" | "magic_link" | "otp";

//   // Risk signals
//   riskScore?: number;
//   deviceRiskScore?: number;
//   geoVelocityRisk?: boolean;
//   isNewDevice?: boolean;
//   isNewIP?: boolean;
//   isProxy?: boolean;
//   isTor?: boolean;
//   isBot?: boolean;

//   // Update / Change tracking
//   changedFields?: string[];
//   previousValues?: Record<string, any>;
//   newValues?: Record<string, any>;
//   updatedBy?: string;
//   updatedVia?: "user" | "admin" | "api" | "system";
//   changeId?: string;
//   previousVersion?: number;
//   newVersion?: number;

//   // Meta & audit
//   metadata?: Record<string, any>;
//   requestId?: string;
//   correlationId?: string;

//   timestamp: Date;
// }`}
//         />
//       </section>

//       {/* Field Details */}
//       <section className="mb-12">
//         <h3 className="text-xl font-semibold mb-3">Field Details</h3>
//         <ul className="list-disc ml-6 text-gray-700 space-y-2">
//           <li><b>type</b> — The authentication action being performed.</li>
//           <li><b>userId</b> — Unique identifier of the authenticated user.</li>
//           <li><b>sessionId</b> — Identifies a user session for tracking or logout events.</li>
//           <li><b>ip</b> — IP address from which the request originated.</li>
//           <li><b>userAgent</b> — Client or device information.</li>
//           <li><b>provider</b> — Authentication provider used for the request.</li>
//           <li><b>status</b> — Indicates whether the action succeeded or failed.</li>
//           <li><b>metadata</b> — Custom data for application-specific use cases.</li>
//           <li><b>timestamp</b> — Time at which the event occurred.</li>
//         </ul>
//       </section>

//       {/* Core API */}
//       <section className="mb-12">
//         <h2 className="text-2xl font-semibold mb-3">Core API</h2>
//         <p className="text-gray-600 mb-4">
//           The API follows a simple publish–subscribe pattern similar to
//           Node.js EventEmitter. This makes it predictable and easy to integrate.
//         </p>

//         <ul className="list-disc ml-6 text-gray-700 space-y-3">
//           <li>
//             <b>on(eventType, handler)</b>  
//             <p className="text-gray-600">
//               Registers a listener that runs whenever the specified event is emitted.
//             </p>
//           </li>
//           <li>
//             <b>emit(eventType, payload)</b>  
//             <p className="text-gray-600">
//               Emits an authentication event with the provided payload.
//             </p>
//           </li>
//           <li>
//             <b>off(eventType, handler)</b>  
//             <p className="text-gray-600">
//               Removes a previously registered event listener.
//             </p>
//           </li>
//         </ul>
//       </section>

//       {/* Usage Example */}
//       <section className="mb-12">
//         <h2 className="text-2xl font-semibold mb-3">Usage Example</h2>
//         <p className="text-gray-600 mb-4">
//           The following example demonstrates how to listen for a login event and
//           emit it from your authentication flow.
//         </p>

//         <CodeBlock
//           language="ts"
//           code={`import { AuthEvents } from "auth-events";

// const authEvents = new AuthEvents();

// // Subscribe to login events
// authEvents.on("login", (event) => {
//   console.log("User logged in:", event.userId);
// });

// // Emit a login event
// authEvents.emit("login", {
//   userId: "user_123",
//   email: "user@example.com",
//   ip: "192.168.1.1",
//   status: "success",
//   timestamp: new Date(),
// });`}
//         />
//       </section>

//       {/* Best Practices */}
//       <section className="mb-12">
//         <h2 className="text-2xl font-semibold mb-3">Best Practices</h2>
//         <ul className="list-disc ml-6 text-gray-700 space-y-2">
//           <li>Create a single global instance of <b>AuthEvents</b>.</li>
//           <li>Keep event listeners focused and side-effect driven.</li>
//           <li>Use metadata for application-specific extensions.</li>
//           <li>Avoid placing core business logic directly inside listeners.</li>
//         </ul>
//       </section>

//       {/* Why auth-events */}
//       <section className="border-t pt-8">
//         <h2 className="text-2xl font-semibold mb-3">Why auth-events?</h2>
//         <p className="text-gray-600 max-w-3xl">
//           auth-events helps decouple authentication from analytics, logging,
//           security monitoring, and notifications. This leads to cleaner code,
//           easier testing, and better long-term maintainability.
//         </p>
//       </section>
//     </div>
//   );
// }
// src/pages/APIReference.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";

export default function ApiReference() {
  return (
    <div className="p-10 content max-w-5xl">
      {/* Page Header */}
      <h1 className="text-3xl font-bold mb-4">API Reference</h1>
      <p className="text-gray-600 max-w-3xl mb-10">
        This document provides a detailed reference for the <b>auth-events</b> API.
        It describes the event model, core methods, and recommended usage
        patterns for building scalable, event-driven authentication systems.
      </p>

      {/* Event Model */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3">Event Model</h2>
        <p className="text-gray-600 mb-4 max-w-3xl">
          Every authentication-related action is represented as a structured
          event object. This object captures contextual information about the
          action and is delivered to all registered listeners.
        </p>

        <CodeBlock
          language="ts"
          code={`interface AuthEvent {
  type: AuthEventType;

  // Identity
  userId: string;
  email?: string;
  roles?: string[];

  // Session / Token
  sessionId?: string;
  tokenId?: string;
  tokenType?: "jwt" | "session";
  tokenIssuedAt?: Date;
  tokenExpiresAt?: Date;

  // Network context
  ip?: string;
  country?: string;
  region?: string;
  city?: string;
  isp?: string;

  // Device context
  deviceId?: string;
  deviceType?: "mobile" | "desktop" | "tablet";
  os?: string;
  browser?: string;
  userAgent?: string;

  // Authentication context
  provider?: "google" | "firebase" | "auth0" | "custom";
  origin?: "web" | "mobile" | "api";
  authMethod?: "password" | "oauth" | "otp" | "magic_link";
  status?: "success" | "failed";
  failureReason?: string;

  // Risk & signals
  riskScore?: number;
  isNewDevice?: boolean;
  isNewIP?: boolean;
  isProxy?: boolean;
  isTor?: boolean;
  isBot?: boolean;

  // Change tracking
  changedFields?: string[];
  previousValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;

  // Metadata & tracing
  metadata?: Record<string, unknown>;
  requestId?: string;
  correlationId?: string;

  timestamp: Date;
}`}
        />
      </section>

      {/* Field Details */}
      <section className="mb-12">
        <h3 className="text-xl font-semibold mb-3">Field Details</h3>
        <ul className="list-disc ml-6 text-gray-700 space-y-2 max-w-3xl">
          <li><b>type</b> — The authentication action being emitted.</li>
          <li><b>userId</b> — Unique identifier of the user involved.</li>
          <li><b>sessionId</b> — Identifies a user session for lifecycle tracking.</li>
          <li><b>ip</b> — Source IP address of the request.</li>
          <li><b>provider</b> — Authentication provider used.</li>
          <li><b>status</b> — Outcome of the authentication attempt.</li>
          <li><b>riskScore</b> — Optional signal for adaptive security logic.</li>
          <li><b>metadata</b> — Application-specific extension data.</li>
          <li><b>timestamp</b> — Time at which the event occurred.</li>
        </ul>
      </section>

      {/* Core API */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3">Core API</h2>
        <p className="text-gray-600 mb-4 max-w-3xl">
          The API follows a publish–subscribe pattern similar to
          Node.js <code>EventEmitter</code>, making it predictable and easy to
          integrate into existing systems.
        </p>

        <ul className="list-disc ml-6 text-gray-700 space-y-4 max-w-3xl">
          <li>
            <b>on(eventType, handler)</b>
            <p className="text-gray-600">
              Registers a listener that executes whenever the specified event
              type is emitted.
            </p>
          </li>

          <li>
            <b>emit(eventType, payload)</b>
            <p className="text-gray-600">
              Emits an authentication event with the supplied payload.
            </p>
          </li>

          <li>
            <b>off(eventType, handler)</b>
            <p className="text-gray-600">
              Removes a previously registered event listener.
            </p>
          </li>
        </ul>
      </section>

      {/* Usage Example */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3">Usage Example</h2>
        <p className="text-gray-600 mb-4 max-w-3xl">
          Example showing how to subscribe to an authentication event and emit
          it from within your login flow.
        </p>

        <CodeBlock
          language="ts"
          code={`import { AuthEvents } from "auth-events";

const authEvents = new AuthEvents();

authEvents.on("login", (event) => {
  console.log("User logged in:", event.userId);
});

authEvents.emit("login", {
  userId: "user_123",
  email: "user@example.com",
  ip: "192.168.1.1",
  status: "success",
  timestamp: new Date(),
});`}
        />
      </section>

      {/* Best Practices */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3">Best Practices</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2 max-w-3xl">
          <li>Use a single shared instance of <b>AuthEvents</b>.</li>
          <li>Keep listeners small and side-effect oriented.</li>
          <li>Prefer metadata for application-specific extensions.</li>
          <li>Avoid placing core business logic inside event handlers.</li>
        </ul>
      </section>

      {/* Why auth-events */}
      <section className="border-t pt-8">
        <h2 className="text-2xl font-semibold mb-3">Why auth-events?</h2>
        <p className="text-gray-600 max-w-3xl">
          auth-events decouples authentication from logging, analytics,
          monitoring, and security workflows—resulting in cleaner code,
          improved testability, and better long-term maintainability.
        </p>
      </section>
    </div>
  );
}
