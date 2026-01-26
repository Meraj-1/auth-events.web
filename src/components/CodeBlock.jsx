// import React from "react";
// import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// import * as prismStyles from "react-syntax-highlighter/dist/esm/styles/prism";

// export default function CodeBlock({ language, code }) {
//   return (
//     <div className="my-4 rounded border border-gray-200 overflow-auto">
//       <SyntaxHighlighter
//         language={language}
//         style={prismStyles.coy} // ✅ Access via prismStyles object
//         customStyle={{ margin: 0, padding: "1rem" }}
//       >
//         {code}
//       </SyntaxHighlighter>
//     </div>
//   );
// }


import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import * as prismStyles from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock({ language = "javascript", code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative my-4 overflow-hidden rounded-lg border border-gray-800 bg-[#0f172a]">
      
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 text-xs text-gray-400 bg-[#020617] border-b border-gray-800">
        <span className="uppercase tracking-wide">{language}</span>

        <button
          onClick={handleCopy}
          className="hover:text-white transition"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={language}
        style={prismStyles.oneDark}
        customStyle={{
          margin: 0,
          padding: "1rem",
          background: "transparent",
          fontSize: "0.875rem",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

