// src/pages/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div className="ml-64 p-10 max-w-5xl">
      {/* HERO */}
      <h1 className="text-4xl font-bold mb-4">
        auth-events
      </h1>
      <p className="text-lg text-gray-600 mb-6">
        A lightweight, event-driven authentication layer for modern web
        applications.
      </p>

      <p className="mb-8">
        <b>auth-events</b> helps you track and react to authentication actions
        like signup, login, logout, password changes, and device activity —
        without polluting your core auth logic.
      </p>

      {/* MENTAL MODEL */}
      <div className="bg-gray-50 border rounded-lg p-6 mb-10">
        <h2 className="text-xl font-semibold mb-3">🧠 Mental Model</h2>
        <p className="mb-2">
          Think of authentication in two clear layers:
        </p>
        <ul className="list-disc ml-6 text-gray-700">
          <li><b>Auth Code</b> → What happened?</li>
          <li><b>Auth Events</b> → What should we do about it?</li>
        </ul>
        <p className="mt-3 text-gray-600">
          auth-events only broadcasts facts. All side-effects live elsewhere.
        </p>
      </div>

      {/* FEATURES */}
      <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
      <ul className="list-disc ml-6 mb-8 text-gray-700">
        <li>Event-driven authentication architecture</li>
        <li>Supports Google, Firebase, Auth0, and custom providers</li>
        <li>Captures IP, device, session, and user-agent metadata</li>
        <li>Clean separation of auth logic and side-effects</li>
        <li>Framework-agnostic (works with Express, Nest, Fastify, etc.)</li>
        <li>Fully typed with TypeScript support</li>
      </ul>

      {/* WHY */}
      <h2 className="text-2xl font-semibold mb-3">Why use auth-events?</h2>
      <p className="mb-4">
        As applications grow, authentication code slowly becomes overloaded
        with logging, analytics, alerts, and security checks.
      </p>

      <p className="mb-6">
        auth-events removes this complexity by letting your auth system
        <b> emit events</b>, while independent listeners handle:
      </p>

      <ul className="list-disc ml-6 mb-10 text-gray-700">
        <li>Audit logging & compliance</li>
        <li>Login alerts (email / WhatsApp)</li>
        <li>Suspicious activity detection</li>
        <li>Device trust & risk scoring</li>
        <li>Analytics & monitoring</li>
      </ul>

      {/* USE CASES */}
      <h2 className="text-2xl font-semibold mb-3">Real-world Use Cases</h2>
      <ul className="list-disc ml-6 mb-10 text-gray-700">
        <li>Detect brute-force or failed login attempts</li>
        <li>Track logins across devices and locations</li>
        <li>Send alerts on new device login</li>
        <li>Maintain audit trails for security teams</li>
        <li>Observe auth behavior without touching auth code again</li>
      </ul>

      {/* WHAT IT IS / IS NOT */}
      <h2 className="text-2xl font-semibold mb-3">What auth-events is (and is not)</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">✅ It is</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>An auth event bus</li>
            <li>A side-effect handler for auth flows</li>
            <li>Lightweight and extensible</li>
          </ul>
        </div>

        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">❌ It is not</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>An authentication framework</li>
            <li>A password or token manager</li>
            <li>A security replacement</li>
          </ul>
        </div>
      </div>

      {/* FOOTER LINE */}
      <p className="text-gray-600">
        auth-events is designed to grow with your application —
        from small projects to production-scale systems.
      </p>
    </div>
  );
}
