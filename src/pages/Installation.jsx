// src/pages/Installation.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import Alert from "../components/Alert";
import ToggleSection from "../components/ToggleSection";

export default function Installation() {
  return (
    <div className="ml-64 p-10">
      <h1 className="text-3xl font-bold mb-6">Installation</h1>
      <p className="mb-4">Follow these steps to install auth-events library.</p>

      <CodeBlock language="bash" code={`npm install auth-events --save`} />

      <Alert type="warning">
        Make sure you have Node.js = 18 installed.
      </Alert>

      <ToggleSection title="Advanced Installation Options">
        <CodeBlock language="bash" code={`npm install auth-events@latest --save`} />
        <p className="mt-2 text-gray-700">Use this if you want the latest beta features.</p>
      </ToggleSection>
    </div>
  );
}
