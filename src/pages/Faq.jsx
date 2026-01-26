// // src/pages/FAQ.jsx
// import React from "react";
// import ToggleSection from "../components/ToggleSection";

// export default function FAQ() {
//   return (
//     <div className="p-10 content max-w-5xl">
//       {/* Header */}
//       <h1 className="text-3xl font-bold mb-4">FAQ</h1>
//       <p className="text-gray-600 max-w-3xl mb-12">
//         This section answers common questions developers have when adopting
//         <b> auth-events</b> in production systems.  
//         The focus is on architecture, scalability, and real-world usage.
//       </p>

//       {/* Conceptual */}
//       <ToggleSection title="What is auth-events designed for?">
//         <p className="text-gray-700 mb-3">
//           auth-events is designed to <b>decouple authentication actions</b> from
//           secondary concerns such as logging, analytics, notifications, and
//           security monitoring.
//         </p>
//         <p className="text-gray-700">
//           Instead of embedding side effects directly inside your authentication
//           logic, you emit events and handle them independently.
//         </p>
//       </ToggleSection>

//       <ToggleSection title="How is this different from middleware?">
//         <p className="text-gray-700 mb-3">
//           Middleware runs inline with request handling and often becomes tightly
//           coupled to application logic.
//         </p>
//         <p className="text-gray-700">
//           auth-events operates <b>after an authentication action has occurred</b>,
//           allowing you to react asynchronously without blocking the request flow.
//         </p>
//       </ToggleSection>

//       {/* Security */}
//       <ToggleSection title="Can I detect failed or suspicious login attempts?">
//         <p className="text-gray-700 mb-3">
//           Yes. Failed authentication attempts can be emitted with a
//           <b> status: "failed"</b> flag and enriched with contextual data.
//         </p>
//         <p className="text-gray-700">
//           This enables use cases such as rate limiting, brute-force detection,
//           alerting, and risk scoring.
//         </p>
//       </ToggleSection>

//       <ToggleSection title="Is sensitive data safe to use with auth-events?">
//         <p className="text-gray-700 mb-3">
//           auth-events does not process credentials, tokens, or secrets.
//         </p>
//         <p className="text-gray-700">
//           You should avoid emitting sensitive data. Use event metadata only for
//           contextual or diagnostic information.
//         </p>
//       </ToggleSection>

//       {/* Providers */}
//       <ToggleSection title="Does auth-events depend on any auth provider?">
//         <p className="text-gray-700 mb-3">
//           No. auth-events is completely provider-agnostic.
//         </p>
//         <p className="text-gray-700">
//           It works with OAuth providers, third-party services, or fully custom
//           authentication systems.
//         </p>
//       </ToggleSection>

//       {/* Architecture */}
//       <ToggleSection title="Is this suitable for large-scale applications?">
//         <p className="text-gray-700 mb-3">
//           Yes. Event-driven architectures scale naturally as applications grow.
//         </p>
//         <p className="text-gray-700">
//           auth-events fits well in monoliths, microservices, and distributed
//           systems where auditability and observability matter.
//         </p>
//       </ToggleSection>

//       <ToggleSection title="Can I define my own event types?">
//         <p className="text-gray-700 mb-3">
//           Yes. You are not limited to predefined authentication events.
//         </p>
//         <p className="text-gray-700">
//           Custom events such as password resets, role changes, or device
//           verification can be freely defined and emitted.
//         </p>
//       </ToggleSection>

//       {/* TypeScript */}
//       <ToggleSection title="How strong is TypeScript support?">
//         <p className="text-gray-700 mb-3">
//           auth-events is written in TypeScript and includes full type definitions.
//         </p>
//         <p className="text-gray-700">
//           This ensures predictable event payloads, safer refactoring, and better
//           IDE support.
//         </p>
//       </ToggleSection>

//       {/* Production */}
//       <ToggleSection title="Is auth-events production-ready?">
//         <p className="text-gray-700 mb-3">
//           Yes. auth-events is lightweight, dependency-free, and designed with
//           production constraints in mind.
//         </p>
//         <p className="text-gray-700">
//           It is suitable for audit logging, monitoring pipelines, and security
//           workflows in real-world applications.
//         </p>
//       </ToggleSection>

//       {/* Closing */}
//       <div className="mt-12 border-t pt-6">
//         <p className="text-gray-600 max-w-3xl">
//           If your question is not covered here, refer to the API Reference or
//           inspect the source code to understand advanced usage patterns.
//         </p>
//       </div>
//     </div>
//   );
// }



// src/pages/FAQ.jsx
import React from "react";
import ToggleSection from "../components/ToggleSection";

export default function FAQ() {
  return (
    <div className="p-10 content max-w-5xl">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-4">Frequently Asked Questions</h1>
      <p className="text-gray-600 max-w-3xl mb-12">
        This section answers common questions developers have when adopting
        <b> auth-events</b> in real-world, production systems.
        <br />
        The focus is on <b>architecture, scalability, security</b>, and
        long-term maintainability.
      </p>

      {/* Core Concept */}
      <ToggleSection title="What problem does auth-events solve?">
        <p className="text-gray-700 mb-3">
          auth-events is designed to <b>decouple authentication logic</b> from
          secondary concerns such as logging, analytics, alerts, and security
          workflows.
        </p>
        <p className="text-gray-700">
          Instead of embedding side effects directly into your auth flow, you
          emit structured events and handle them independently.
        </p>
      </ToggleSection>

      <ToggleSection title="How is this different from middleware?">
        <p className="text-gray-700 mb-3">
          Middleware executes inline with request handling and often becomes
          tightly coupled to business logic.
        </p>
        <p className="text-gray-700">
          auth-events reacts <b>after an authentication action occurs</b>,
          allowing asynchronous processing without blocking user requests.
        </p>
      </ToggleSection>

      {/* Security */}
      <ToggleSection title="Can I detect failed or suspicious login attempts?">
        <p className="text-gray-700 mb-3">
          Yes. Failed authentication attempts can be emitted with a
          <b> status: "failed"</b> flag along with contextual metadata.
        </p>
        <p className="text-gray-700">
          This enables rate limiting, brute-force detection, alerting systems,
          and custom risk scoring pipelines.
        </p>
      </ToggleSection>

      <ToggleSection title="Is sensitive data safe to use with auth-events?">
        <p className="text-gray-700 mb-3">
          auth-events never handles credentials, tokens, or secrets.
        </p>
        <p className="text-gray-700">
          Applications should avoid emitting sensitive data and only include
          minimal metadata required for diagnostics or monitoring.
        </p>
      </ToggleSection>

      {/* Providers */}
      <ToggleSection title="Does auth-events depend on any auth provider?">
        <p className="text-gray-700 mb-3">
          No. auth-events is completely provider-agnostic.
        </p>
        <p className="text-gray-700">
          It works seamlessly with OAuth providers, third-party auth services,
          or fully custom authentication implementations.
        </p>
      </ToggleSection>

      {/* Architecture */}
      <ToggleSection title="Is auth-events suitable for large-scale systems?">
        <p className="text-gray-700 mb-3">
          Yes. Event-driven architectures scale naturally as applications grow.
        </p>
        <p className="text-gray-700">
          auth-events fits well in monoliths, microservices, and distributed
          systems where observability and auditability are critical.
        </p>
      </ToggleSection>

      <ToggleSection title="Can I define custom authentication events?">
        <p className="text-gray-700 mb-3">
          Absolutely. You are not limited to predefined event types.
        </p>
        <p className="text-gray-700">
          Events such as password resets, role changes, MFA verification, or
          device trust updates can be freely defined and emitted.
        </p>
      </ToggleSection>

      {/* TypeScript */}
      <ToggleSection title="How strong is TypeScript support?">
        <p className="text-gray-700 mb-3">
          auth-events is written entirely in TypeScript and ships with full
          type definitions.
        </p>
        <p className="text-gray-700">
          This enables predictable payloads, safer refactoring, and excellent
          IDE autocomplete support.
        </p>
      </ToggleSection>

      {/* Production */}
      <ToggleSection title="Is auth-events production-ready?">
        <p className="text-gray-700 mb-3">
          Yes. auth-events is lightweight, dependency-free, and designed with
          production constraints in mind.
        </p>
        <p className="text-gray-700">
          It is suitable for audit logging, monitoring pipelines, compliance
          workflows, and security automation.
        </p>
      </ToggleSection>

      {/* Closing */}
      <div className="mt-12 border-t pt-6">
        <p className="text-gray-600 max-w-3xl">
          If your question is not covered here, refer to the API Reference or
          explore the source code to understand advanced usage patterns.
        </p>
      </div>
    </div>
  );
}
