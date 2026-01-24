import React from "react";
import CodeBlock from "../components/CodeBlock";
import ToggleSection from "../components/ToggleSection";

export default function GettingStarted() {
  return (
    <div className="content max-w-4xl">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-4">Getting Started</h1>
      <p className="text-gray-700 max-w-3xl mb-10">
        This guide explains how to integrate <b>auth-events</b> into an existing
        application in a production-ready way. The focus is on architecture,
        decision-making, and clean separation between authentication logic and
        side-effects.
      </p>

      {/* Mental Model */}
      <h2 className="text-2xl font-semibold mb-2">Mental Model</h2>
      <p className="text-gray-700 mb-4">
        auth-events is <b>not</b> an authentication library. It does not validate
        credentials, manage sessions, or decide whether a request should succeed.
      </p>
      <p className="text-gray-700 mb-6">
        Its only responsibility is to observe <b>what already happened</b> and
        allow independent parts of your system to react.
      </p>

      <CodeBlock
        language="text"
        code={`Authentication layer:
- Validate credentials
- Create session or token
- Decide success or failure

auth-events layer:
- Observe confirmed outcomes
- Trigger reactions
- Stay replaceable`}
      />

      {/* Where it fits */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Where auth-events fits in your system
      </h2>
      <p className="text-gray-700 mb-6">
        auth-events always runs <b>after</b> a decision has been made. It never
        blocks requests and never changes the result of authentication or CRUD
        operations.
      </p>

      <CodeBlock
        language="text"
        code={`Request → Controller → Service → Decision
                                ↓
                           auth-events
                                ↓
               Logs | Alerts | Emails | Metrics | Audits`}
      />

      {/* Project Structure */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Recommended project structure
      </h2>
      <p className="text-gray-700 mb-4">
        This structure scales well for authentication and CRUD-heavy systems.
        Controllers remain clean while side-effects stay isolated.
      </p>

      <CodeBlock
        language="text"
        code={`src/
├─ auth/
│  ├─ auth.controller.ts     // login, signup, logout
│  └─ auth.service.ts        // credentials, tokens
│
├─ users/
│  ├─ user.controller.ts    // CRUD endpoints
│  └─ user.service.ts
│
├─ auth-events/
│  ├─ index.ts               // single shared instance
│  └─ listeners/
│     ├─ audit.listener.ts
│     ├─ security.listener.ts
│     ├─ notification.listener.ts
│     └─ analytics.listener.ts`}
      />

      {/* Step 1 */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Step 1: Initialize auth-events once
      </h2>
      <p className="text-gray-700 mb-4">
        Your application must expose exactly one shared instance of auth-events.
        This prevents duplicated listeners and unpredictable behavior.
      </p>

      <CodeBlock
        language="ts"
        code={`// src/auth-events/index.ts
import { AuthEvents } from "auth-events";

export const authEvents = new AuthEvents();`}
      />

      {/* Step 2 */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Step 2: Emit events after login succeeds
      </h2>
      <p className="text-gray-700 mb-4">
        Do not refactor your authentication logic. Emit events only after the
        login decision is already successful.
      </p>

      <CodeBlock
        language="ts"
        code={`// src/auth/auth.controller.ts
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
        Each listener must do exactly one thing. This keeps behavior predictable
        and easy to change.
      </p>

      <ToggleSection title="Audit logging listener">
        <CodeBlock
          language="ts"
          code={`// auth-events/listeners/audit.listener.ts
import { authEvents } from "../index";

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

      <ToggleSection title="Security listener">
        <CodeBlock
          language="ts"
          code={`// auth-events/listeners/security.listener.ts
import { authEvents } from "../index";

authEvents.on("login", async (event) => {
  if (isNewDevice(event)) {
    await authEvents.emit("new_device_detected", event);
  }
});`}
        />
      </ToggleSection>

      <ToggleSection title="Notification listener">
        <CodeBlock
          language="ts"
          code={`// auth-events/listeners/notification.listener.ts
import { authEvents } from "../index";

authEvents.on("new_device_detected", async (event) => {
  await sendEmail({
    to: event.userId,
    subject: "New device login detected"
  });
});`}
        />
      </ToggleSection>

      {/* CRUD */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Using auth-events in CRUD operations
      </h2>
      <p className="text-gray-700 mb-4">
        auth-events works the same way for CRUD. Emit events only after the
        operation is successful.
      </p>

      <CodeBlock
        language="ts"
        code={`// src/users/user.controller.ts
import { authEvents } from "../auth-events";

export const createUser = async (req, res) => {
  const user = await userService.create(req.body);

  await authEvents.emit("user_created", {
    userId: user.id,
    createdBy: req.admin.id,
    timestamp: new Date()
  });

  res.json(user);
};`}
      />

      {/* Principles */}
      <h2 className="text-2xl font-semibold mt-12 mb-2">
        Design principles to follow
      </h2>
      <ul className="list-disc ml-6 text-gray-700 space-y-2">
        <li>Controllers make decisions, events describe outcomes</li>
        <li>Emit events only after success</li>
        <li>Listeners must be small and single-purpose</li>
        <li>Side-effects never belong in controllers</li>
        <li>Events represent immutable facts</li>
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
