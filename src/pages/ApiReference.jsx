// src/pages/APIReference.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";

export default function ApiReference() {
  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-6">API Reference</h1>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Event Structure</h2>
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

      <h2 className="text-2xl font-semibold mt-6 mb-2">Methods</h2>
      <ul className="list-disc ml-6 mb-4">
        <li><b>emit(eventType, payload)</b> - Send an auth event</li>
        <li><b>on(eventType, callback)</b> - Listen to auth events</li>
        <li><b>off(eventType, callback)</b> - Remove listener</li>
      </ul>
    </div>
  );
}
