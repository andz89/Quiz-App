"use client";
import { useAppStore } from "@/app/store/useStore";
import React, { useEffect, useState } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  FORMAT_TEXT_COMMAND,
  SELECTION_CHANGE_COMMAND,
  $getSelection,
  $isRangeSelection,
  COMMAND_PRIORITY_HIGH,
} from "lexical";

import { $generateHtmlFromNodes } from "@lexical/html";
import { $patchStyleText } from "@lexical/selection";

export default function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();

  const [state, setState] = useState({
    bold: false,
    italic: false,
    underline: false,
  });
  // Zustand functions
  const activeId = useAppStore((s) => s.activeId);
  const setHtmlForId = useAppStore((s) => s.setHtmlForId);
  const injectHtmlToElement = useAppStore((s) => s.injectHtmlToElement);

  // EXPORT HTML & UPDATE DOM
  const exportHTML = () => {
    if (!activeId) {
      alert("No active element selected.");
      return;
    }

    const html = editor.getEditorState().read(() => {
      return $generateHtmlFromNodes(editor);
    });

    // Save HTML in Zustand store
    setHtmlForId(activeId, html);

    // Insert HTML into the element on the slide
    injectHtmlToElement(activeId, html);

    console.log("Saved/Injected HTML for:", activeId, html);
  };

  const updateToolbar = () => {
    editor.getEditorState().read(() => {
      const sel = $getSelection();
      if ($isRangeSelection(sel)) {
        setState({
          bold: sel.hasFormat("bold"),
          italic: sel.hasFormat("italic"),
          underline: sel.hasFormat("underline"),
        });
      }
    });
  };

  useEffect(() => {
    const unregisterSel = editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      () => {
        updateToolbar();
        return false;
      },
      COMMAND_PRIORITY_HIGH
    );

    const unregisterUpdate = editor.registerUpdateListener(() => {
      updateToolbar();
    });

    updateToolbar();

    return () => {
      unregisterSel();
      unregisterUpdate();
    };
  }, [editor]);

  const applyFormat = (format) => {
    editor.update(() => {
      editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
    });
  };

  const applyColor = (color) => {
    editor.update(() => {
      const sel = $getSelection();
      if ($isRangeSelection(sel)) {
        $patchStyleText(sel, { color });
      }
    });
  };

  const align = (type) => {
    editor.update(() => {
      document.execCommand("justify" + type);
    });
  };

  return (
    <div className="flex gap-2 p-2 border-b bg-gray-100 text-sm flex-wrap">
      {/* Bold */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => applyFormat("bold")}
        className={`px-2 py-1 border rounded ${
          state.bold ? "bg-blue-600 text-white" : ""
        }`}
      >
        B
      </button>

      {/* Italic */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => applyFormat("italic")}
        className={`px-2 py-1 border rounded ${
          state.italic ? "bg-blue-600 text-white" : ""
        }`}
      >
        I
      </button>

      {/* Underline */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => applyFormat("underline")}
        className={`px-2 py-1 border rounded ${
          state.underline ? "bg-blue-600 text-white" : ""
        }`}
      >
        U
      </button>

      {/* Align */}
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => align("Left")}
        className="px-2 py-1 border rounded"
      >
        L
      </button>
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => align("Center")}
        className="px-2 py-1 border rounded"
      >
        C
      </button>
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => align("Right")}
        className="px-2 py-1 border rounded"
      >
        R
      </button>

      {/* Text Color */}
      <input
        type="color"
        onChange={(e) => applyColor(e.target.value)}
        className="w-8 h-8 cursor-pointer"
      />
      <button
        onClick={exportHTML}
        className="bg-primary p-2 text-sm text-white shadow-sm rounded"
      >
        Export HTML
      </button>
    </div>
  );
}
