// src/pages/FAQ.jsx
import React from "react";
import ToggleSection from "../components/ToggleSection";

export default function FAQ() {
  return (
    <div className="ml-64 p-10 max-w-5xl">
      <h1 className="text-3xl font-bold mb-4">Frequently Asked Questions</h1>
      <p className="text-gray-600 mb-10">
        Common questions developers ask while integrating <b>auth-events</b>
        into real-world authentication systems.
      </p>

      <ToggleSection title="What problem does auth-events solve?">
        auth-events separates authentication logic from side effects like
        logging, security checks, analytics, and notifications.
        <br /><br />
        This keeps your auth code clean, readable, and easy to scale.
      </ToggleSection>

      <ToggleSection title="Can I track failed login attempts?">
        Yes. You can emit login events with <b>status: 'failed'</b> and attach
        metadata such as IP address, device, or reason for failure.
        <br /><br />
        This is useful for brute-force detection and account protection.
      </ToggleSection>

      <ToggleSection title="Which authentication providers are supported?">
        auth-events is provider-agnostic. You can use it with:
        <ul className="list-disc ml-6 mt-2 text-gray-700">
          <li>Google OAuth</li>
          <li>Firebase Authentication</li>
          <li>Auth0</li>
          <li>Custom or internal authentication systems</li>
        </ul>
      </ToggleSection>

      <ToggleSection title="Does auth-events replace my auth system?">
        No. auth-events does <b>not</b> handle passwords, tokens, or sessions.
        <br /><br />
        It only reacts to authentication actions that already happened
        in your system.
      </ToggleSection>

      <ToggleSection title="Can I store custom metadata with events?">
        Yes. Every event supports a <b>metadata</b> object where you can attach
        contextual data such as device info, location, risk signals, or flags.
        <br /><br />
        Avoid storing sensitive data like passwords or tokens.
      </ToggleSection>

      <ToggleSection title="Is auth-events suitable for large applications?">
        Absolutely. The event-driven architecture scales well for:
        <ul className="list-disc ml-6 mt-2 text-gray-700">
          <li>Microservices</li>
          <li>Audit logging</li>
          <li>Security monitoring</li>
          <li>Analytics pipelines</li>
        </ul>
      </ToggleSection>

      <ToggleSection title="Does it support TypeScript?">
        Yes. auth-events is written in TypeScript and ships with full
        type definitions for events, payloads, and listeners.
      </ToggleSection>

      <ToggleSection title="Can I add my own custom events?">
        Yes. You are free to define your own event types like
        <b> password_reset</b>, <b>role_updated</b>, or <b>device_verified</b>.
        <br /><br />
        auth-events does not restrict your event model.
      </ToggleSection>

      <ToggleSection title="Is auth-events production-ready?">
        auth-events is lightweight, tested, and designed for real-world usage.
        <br /><br />
        It is already being used for authentication auditing, monitoring,
        and security workflows.
      </ToggleSection>
    </div>
  );
}
