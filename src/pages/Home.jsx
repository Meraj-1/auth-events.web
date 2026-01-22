// src/pages/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-6">Auth-Events Library</h1>
      <p className="mb-4">
        Auth-Events is a powerful and secure authentication event library for modern web applications. 
        It tracks signup, login, logout, and other sensitive authentication actions with detailed metadata.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Key Features</h2>
      <ul className="list-disc ml-6 mb-4">
        <li>Supports multiple providers: Google, Firebase, Auth0, Custom</li>
        <li>Captures IP, device info, and user agent</li>
        <li>Emits structured events for every authentication action</li>
        <li>Easy integration with frontend and backend</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Why Use Auth-Events?</h2>
      <p className="mb-4">
        Many apps struggle to track and monitor authentication events securely. Auth-Events provides 
        a unified, easy-to-integrate solution for logging, monitoring, and responding to auth actions.
      </p>
    </div>
  );
}
