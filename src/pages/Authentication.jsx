// src/pages/Authentication.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import Alert from "../components/Alert";

export default function Authentication() {
  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-6">Authentication Methods</h1>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Supported Providers</h2>
      <ul className="list-disc ml-6 mb-4">
        <li>Google</li>
        <li>Firebase</li>
        <li>Auth0</li>
        <li>Custom authentication</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Event Example: Signup</h2>
      <CodeBlock
        language="javascript"
        code={`authEvent.emit("signup", {
  type: "signup",
  userId: user._id,
  email: user.email,
  provider: "google",
  status: "success",
  metadata: {
    ip: "192.168.0.1",
    device: "desktop",
    userAgent: "Chrome 144"
  },
  timestamp: new Date()
});`}
      />

      <Alert type="warning">
        Always validate the `userId` and `email` before emitting events.
      </Alert>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Event Example: Login</h2>
      <CodeBlock
        language="javascript"
        code={`authEvent.emit("login", {
  type: "login",
  userId: user._id,
  sessionId: req.sessionID,
  status: "success",
  metadata: {
    ip: req.ip,
    userAgent: req.headers["user-agent"]
  },
  timestamp: new Date()
});`}
      />

      <Alert type="success">
        Using structured events helps maintain security and traceability of auth actions.
      </Alert>
    </div>
  );
}
