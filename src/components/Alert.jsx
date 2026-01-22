// src/components/Alert.jsx
import React from "react";

export default function Alert({ type, children }) {
  let textColor = "text-gray-700";
  if (type === "error") textColor = "text-red-600";
  if (type === "success") textColor = "text-green-600";
  if (type === "warning") textColor = "text-yellow-600";

  return (
    <div className={`p-4 my-4 border-l-4 ${textColor}`}>
      {children}
    </div>
  );
}
