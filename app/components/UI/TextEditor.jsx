import { useRef } from "react";

export default function TextEditor({ onTextUpdate }) {
  const editorRef = useRef(null);

  const applyFormat = (tag) => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    if (!editorRef.current.contains(range.commonAncestorContainer)) return;

    const parent = selection.anchorNode && selection.anchorNode.parentElement;

    // UNWRAP if already same tag
    if (parent && parent.tagName === tag.toUpperCase()) {
      const textNode = document.createTextNode(parent.textContent);
      parent.replaceWith(textNode);

      const newRange = document.createRange();
      newRange.setStart(textNode, textNode.length);
      newRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(newRange);

      // update fitty after change
      onTextUpdate();
      setTimeout(onTextUpdate, 30);
      return;
    }

    // WRAP selected text
    const selectedText = range.toString();
    if (!selectedText) return;

    const wrapper = document.createElement(tag);
    // DO NOT add fit-text class to inline tags
    wrapper.textContent = selectedText;

    range.deleteContents();
    range.insertNode(wrapper);

    const newRange = document.createRange();
    newRange.setStartAfter(wrapper);
    newRange.collapse(true);
    selection.removeAllRanges();
    selection.addRange(newRange);

    // update fitty after change
    onTextUpdate();
    setTimeout(onTextUpdate, 30);
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    const selection = window.getSelection();
    if (!selection.rangeCount) return;
    const range = selection.getRangeAt(0);

    const textNode = document.createTextNode(text);
    range.deleteContents();
    range.insertNode(textNode);

    range.setStartAfter(textNode);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);

    onTextUpdate();
    setTimeout(onTextUpdate, 30);
  };

  return (
    <>
      {/* The editable element must NOT have .fit-text.
          It should inherit font-size from the .fit-text wrapper. */}
      <div
        ref={editorRef}
        onPaste={handlePaste}
        contentEditable
        suppressContentEditableWarning
        className="editor outline-none focus:outline-none break-words px-5"
        onInput={() => {
          onTextUpdate();
          setTimeout(onTextUpdate, 20);
        }}
        onKeyUp={() => {
          onTextUpdate();
          setTimeout(onTextUpdate, 20);
        }}
        style={{
          // inherit font size from .fit-text wrapper so editing content scales with fitty
          fontSize: "inherit",
          lineHeight: 1,
          width: "100%",
        }}
      >
        Sample text here
      </div>

      <div className="flex gap-4 text-sm mt-2">
        <button onClick={() => applyFormat("b")}>Bold</button>
        <button onClick={() => applyFormat("u")}>Underline</button>
      </div>
    </>
  );
}
