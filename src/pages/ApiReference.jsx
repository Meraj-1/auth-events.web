// src/pages/APIReference.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";

export default function ApiReference() {
  return (
    <div className="ml-64 p-10 max-w-5xl">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-4">API Reference</h1>
      <p className="text-gray-600 mb-8">
        This section documents the core API of <b>auth-events</b>.  
        It explains how authentication events are structured, emitted, and
        consumed in a clean, event-driven way.
      </p>

      {/* Event Structure */}
      <h2 className="text-2xl font-semibold mt-10 mb-2">Event Structure</h2>
      <p className="text-gray-600 mb-4">
        Every authentication action (login, signup, logout, etc.) is represented
        as an <b>event object</b>. This object carries all relevant context about
        what happened, who triggered it, and when.
      </p>

      <CodeBlock
        language="javascript"
        code={`{
  type: "signup" | "login" | "logout",
  userId: string,
  sessionId?: string,
  ip?: string,
  userAgent?: string,
  provider?: "google" | "firebase" | "auth0" | "custom",
  email?: string,
  roles?: string[],
  status?: "success" | "failed",
  metadata?: Record<string, any>,
  timestamp: Date
}`}
      />

      {/* Field Explanation */}
      <h3 className="text-xl font-semibold mt-6 mb-2">Field Explanation</h3>
      <ul className="list-disc ml-6 text-gray-700 space-y-2">
        <li><b>type</b> – The authentication action that occurred.</li>
        <li><b>userId</b> – Unique identifier of the user.</li>
        <li><b>sessionId</b> – Session identifier (useful for logout & tracking).</li>
        <li><b>ip</b> – IP address from where the request was made.</li>
        <li><b>userAgent</b> – Browser or device information.</li>
        <li><b>provider</b> – Authentication provider used.</li>
        <li><b>status</b> – Whether the action succeeded or failed.</li>
        <li><b>metadata</b> – Custom data for advanced use cases.</li>
        <li><b>timestamp</b> – Exact time when the event occurred.</li>
      </ul>

      {/* Core Methods */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">Core Methods</h2>
      <p className="text-gray-600 mb-4">
        <b>auth-events</b> exposes a minimal but powerful API inspired by
        Node.js EventEmitter.
      </p>

      <ul className="list-disc ml-6 mb-6 text-gray-700 space-y-2">
        <li>
          <b>emit(eventType, payload)</b> –  
          Emits an authentication event with the provided payload.
        </li>
        <li>
          <b>on(eventType, callback)</b> –  
          Subscribes to an event and runs the callback when it occurs.
        </li>
        <li>
          <b>off(eventType, callback)</b> –  
          Removes an existing event listener.
        </li>
      </ul>

      {/* Usage Example */}
      <h2 className="text-2xl font-semibold mt-10 mb-2">Basic Usage Example</h2>
      <p className="text-gray-600 mb-4">
        Below is a simple example showing how to emit and listen to a login event.
      </p>

      <CodeBlock
        language="javascript"
        code={`import { authEvents } from "auth-events";

// Listen to login events
authEvents.on("login", (event) => {
  console.log("User logged in:", event.userId);
});

// Emit a login event
authEvents.emit("login", {
  userId: "123",
  email: "user@example.com",
  ip: "192.168.1.1",
  status: "success",
  timestamp: new Date(),
});`}
      />

      {/* Why This Matters */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">Why Use auth-events?</h2>
      <ul className="list-disc ml-6 text-gray-700 space-y-2">
        <li>Keeps authentication logic <b>decoupled</b> from business logic</li>
        <li>Makes security monitoring and auditing easier</li>
        <li>Scales well for analytics, alerts, and risk detection</li>
        <li>Cleaner code compared to tightly coupled middleware logic</li>
      </ul>

      {/* Final Note */}
      <p className="text-gray-600 mt-8">
        auth-events is designed to be lightweight, flexible, and production-ready.
        You can start simple and extend it as your security needs grow.
      </p>
    </div>
  );
}
