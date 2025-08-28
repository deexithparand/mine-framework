"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

export default function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(`# Hello Markdown ✨\n-------------\n#### **fefe**`);

  return (
    <div className="flex h-screen">
      {/* Editor */}
      {/* <textarea
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
        className="w-1/2 p-4 border-r outline-none"
      /> */}

      {/* Live Preview */}
      <div className="w-1/2 p-4 prose dark:prose-invert max-w-none overflow-y-auto">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
}
