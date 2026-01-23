import React from "react";
import CodeBlock from "../components/CodeBlock";
import ToggleSection from "../components/ToggleSection";

export default function GettingStarted() {
    return (
        <div className="ml-64 p-10 max-w-4xl">
            <h1 className="text-3xl font-bold mb-4">Getting Started</h1>

            <p className="text-gray-700 mb-6">
                This guide explains how to integrate <b>auth-events</b> into an existing
                application in a clean, scalable, and maintainable way.
            </p>

            {/* Mental Model */}
            <h2 className="text-2xl font-semibold mt-8 mb-2">Mental Model</h2>
            <p className="text-gray-700 mb-4">
                Think of auth-events as a separation layer between authentication logic
                and side-effects.
            </p>

            <CodeBlock
                language="text"
                code={`Auth logic answers: "WHAT happened?"
Auth-events answers: "WHAT should we do about it?"

Login happened      → emit event
Password changed    → emit event
New device detected → emit event

Listeners react independently.`}
            />

            {/* Folder Structure */}
            <h2 className="text-2xl font-semibold mt-10 mb-2">
                Recommended Folder Structure
            </h2>

            <p className="text-gray-700 mb-4">
                Keep auth logic and event reactions separate. This structure scales well
                as your application grows.
            </p>

            <CodeBlock
                language="text"
                code={`src/
├─ auth/
│  ├─ auth.controller.ts      // login, signup, logout
│  ├─ auth.service.ts         // password check, token issue
│
├─ auth-events/
│  ├─ index.ts                // single AuthEvents instance
│  ├─ listeners/
│  │  ├─ audit.listener.ts
│  │  ├─ security.listener.ts
│  │  ├─ analytics.listener.ts
│  │  └─ notification.listener.ts
│
├─ app.ts
└─ server.ts`}
            />

            {/* Step 1 */}
            <h2 className="text-2xl font-semibold mt-10 mb-2">
                Step 1: Create a single AuthEvents instance
            </h2>

            <p className="text-gray-700 mb-4">
                Your application should have only one shared instance of AuthEvents.
                All listeners and emitters use this instance.
            </p>

            <CodeBlock
                language="ts"
                code={`// src/auth-events/index.ts
import { AuthEvents } from "auth-events";

export const authEvents = new AuthEvents();`}
            />

            {/* Step 2 */}
            <h2 className="text-2xl font-semibold mt-10 mb-2">
                Step 2: Emit events inside existing auth code
            </h2>

            <p className="text-gray-700 mb-4">
                Do not move business logic into auth-events. Keep authentication focused
                only on authentication.
            </p>

            <CodeBlock
                language="ts"
                code={`// src/auth/auth.controller.ts
import { authEvents } from "../auth-events";

export const login = async (req, res) => {
  const user = await authService.login(req.body);

  await authEvents.emit("login", {
    userId: user.id,
    ip: req.ip,
    userAgent: req.headers["user-agent"],
    sessionId: req.sessionID
  });

  res.json({ token: user.token });
};`}
            />

            {/* Step 3 */}
            <h2 className="text-2xl font-semibold mt-10 mb-2">
                Step 3: Attach behavior using listeners
            </h2>

            <p className="text-gray-700 mb-4">
                Each listener handles one responsibility. This keeps code modular and
                easy to reason about.
            </p>

            <ToggleSection title="Audit Logging Listener">
                <CodeBlock
                    language="ts"
                    code={`// src/auth-events/listeners/audit.listener.ts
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

            <ToggleSection title="Security Listener">
                <CodeBlock
                    language="ts"
                    code={`// src/auth-events/listeners/security.listener.ts
import { authEvents } from "../index";

authEvents.on("login", async (event) => {
  if (isNewDevice(event)) {
    await authEvents.emit("new_device_detected", event);
  }
});`}
                />
            </ToggleSection>

            <ToggleSection title="Notification Listener">
                <CodeBlock
                    language="ts"
                    code={`// src/auth-events/listeners/notification.listener.ts
import { authEvents } from "../index";

authEvents.on("new_device_detected", async (event) => {
  await sendEmail({
    to: event.userId,
    subject: "New device login detected"
  });
});`}
                />
            </ToggleSection>

            {/* Why This Matters */}
            <h2 className="text-2xl font-semibold mt-10 mb-2">
                Why this approach works
            </h2>

            <ul className="list-disc ml-6 text-gray-700">
                <li>Authentication code stays small and readable</li>
                <li>Side-effects are isolated and testable</li>
                <li>New behavior can be added without touching auth logic</li>
                <li>Suitable for production and large teams</li>
            </ul>
        </div>
    );
}
