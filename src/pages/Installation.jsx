// src/pages/Installation.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import Alert from "../components/Alert";
import ToggleSection from "../components/ToggleSection";

export default function Installation() {
  return (
    <div className="ml-64 p-10 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">Installation</h1>

      <p className="mb-6 text-gray-700">
        auth-events is distributed as a lightweight npm package and can be
        installed in any Node.js or JavaScript-based backend project.
      </p>

      {/* BASIC INSTALL */}
      <h2 className="text-2xl font-semibold mb-2">Basic Installation</h2>
      <p className="mb-3 text-gray-700">
        Install auth-events using npm:
      </p>

      <CodeBlock
        language="bash"
        code={`npm install auth-events`}
      />

      <Alert type="success">
        auth-events has zero runtime dependencies and adds minimal overhead.
      </Alert>

      {/* REQUIREMENTS */}
      <h2 className="text-2xl font-semibold mt-8 mb-2">Requirements</h2>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>Node.js version 18 or higher</li>
        <li>Works with JavaScript and TypeScript</li>
        <li>Compatible with Express, Fastify, NestJS, and custom servers</li>
      </ul>

      <Alert type="warning">
        If you are using an older Node.js version, please upgrade to ensure
        full ES module and async support.
      </Alert>

      {/* TYPESCRIPT */}
      <h2 className="text-2xl font-semibold mt-8 mb-2">TypeScript Support</h2>
      <p className="mb-4 text-gray-700">
        auth-events ships with built-in TypeScript definitions. No additional
        setup is required.
      </p>

      <CodeBlock
        language="ts"
        code={`import { AuthEvents } from "auth-events";

const authEvents = new AuthEvents();`}
      />

      {/* ADVANCED */}
      <ToggleSection title="Advanced Installation Options">
        <p className="mb-3 text-gray-700">
          Install the latest published version explicitly:
        </p>

        <CodeBlock
          language="bash"
          code={`npm install auth-events@latest`}
        />

        <p className="mt-3 text-gray-600">
          Useful when upgrading or ensuring consistency across environments.
        </p>
      </ToggleSection>

      {/* MONOREPO */}
      <ToggleSection title="Using with Monorepos or Turborepo">
        <p className="mb-3 text-gray-700">
          auth-events works seamlessly inside monorepos (Nx, Turborepo, pnpm).
        </p>

        <CodeBlock
          language="bash"
          code={`pnpm add auth-events`}
        />
      </ToggleSection>

      {/* NEXT STEP */}
      <div className="mt-10 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-2">Next Steps</h2>
        <p className="text-gray-700">
          Once installed, proceed to create a single global AuthEvents instance
          and start emitting events from your authentication flow.
        </p>
      </div>
    </div>
  );
}
