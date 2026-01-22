import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import * as prismStyles from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock({ language, code }) {
  return (
    <div className="my-4 rounded border border-gray-200 overflow-auto">
      <SyntaxHighlighter
        language={language}
        style={prismStyles.coy} // ✅ Access via prismStyles object
        customStyle={{ margin: 0, padding: "1rem" }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
