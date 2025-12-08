"use client";

import interact from "interactjs";

import { useState, useEffect, useRef } from "react";

import Editor from "./Editor";
export default function Canvas() {
  // 👇 You MUST define config before using it
  const exportHTML = () => {
    const html = editor.getEditorState().read(() => {
      return $generateHtmlFromNodes(editor);
    });
    console.log("HTML OUTPUT:", html);
  };

  useEffect(() => {
    interact(".editable-box").draggable({
      listeners: {
        move(event) {
          const target = event.target;
          const x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx;
          const y = (parseFloat(target.getAttribute("data-y")) || 0) + event.dy;

          target.style.transform = `translate(${x}px, ${y}px)`;
          target.setAttribute("data-x", x);
          target.setAttribute("data-y", y);
        },
      },
    });
  }, []);

  return (
    // <div
    //   className=" mx-auto fit-text border  outline-none focus:outline-none focus-visible:outline-none px-2"
    //   contentEditable
    //   suppressContentEditableWarning
    // >
    //   Edit me
    // </div>

    <Editor />
  );
}
