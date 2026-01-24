// src/pages/Authentication.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import Alert from "../components/Alert";

export default function Authentication() {
  return (
    <div className="max-w-5xl content space-y-12">

      {/* PAGE INTRO */}
      <section>
        <h1 className="text-3xl font-bold text-white mb-4">
          Authentication Integration
        </h1>

        <p className="text-gray-400 max-w-4xl">
          auth-events is authentication-provider agnostic. It does not handle
          login, signup, or credential validation. Instead, it observes
          authentication outcomes and emits structured events that other
          systems can react to.
        </p>
      </section>

      {/* MENTAL MODEL */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          How auth-events Fits Into Authentication
        </h2>

        <p className="text-gray-300">
          Authentication in most applications already works correctly.
          Problems arise when logging, alerts, analytics, and security checks
          get mixed into the same code.
        </p>

        <p className="text-gray-400">
          auth-events introduces a clean separation:
        </p>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Your authentication system decides what happened</li>
          <li>auth-events broadcasts that fact as an event</li>
          <li>Independent listeners decide what to do next</li>
        </ul>

        <Alert type="info">
          auth-events runs after authentication logic completes.
          Your existing login and signup code remains unchanged.
        </Alert>
      </section>

      {/* SUPPORTED PROVIDERS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Supported Authentication Providers
        </h2>

        <p className="text-gray-300">
          You can emit events from any authentication provider or custom
          implementation, including:
        </p>

        <ul className="list-disc ml-6 space-y-1 text-gray-300">
          <li>Google OAuth</li>
          <li>Firebase Authentication</li>
          <li>Auth0</li>
          <li>Internal or custom authentication systems</li>
        </ul>
      </section>

      {/* SIGNUP EVENT */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Example: User Signup Event
        </h2>

        <p className="text-gray-300">
          Emit a signup event immediately after a user is successfully
          created in your system.
        </p>

        <CodeBlock
          language="javascript"
          code={`authEvents.emit("signup", {
  type: "signup",
  userId: user.id,
  provider: "google",
  status: "success",
  metadata: {
    ip: req.ip,
    userAgent: req.headers["user-agent"]
  },
  timestamp: new Date()
});`}
        />

        <Alert type="warning">
          Validate user identity before emitting events.
          Do not trust raw request data or unverified payloads.
        </Alert>
      </section>

      {/* LOGIN EVENT */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Example: User Login Event
        </h2>

        <p className="text-gray-300">
          Login events are useful for tracking sessions, monitoring devices,
          and detecting unusual access patterns.
        </p>

        <CodeBlock
          language="javascript"
          code={`authEvents.emit("login", {
  type: "login",
  userId: user.id,
  sessionId: session.id,
  status: "success",
  metadata: {
    ip: req.ip,
    userAgent: req.headers["user-agent"]
  },
  timestamp: new Date()
});`}
        />

        <Alert type="success">
          Structured login events enable audit logs, security alerts,
          and real-time monitoring without touching auth logic.
        </Alert>
      </section>

      {/* LOGOUT EVENT */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Example: User Logout Event
        </h2>

        <p className="text-gray-300">
          Logout events help track session lifecycles and ensure proper
          cleanup of user-related resources.
        </p>

        <CodeBlock
          language="javascript"
          code={`authEvents.emit("logout", {
  type: "logout",
  userId: user.id,
  sessionId: session.id,
  status: "success",
  timestamp: new Date()
});`}
        />
      </section>

      {/* FAILURE EVENTS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Handling Failed Authentication
        </h2>

        <p className="text-gray-300">
          auth-events can also emit events for failed authentication attempts.
          These are critical for security monitoring and risk analysis.
        </p>

        <CodeBlock
          language="javascript"
          code={`authEvents.emit("login_failed", {
  type: "login_failed",
  identifier: email,
  reason: "invalid_password",
  metadata: {
    ip: req.ip,
    userAgent: req.headers["user-agent"]
  },
  timestamp: new Date()
});`}
        />
      </section>

      {/* SECURITY PRACTICES */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Security Best Practices
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Emit events only after authentication completes</li>
          <li>Never include passwords, tokens, or secrets in metadata</li>
          <li>Use metadata strictly for contextual information</li>
          <li>Log failed attempts separately from successful logins</li>
        </ul>
      </section>

      {/* WHY IT MATTERS */}
      <section className="border-t border-[#1f2937] pt-8 space-y-3">
        <h2 className="text-2xl font-semibold text-white">
          Why This Architecture Scales
        </h2>

        <p className="text-gray-300">
          By separating authentication decisions from side effects,
          your system becomes easier to reason about, audit, and extend.
        </p>

        <p className="text-gray-400">
          auth-events allows security, analytics, and monitoring to evolve
          independently — without reworking your authentication core.
        </p>
      </section>

    </div>
  );
}
