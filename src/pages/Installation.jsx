// src/pages/Installation.jsx
import React from "react";
import CodeBlock from "../components/CodeBlock";
import Alert from "../components/Alert";
import ToggleSection from "../components/ToggleSection";

export default function Installation() {
  return (
    <div className="max-w-4xl space-y-12">

      {/* PAGE TITLE */}
      <section className="content">
        <h1 className="text-3xl font-bold text-white mb-4">
          Installation
        </h1>

        <p className="text-gray-400 content max-w-3xl">
          auth-events is distributed as a lightweight npm package and can be
          installed in any Node.js-based backend or server environment.
        </p>
      </section>

      {/* BASIC INSTALL */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Basic Installation
        </h2>

        <p className="text-gray-300">
          Install auth-events using your package manager of choice.
          The package has no runtime dependencies and installs instantly.
        </p>

        <CodeBlock
          language="bash"
          code={`npm install auth-events`}
        />

        <Alert type="success">
          auth-events adds minimal overhead and does not modify your existing
          authentication logic.
        </Alert>
      </section>

      {/* REQUIREMENTS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Requirements
        </h2>

        <ul className="list-disc ml-6 space-y-2 text-gray-300">
          <li>Node.js version 18 or higher</li>
          <li>Compatible with JavaScript and TypeScript projects</li>
          <li>Works with Express, Fastify, NestJS, and custom servers</li>
          <li>Supports both CommonJS and ES module environments</li>
        </ul>

        <Alert type="warning">
          Older Node.js versions may lack proper ES module and async support.
          Upgrading is recommended for best results.
        </Alert>
      </section>

      {/* TYPESCRIPT */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          TypeScript Support
        </h2>

        <p className="text-gray-300 content">
          auth-events is written in TypeScript and ships with built-in type
          definitions. No additional configuration is required.
        </p>

        <p className="text-gray-400">
          You get full type safety for event names, payloads, and handlers
          out of the box.
        </p>

        <CodeBlock
          language="ts"
          code={`import { AuthEvents } from "auth-events";

const authEvents = new AuthEvents();`}
        />
      </section>

      {/* ADVANCED INSTALL */}
      <ToggleSection title="Advanced Installation Options">
        <div className="space-y-4">
          <p className="text-gray-300">
            To explicitly install the latest published version:
          </p>

          <CodeBlock
            language="bash"
            code={`npm install auth-events@latest`}
          />

          <p className="text-gray-400">
            This is useful when upgrading across environments or locking
            dependency versions in CI pipelines.
          </p>
        </div>
      </ToggleSection>

      {/* MONOREPO */}
      <ToggleSection title="Using auth-events in Monorepos">
        <div className="space-y-4">
          <p className="text-gray-300">
            auth-events works seamlessly in monorepo setups such as Nx,
            Turborepo, and pnpm workspaces.
          </p>

          <CodeBlock
            language="bash"
            code={`pnpm add auth-events`}
          />

          <p className="text-gray-400">
            You can safely share a single instance across services or
            packages if required.
          </p>
        </div>
      </ToggleSection>

      {/* NEXT STEPS */}
      <section className="border-t border-[#1f2937] pt-8 space-y-3">
        <h2 className="text-2xl font-semibold text-white">
          Next Steps
        </h2>

        <p className="text-gray-300">
          After installation, the next step is to create a single global
          <strong className="text-white"> AuthEvents </strong>
          instance and emit events from your authentication flow.
        </p>

        <p className="text-gray-400">
          Continue to the Authentication section to see how events are emitted
          and handled in real-world scenarios.
        </p>
      </section>

    </div>
  );
}
