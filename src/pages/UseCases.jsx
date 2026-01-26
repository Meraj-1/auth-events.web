// // src/pages/UseCases.jsx
// import React from "react";
// import CodeBlock from "../components/CodeBlock";
// import ToggleSection from "../components/ToggleSection";
// import Alert from "../components/Alert";

// export default function UseCases() {
//   return ( 
//     <div className="max-w-5xl content space-y-12">

//       {/* INTRO */}
//       <section>
//         <h1 className="text-3xl font-bold text-white mb-4">
//           Use Cases
//         </h1>

//         <p className="text-gray-400 max-w-4xl">
//           auth-events is designed to keep authentication logic focused and clean,
//           while enabling powerful side-effects such as security monitoring,
//           analytics, auditing, and notifications.
//         </p>
//       </section>

//       {/* WHY EVENTS */}
//       <section className="space-y-4">
//         <h2 className="text-2xl font-semibold text-white">
//           Why Use Events for Authentication?
//         </h2>

//         <p className="text-gray-300">
//           Authentication is a critical system boundary. Over time, it often
//           becomes overloaded with logging, alerts, metrics, and compliance logic.
//         </p>

//         <p className="text-gray-400">
//           auth-events solves this by emitting structured authentication events
//           and letting independent listeners react to them.
//         </p>

//         <Alert type="info">
//           Each use case below can be implemented without modifying your core
//           authentication code.
//         </Alert>
//       </section>

//       {/* SECURITY */}
//       <section className="space-y-6">
//         <h2 className="text-2xl font-semibold text-white">
//           Security Monitoring
//         </h2>

//         <p className="text-gray-300">
//           Authentication events provide a reliable signal for detecting
//           suspicious behavior such as brute-force attempts, unknown devices,
//           or abnormal access patterns.
//         </p>

//         <ToggleSection title="Detect Failed Login Attempts">
//           <CodeBlock
//             language="javascript"
//             code={`authEvents.on("login_failed", async (event) => {
//   console.warn("Failed login attempt", {
//     identifier: event.identifier,
//     ip: event.metadata?.ip,
//     userAgent: event.metadata?.userAgent
//   });

//   // Increase risk score or trigger alerts here
// });`}
//           />
//         </ToggleSection>

//         <ToggleSection title="Detect New Device Logins">
//           <CodeBlock
//             language="javascript"
//             code={`authEvents.on("login", async (event) => {
//   if (isNewDevice(event.userId, event.metadata)) {
//     notifyUserOfNewDevice(event.userId, event.metadata);
//   }
// });`}
//           />
//         </ToggleSection>
//       </section>

//       {/* ANALYTICS */}
//       <section className="space-y-6">
//         <h2 className="text-2xl font-semibold text-white">
//           Analytics and Metrics
//         </h2>

//         <p className="text-gray-300">
//           auth-events allows you to collect authentication analytics without
//           embedding tracking logic inside controllers or middleware.
//         </p>

//         <ToggleSection title="Track Signups by Authentication Provider">
//           <CodeBlock
//             language="javascript"
//             code={`authEvents.on("signup", (event) => {
//   analytics.track("user_signup", {
//     provider: event.provider,
//     userId: event.userId
//   });
// });`}
//           />
//         </ToggleSection>

//         <ToggleSection title="Count Daily Login Activity">
//           <CodeBlock
//             language="javascript"
//             code={`authEvents.on("login", () => {
//   metrics.increment("auth.logins.daily");
// });`}
//           />
//         </ToggleSection>
//       </section>

//       {/* COMPLIANCE */}
//       <section className="space-y-6">
//         <h2 className="text-2xl font-semibold text-white">
//           Compliance and Auditing
//         </h2>

//         <p className="text-gray-300">
//           Regulated and enterprise systems often require a complete audit trail
//           of authentication activity.
//         </p>

//         <ToggleSection title="Create an Authentication Audit Log">
//           <CodeBlock
//             language="javascript"
//             code={`authEvents.on("login", async (event) => {
//   await AuditLog.create({
//     userId: event.userId,
//     action: "LOGIN",
//     ip: event.metadata?.ip,
//     userAgent: event.metadata?.userAgent,
//     timestamp: event.timestamp
//   });
// });`}
//           />
//         </ToggleSection>
//       </section>

//       {/* NOTIFICATIONS */}
//       <section className="space-y-6">
//         <h2 className="text-2xl font-semibold text-white">
//           Notifications and Alerts
//         </h2>

//         <p className="text-gray-300">
//           Events can trigger emails, push notifications, or messaging alerts
//           without coupling notification logic to authentication flows.
//         </p>

//         <ToggleSection title="Send Login Alert Email">
//           <CodeBlock
//             language="javascript"
//             code={`authEvents.on("login", async (event) => {
//   await sendEmail({
//     to: event.userId,
//     subject: "New login detected",
//     body: "A new login was detected on your account."
//   });
// });`}
//           />
//         </ToggleSection>
//       </section>

//       {/* EXTENSIBILITY */}
//       <section className="space-y-6">
//         <h2 className="text-2xl font-semibold text-white">
//           Extending Authentication Behavior
//         </h2>

//         <p className="text-gray-300">
//           Because auth-events acts as a central event bus, you can introduce
//           new behaviors at any time without refactoring authentication code.
//         </p>

//         <ul className="list-disc ml-6 space-y-2 text-gray-300">
//           <li>Add fraud detection after launch</li>
//           <li>Integrate new analytics providers</li>
//           <li>Implement adaptive authentication rules</li>
//           <li>Disable listeners without impacting auth logic</li>
//         </ul>
//       </section>

//       {/* SUMMARY */}
//       <section className="border-t border-[#1f2937] pt-8 space-y-4">
//         <h2 className="text-2xl font-semibold text-white">
//           Summary
//         </h2>

//         <ul className="list-disc ml-6 space-y-2 text-gray-300">
//           <li>Authentication logic remains focused and readable</li>
//           <li>Security and compliance concerns stay isolated</li>
//           <li>Side-effects can evolve independently</li>
//           <li>Patterns scale from small projects to production systems</li>
//         </ul>
//       </section>

//     </div>
//   );
// }


// src/pages/UseCases.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import ToggleSection from "../components/ToggleSection";
import Alert from "../components/Alert";

export default function UseCases() {
  return (
    <div className="max-w-5xl content space-y-12">

      {/* INTRO */}
      <section>
        <h1 className="text-3xl font-bold text-white mb-4">
          Use Cases
        </h1>

        <p className="text-gray-400 max-w-4xl">
          auth-events keeps authentication logic focused and minimal while
          enabling powerful side-effects such as security monitoring,
          analytics, auditing, and notifications.
        </p>
      </section>

      {/* WHY EVENTS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Why Use Events for Authentication?
        </h2>

        <p className="text-gray-300">
          Authentication is a critical system boundary. Over time, it often
          accumulates logging, alerts, metrics, and compliance checks that
          make the core logic hard to reason about.
        </p>

        <p className="text-gray-400">
          auth-events addresses this by emitting structured authentication
          events and allowing independent listeners to react asynchronously.
        </p>

        <Alert type="info">
          All use cases below can be implemented without modifying your
          authentication flow.
        </Alert>
      </section>

      {/* SECURITY */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">
          Security Monitoring
        </h2>

        <p className="text-gray-300">
          Authentication events act as high-signal inputs for detecting
          suspicious behavior such as brute-force attempts, unknown devices,
          or abnormal access patterns.
        </p>

        <ToggleSection title="Detect Failed Login Attempts">
          <CodeBlock
            language="javascript"
            code={`authEvents.on("login_failed", async (event) => {
  console.warn("Failed login attempt", {
    identifier: event.identifier,
    ip: event.metadata?.ip,
    userAgent: event.metadata?.userAgent
  });

  // Increase risk score or trigger alerts
});`}
          />
        </ToggleSection>

        <ToggleSection title="Detect New Device Logins">
          <CodeBlock
            language="javascript"
            code={`authEvents.on("login", async (event) => {
  if (isNewDevice(event.userId, event.metadata)) {
    notifyUserOfNewDevice(event.userId, event.metadata);
  }
});`}
          />
        </ToggleSection>
      </section>

      {/* ANALYTICS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">
          Analytics and Metrics
        </h2>

        <p className="text-gray-300">
          auth-events enables authentication analytics without embedding
          tracking logic inside controllers or middleware.
        </p>

        <ToggleSection title="Track Signups by Authentication Provider">
          <CodeBlock
            language="javascript"
            code={`authEvents.on("signup", (event) => {
  analytics.track("user_signup", {
    provider: event.provider,
    userId: event.userId
  });
});`}
          />
        </ToggleSection>

        <ToggleSection title="Count Daily Login Activity">
          <CodeBlock
            language="javascript"
            code={`authEvents.on("login", () => {
  metrics.increment("auth.logins.daily");
});`}
          />
        </ToggleSection>
      </section>

      {/* COMPLIANCE */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">
          Compliance and Auditing
        </h2>

        <p className="text-gray-300">
          Regulated and enterprise systems often require a verifiable audit
          trail of authentication activity.
        </p>

        <ToggleSection title="Create an Authentication Audit Log">
          <CodeBlock
            language="javascript"
            code={`authEvents.on("login", async (event) => {
  await AuditLog.create({
    userId: event.userId,
    action: "LOGIN",
    ip: event.metadata?.ip,
    userAgent: event.metadata?.userAgent,
    timestamp: event.timestamp
  });
});`}
          />
        </ToggleSection>
      </section>

      {/* NOTIFICATIONS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">
          Notifications and Alerts
        </h2>

        <p className="text-gray-300">
          Authentication events can trigger emails, push notifications, or
          messaging alerts without coupling notification logic to auth flows.
        </p>

        <ToggleSection title="Send Login Alert Email">
          <CodeBlock
            language="javascript"
            code={`authEvents.on("login", async (event) => {
  await sendEmail({
    to: event.userId,
    subject: "New login detected",
    body: "A new login was detected on your account."
  });
});`}
          />
        </ToggleSection>
      </section>

      {/* EXTENSIBILITY */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">
          Extending Authentication Behavior
        </h2>

        <p className="text-gray-300">
          Because auth-events acts as a centralized event layer, new behaviors
          can be added or removed without refactoring authentication logic.
        </p>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Add fraud detection after launch</li>
          <li>Integrate new analytics or monitoring tools</li>
          <li>Implement adaptive or risk-based authentication</li>
          <li>Disable listeners without impacting core auth behavior</li>
        </ul>
      </section>

      {/* SUMMARY */}
      <section className="border-t border-[#1f2937] pt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Summary
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Authentication logic remains clean and readable</li>
          <li>Security and compliance concerns stay isolated</li>
          <li>Side-effects evolve independently over time</li>
          <li>Patterns scale from prototypes to production systems</li>
        </ul>
      </section>

    </div>
  );
}
