// src/pages/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div className="max-w-5xl space-y-12">

      {/* HERO */}
      <section className="content">
        <h1 className="text-4xl font-bold text-white mb-4">
          auth-events
        </h1>

        <p className="text-lg content  text-gray-400 max-w-3xl">
          A lightweight, event-driven authentication event layer that helps you
          observe, track, and react to authentication activity without coupling
          side-effects to your core auth logic.
        </p>
      </section>

      {/* OVERVIEW */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Overview
        </h2>

        <p className="text-gray-300">
          In most applications, authentication logic slowly becomes polluted with
          logging, analytics, alerts, and security checks.
        </p>

        <p className="text-gray-300">
          <strong className="text-white">auth-events</strong> solves this problem
          by acting as a dedicated authentication event bus. Your authentication
          system emits events, and independent listeners react to them.
        </p>

        <p className="text-gray-400">
          This keeps authentication simple, observable, and easy to extend over time.
        </p>
      </section>

      {/* MENTAL MODEL */}
      <section className="border border-[#1f2937] rounded-xl bg-[#0b0f1a] p-6">
        <h2 className="text-xl font-semibold text-white mb-4">
          Mental Model
        </h2>

        <p className="text-gray-300 mb-4">
          Think about authentication as two separate responsibilities:
        </p>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>
            <strong className="text-white">Authentication Logic</strong> —
            verifying credentials and issuing sessions or tokens.
          </li>
          <li>
            <strong className="text-white">Authentication Events</strong> —
            observing what happened and reacting to it.
          </li>
        </ul>

        <p className="mt-4 text-gray-400">
          auth-events focuses only on broadcasting facts. It does not perform
          side-effects by itself.
        </p>
      </section>

      {/* FEATURES */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Key Features
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Event-driven architecture for authentication flows</li>
          <li>Clean separation between auth logic and side-effects</li>
          <li>Captures metadata like user ID, session ID, IP, and user agent</li>
          <li>Supports custom and third-party auth providers</li>
          <li>Framework-agnostic and backend friendly</li>
          <li>Fully typed with TypeScript support</li>
        </ul>
      </section>

      {/* WHY */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Why use auth-events?
        </h2>

        <p className="text-gray-300">
          As applications scale, authentication becomes a central point for
          security monitoring, compliance, analytics, and alerts.
        </p>

        <p className="text-gray-300">
          Instead of adding more logic inside your authentication code,
          auth-events lets you emit structured events and handle concerns like:
        </p>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Audit logging and compliance tracking</li>
          <li>Login alerts via email or messaging services</li>
          <li>Suspicious or unusual authentication behavior detection</li>
          <li>Device and session monitoring</li>
          <li>Security analytics and reporting</li>
        </ul>
      </section>

      {/* USE CASES */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Common Use Cases
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Detect repeated failed login attempts</li>
          <li>Track logins across devices and locations</li>
          <li>Notify users about new device logins</li>
          <li>Maintain authentication audit trails</li>
          <li>Observe auth behavior without modifying auth code</li>
        </ul>
      </section>

      {/* WHAT IT IS / IS NOT */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-[#1f2937] rounded-xl p-6 bg-[#0b0f1a]">
          <h3 className="font-semibold text-white mb-3">
            What auth-events is
          </h3>

          <ul className="list-disc ml-6 space-y-2 text-gray-300">
            <li>An authentication event dispatcher</li>
            <li>A tool for handling auth side-effects</li>
            <li>Lightweight, extensible, and focused</li>
          </ul>
        </div>

        <div className="border border-[#1f2937] rounded-xl p-6 bg-[#0b0f1a]">
          <h3 className="font-semibold text-white mb-3">
            What auth-events is not
          </h3>

          <ul className="list-disc ml-6 space-y-2 text-gray-300">
            <li>An authentication framework</li>
            <li>A session or token manager</li>
            <li>A replacement for security best practices</li>
          </ul>
        </div>
      </section>

      {/* CLOSING */}
      <section>
        <p className="text-gray-400 max-w-3xl">
          auth-events is designed to grow with your application, allowing you
          to add observability and security features without increasing
          complexity in your authentication code.
        </p>
      </section>

    </div>
  );
}
