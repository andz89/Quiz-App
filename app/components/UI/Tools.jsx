import React from "react";

const applyFormat = (tag) => {
  const sel = window.getSelection();
  if (!sel.rangeCount) return;
  const range = sel.getRangeAt(0);

  if (sel.isCollapsed) return;
  const nodes = range.cloneContents().childNodes;
  let shouldRemove = true;
  nodes.forEach((n) => {
    if (n.nodeType === 3) shouldRemove = false;
    if (n.nodeType === 1 && n.tagName !== tag.toUpperCase())
      shouldRemove = false;
  });
  if (shouldRemove) {
    document.execCommand(
      tag === "b" ? "bold" : tag === "i" ? "italic" : "underline"
    );
    return;
  }
  document.execCommand(
    tag === "b" ? "bold" : tag === "i" ? "italic" : "underline"
  );
};
export default applyFormat;
