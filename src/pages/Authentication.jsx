// src/pages/Authentication.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import Alert from "../components/Alert";

export default function Authentication() {
  return (
    <div className="ml-64 p-10 max-w-5xl">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-4">Authentication Methods</h1>
      <p className="text-gray-600 mb-8">
        auth-events is <b>authentication-provider agnostic</b>.  
        It does not replace authentication systems — instead, it observes
        and reacts to authentication activity in a secure, event-driven way.
      </p>

      {/* Supported Providers */}
      <h2 className="text-2xl font-semibold mt-10 mb-2">
        Supported Authentication Providers
      </h2>
      <p className="text-gray-600 mb-4">
        You can emit events from any authentication system you already use.
      </p>

      <ul className="list-disc ml-6 mb-6 text-gray-700 space-y-1">
        <li><b>Google OAuth</b></li>
        <li><b>Firebase Authentication</b></li>
        <li><b>Auth0</b></li>
        <li><b>Custom / Internal authentication</b></li>
      </ul>

      <Alert type="info">
        auth-events works <b>after authentication</b>.  
        Your existing login/signup logic remains unchanged.
      </Alert>

      {/* Signup Event */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Event Example: User Signup
      </h2>
      <p className="text-gray-600 mb-4">
        Emit a <b>signup</b> event immediately after a user is successfully
        registered in your system.
      </p>

      <CodeBlock
        language="javascript"
        code={`authEvent.emit("signup", {
  type: "signup",
  userId: user._id,
  email: user.email,
  provider: "google",
  status: "success",
  metadata: {
    ip: req.ip,
    device: "desktop",
    userAgent: req.headers["user-agent"]
  },
  timestamp: new Date()
});`}
      />

      <Alert type="warning">
        Always validate <b>userId</b> and <b>email</b> before emitting events.
        Never trust raw request data directly.
      </Alert>

      {/* Login Event */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Event Example: User Login
      </h2>
      <p className="text-gray-600 mb-4">
        Login events are useful for session tracking, device monitoring,
        and detecting suspicious behavior.
      </p>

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
        Structured login events help with audit logs, analytics,
        and real-time security alerts.
      </Alert>

      {/* Logout Event */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Event Example: User Logout
      </h2>
      <p className="text-gray-600 mb-4">
        Logout events allow you to track session lifecycles and cleanup
        user-related resources.
      </p>

      <CodeBlock
        language="javascript"
        code={`authEvent.emit("logout", {
  type: "logout",
  userId: user._id,
  sessionId: req.sessionID,
  status: "success",
  timestamp: new Date()
});`}
      />

      {/* Security Best Practices */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Security Best Practices
      </h2>
      <ul className="list-disc ml-6 text-gray-700 space-y-2">
        <li>Emit events only after authentication succeeds or fails</li>
        <li>Never store passwords or sensitive tokens in metadata</li>
        <li>Use metadata only for contextual information</li>
        <li>Log failed login attempts for risk analysis</li>
      </ul>

      {/* Why This Matters */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Why This Approach Works
      </h2>
      <p className="text-gray-600">
        By separating authentication logic from event handling,
        your system becomes easier to maintain, audit, and scale.
        auth-events lets you plug security, analytics, and monitoring
        <b>without touching core auth code</b>.
      </p>
    </div>
  );
}
