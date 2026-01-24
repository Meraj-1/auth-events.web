import React from "react";
import CodeBlock from "../components/CodeBlock";
import ToggleSection from "../components/ToggleSection";

export default function GettingStarted() {
  return (
    <div className="p-10 content max-w-4xl">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-4">Getting Started</h1>
      <p className="text-gray-700 max-w-3xl mb-10">
        This guide walks you through integrating <b>auth-events</b> into an
        existing application without rewriting your authentication logic.
        The goal is clarity, separation of concerns, and long-term maintainability.
      </p>

      {/* Core Idea */}
      <h2 className="text-2xl font-semibold mb-2">Core Idea</h2>
      <p className="text-gray-700 mb-4">
        Authentication systems tend to grow complex over time. Logging,
        notifications, analytics, and security checks slowly creep into login
        and signup flows.
      </p>
      <p className="text-gray-700 mb-6">
        auth-events introduces a simple idea: authentication should describe
        <b> what happened</b>, not <b> what to do next</b>.
      </p>

      <CodeBlock
        language="text"
        code={`Authentication layer:
- Validate credentials
- Create session or token
- Decide success or failure

auth-events layer:
- Observe the outcome
- React independently
- Remain replaceable`}
      />

      {/* Where it fits */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Where auth-events fits in your system
      </h2>
      <p className="text-gray-700 mb-6">
        auth-events runs <b>after</b> authentication decisions are made.
        It does not block requests, handle credentials, or manage sessions.
      </p>

      <CodeBlock
        language="text"
        code={`Request → Auth Logic → Decision
                     ↓
                auth-events
                     ↓
     Logs | Alerts | Metrics | Audits`}
      />

      {/* Project structure */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Project structure that scales
      </h2>
      <p className="text-gray-700 mb-4">
        A clean separation between authentication and event reactions makes
        large codebases easier to evolve.
      </p>

      <CodeBlock
        language="text"
        code={`src/
├─ auth/
│  ├─ controller.ts        // HTTP & auth flow
│  └─ service.ts           // credentials & tokens
│
├─ auth-events/
│  ├─ index.ts             // shared AuthEvents instance
│  └─ listeners/
│     ├─ audit.ts
│     ├─ security.ts
│     ├─ analytics.ts
│     └─ notifications.ts`}
      />

      {/* Step 1 */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Step 1: Initialize auth-events once
      </h2>
      <p className="text-gray-700 mb-4">
        Your application should expose a single shared instance.
        This avoids duplicated listeners and inconsistent behavior.
      </p>

      <CodeBlock
        language="ts"
        code={`// src/auth-events/index.ts
import { AuthEvents } from "auth-events";

export const authEvents = new AuthEvents();`}
      />

      {/* Step 2 */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Step 2: Emit events from existing auth flows
      </h2>
      <p className="text-gray-700 mb-4">
        Do not refactor your authentication logic. Simply emit events after
        meaningful actions occur.
      </p>

      <CodeBlock
        language="ts"
        code={`// src/auth/controller.ts
import { authEvents } from "../auth-events";

export const login = async (req, res) => {
  const user = await authService.login(req.body);

  await authEvents.emit("login", {
    userId: user.id,
    sessionId: req.sessionID,
    ip: req.ip,
    userAgent: req.headers["user-agent"],
    timestamp: new Date()
  });

  res.json({ token: user.token });
};`}
      />

      {/* Step 3 */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Step 3: React using focused listeners
      </h2>
      <p className="text-gray-700 mb-6">
        Each listener should do exactly one thing. This makes behavior
        predictable and easy to change.
      </p>

      <ToggleSection title="Audit logging">
        <CodeBlock
          language="ts"
          code={`import { authEvents } from "../index";

authEvents.on("login", async (event) => {
  await AuditLog.create({
    userId: event.userId,
    action: "LOGIN",
    ip: event.ip,
    userAgent: event.userAgent,
    timestamp: event.timestamp
  });
});`}
        />
      </ToggleSection>

      <ToggleSection title="Security checks">
        <CodeBlock
          language="ts"
          code={`import { authEvents } from "../index";

authEvents.on("login", async (event) => {
  if (isNewDevice(event)) {
    await authEvents.emit("new_device_detected", event);
  }
});`}
        />
      </ToggleSection>

      <ToggleSection title="User notifications">
        <CodeBlock
          language="ts"
          code={`import { authEvents } from "../index";

authEvents.on("new_device_detected", async (event) => {
  await sendEmail({
    to: event.userId,
    subject: "New device login detected"
  });
});`}
        />
      </ToggleSection>

      {/* Principles */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Design principles to follow
      </h2>
      <ul className="list-disc ml-6 text-gray-700 space-y-2">
        <li>Emit events only after a clear auth outcome</li>
        <li>Keep listeners small and single-purpose</li>
        <li>Avoid side-effects inside auth controllers</li>
        <li>Treat events as immutable facts</li>
      </ul>

      {/* Closing */}
      <div className="mt-12 border-t pt-6">
        <p className="text-gray-600 max-w-3xl">
          Once integrated, auth-events becomes an invisible backbone for
          observability, security, and compliance without increasing
          authentication complexity.
        </p>
      </div>
    </div>
  );
}
