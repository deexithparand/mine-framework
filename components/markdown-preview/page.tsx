"use client";

import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

type MarkdownPreviewProps = {
  content: string; // ✅ renamed to match your prop
};

export default function MarkdownEditor({ content }: MarkdownPreviewProps) {
  return (
    <div className="flex h-screen">
      {/* Live Preview */}
      <div className="w-1/2 p-4 prose dark:prose-invert max-w-none overflow-y-auto">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
