// src/pages/FAQ.jsx
import React from "react";
import ToggleSection from "../components/ToggleSection";

export default function FAQ() {
  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>

      <ToggleSection title="Can I track failed login attempts?">
        Yes, auth-events allows you to listen to login events and detect failed attempts.
      </ToggleSection>

      <ToggleSection title="Which providers are supported?">
        Google, Firebase, Auth0, and custom authentication providers.
      </ToggleSection>

      <ToggleSection title="Can I store custom metadata?">
        Yes, each event allows a `metadata` field where you can add any extra information.
      </ToggleSection>

      <ToggleSection title="Does it support TypeScript?">
        Fully! The library comes with TypeScript types for all events.
      </ToggleSection>
    </div>
  );
}
