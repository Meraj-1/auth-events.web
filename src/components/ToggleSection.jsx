// src/components/ToggleSection.jsx
import React, { useState } from "react";

export default function ToggleSection({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="my-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left font-medium py-2 border-b border-gray-200"
      >
        {title}
      </button>
      {open && <div className="mt-2 pl-4">{children}</div>}
    </div>
  );
}
