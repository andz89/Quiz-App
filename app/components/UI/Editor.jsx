"use client";

import React from "react";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";

import { TextNode, ParagraphNode } from "lexical";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { ListNode, ListItemNode } from "@lexical/list";
import { LinkNode } from "@lexical/link";
import ToolbarPlugin from "./ToolbarPlugin";

export default function Editor() {
  const config = {
    namespace: "Editor",
    theme: {
      text: {
        bold: "lexical-bold",
        italic: "lexical-italic",
        underline: "lexical-underline",
      },
      paragraph: "lexical-paragraph",
      quote: "lexical-quote",
    },
    nodes: [
      TextNode,
      ParagraphNode,
      HeadingNode,
      QuoteNode,
      ListNode,
      ListItemNode,
      LinkNode,
    ],
  };

  return (
    <LexicalComposer initialConfig={config}>
      <div className="border rounded bg-white shadow p-4  mx-auto text-left">
        <ToolbarPlugin />
        <RichTextPlugin
          contentEditable={
            <ContentEditable className="editor-input outline-none p-2 min-h-[150px] " />
          }
        />
        <HistoryPlugin />
        <OnChangePlugin onChange={() => {}} />
      </div>
    </LexicalComposer>
  );
}
