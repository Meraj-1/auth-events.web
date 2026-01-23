// src/pages/UseCases.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import ToggleSection from "../components/ToggleSection";

export default function UseCases() {
  return (
    <div className="ml-64 p-10 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">Use Cases</h1>

      <p className="mb-6 text-gray-700">
        auth-events is designed to keep authentication logic clean while enabling
        powerful side-effects like security monitoring, analytics, and compliance.
        Below are real-world scenarios where auth-events shines.
      </p>

      {/* SECURITY */}
      <h2 className="text-2xl font-semibold mt-8 mb-2">
        1. Security Monitoring
      </h2>
      <p className="mb-4 text-gray-700">
        Track authentication activity to detect suspicious behavior such as
        repeated failed logins, unusual locations, or unknown devices.
      </p>

      <ToggleSection title="Example: Detect Failed Login Attempts">
        <CodeBlock
          language="javascript"
          code={`authEvents.on("login_failed", async (event) => {
  console.warn("Failed login detected:", {
    userId: event.userId,
    ip: event.ip,
    userAgent: event.userAgent
  });

  // You can trigger alerts or increase risk score here
});`}
        />
      </ToggleSection>

      <ToggleSection title="Example: New Device Detection">
        <CodeBlock
          language="javascript"
          code={`authEvents.on("login", async (event) => {
  if (isNewDevice(event)) {
    await authEvents.emit("new_device_detected", event);
  }
});`}
        />
      </ToggleSection>

      {/* ANALYTICS */}
      <h2 className="text-2xl font-semibold mt-10 mb-2">
        2. Analytics & Metrics
      </h2>
      <p className="mb-4 text-gray-700">
        auth-events helps you understand how users authenticate without polluting
        your auth logic with analytics code.
      </p>

      <ToggleSection title="Example: Track Signups by Provider">
        <CodeBlock
          language="javascript"
          code={`authEvents.on("register", (event) => {
  analytics.track("user_signup", {
    provider: event.provider,
    userId: event.userId
  });
});`}
        />
      </ToggleSection>

      <ToggleSection title="Example: Daily Login Metrics">
        <CodeBlock
          language="javascript"
          code={`authEvents.on("login", () => {
  metrics.increment("daily_logins");
});`}
        />
      </ToggleSection>

      {/* COMPLIANCE */}
      <h2 className="text-2xl font-semibold mt-10 mb-2">
        3. Compliance & Auditing
      </h2>
      <p className="mb-4 text-gray-700">
        For enterprise or regulated systems, maintaining a complete audit trail
        of authentication actions is critical.
      </p>

      <ToggleSection title="Example: Audit Log for Auth Events">
        <CodeBlock
          language="javascript"
          code={`authEvents.on("login", async (event) => {
  await AuditLog.create({
    userId: event.userId,
    action: "LOGIN",
    ip: event.ip,
    userAgent: event.userAgent,
    timestamp: event.timestamp
  });
});`}
        />
      </ToggleSection>

      {/* NOTIFICATIONS */}
      <h2 className="text-2xl font-semibold mt-10 mb-2">
        4. Notifications & Alerts
      </h2>
      <p className="mb-4 text-gray-700">
        Send emails, push notifications, or WhatsApp alerts without touching
        authentication logic.
      </p>

      <ToggleSection title="Example: Login Alert Email">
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

      {/* SUMMARY */}
      <div className="mt-10 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-2">Why This Matters</h2>
        <ul className="list-disc ml-6 text-gray-700">
          <li>No bloated auth controllers</li>
          <li>Security logic stays isolated</li>
          <li>Easy to add or remove behaviors</li>
          <li>Production-ready patterns</li>
        </ul>
      </div>
    </div>
  );
}
