"use client"

import { SerializedEditorState } from "lexical"
import { useState } from "react"

import { Editor } from "@/components/blocks/editor-00/editor"
import MarkdownPreview from "@/components/markdown-preview/page"

var initialText = `
---
title: Title
date: ${new Date().toISOString().split("T")[0]}
tags:
categories: writes
---

##### 👋 Hey There!  

Start Here
`

export const initialValue = {
  root: {
    children: [
      {
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: initialText,
            type: "text",
            version: 1,
          },
        ],
        direction: "ltr",
        format: "",
        indent: 0,
        type: "paragraph",
        version: 1,
      },
    ],
    direction: "ltr",
    format: "",
    indent: 0,
    type: "root",
    version: 1,
  },
} as unknown as SerializedEditorState

export default function EditorPage() {
  const [editorState, setEditorState] = useState<SerializedEditorState>(initialValue)
  const [editorText, setEditorText] = useState<string>(initialText)

  return (
    <div className="flex items-center justify-left min-h-screen w-screen bg-gray-900">

      {/* editor from shadcn */}
      <div className="h-screen w-full max-w-[50%] overflow-y-auto border shadow p-5 bg-gray-800">
        <Editor
          editorSerializedState={editorState}
          onSerializedChange={(value) => setEditorState(value)}
          setEditorText = {setEditorText}
        />
      </div>

      {/* markdown preview */}
      <div className="h-screen w-full max-w-[50%] overflow-y-auto border shadow p-6 bg-background">
        <MarkdownPreview content = {editorText}/>
      </div>
    </div>
  )
}
