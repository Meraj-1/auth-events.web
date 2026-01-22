// src/pages/UseCases.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import ToggleSection from "../components/ToggleSection";

export default function UseCases() {
  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-6">Use Cases</h1>

      <h2 className="text-2xl font-semibold mt-6 mb-2">1. Security Monitoring</h2>
      <p className="mb-4">
        Track all login attempts to detect suspicious activity. For example, multiple failed login attempts can trigger alerts.
      </p>

      <ToggleSection title="Example: Detect Failed Logins">
        <CodeBlock
          language="javascript"
          code={`authEvent.on("login", (event) => {
  if (event.status === "failed") {
    console.log("Failed login attempt by:", event.userId);
  }
});`}
        />
      </ToggleSection>

      <h2 className="text-2xl font-semibold mt-6 mb-2">2. Analytics & Metrics</h2>
      <p className="mb-4">
        Measure user engagement and authentication patterns.
      </p>

      <ToggleSection title="Example: Track Signups by Provider">
        <CodeBlock
          language="javascript"
          code={`authEvent.on("signup", (event) => {
  console.log("New signup via:", event.provider);
});`}
        />
      </ToggleSection>

      <h2 className="text-2xl font-semibold mt-6 mb-2">3. Compliance & Auditing</h2>
      <p className="mb-4">
        Keep a record of all auth actions for audit purposes or regulatory compliance.
      </p>
    </div>
  );
}
