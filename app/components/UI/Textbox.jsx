import { React, useState, useEffect, useRef } from "react";
import { Rnd } from "react-rnd";
import { ResizeHandle, DeleteTextboxBtn, LockTextboxBtn } from "./Tools";
import { useSlidesStore } from "../../store/useStore";

const EDGE_THRESHOLD = 10;

const Textbox = ({
  box,
  scale,
  setActiveSlide,
  slide_id,
  handleBoxChange,
  thumbnail,
  type,
  handleDeleteTextbox,
}) => {
  const selectedOptionId = useSlidesStore(
    (s) => s.slidesData.find((sl) => sl.slide_id === slide_id)?.selectedOptionId
  );
  const setSelectedOption = useSlidesStore((s) => s.setSelectedOption);

  const activeObjectId = useSlidesStore((s) => s.activeObjectId);
  const setActiveObject = useSlidesStore((s) => s.setActiveObject);

  const active = activeObjectId === box.id;

  const [canDrag, setCanDrag] = useState(false);

  const textRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const nearLeft = x <= EDGE_THRESHOLD;
    const nearRight = rect.width - x <= EDGE_THRESHOLD;
    const nearTop = y <= EDGE_THRESHOLD;
    const nearBottom = rect.height - y <= EDGE_THRESHOLD;

    const isCorner =
      (nearLeft && nearTop) ||
      (nearRight && nearTop) ||
      (nearLeft && nearBottom) ||
      (nearRight && nearBottom);

    const isEdge =
      (nearLeft || nearRight || nearTop || nearBottom) && !isCorner;

    setCanDrag(isEdge);
  };
  const handlePastePlainText = (e) => {
    e.preventDefault();

    const text =
      e.clipboardData?.getData("text/plain") ||
      window.clipboardData?.getData("Text");

    // Insert plain text at cursor
    document.execCommand("insertText", false, text);
  };

  useEffect(() => {
    if (!textRef.current) return;

    const html = box.text || "&nbsp;";

    // Only hydrate when switching boxes
    if (textRef.current.innerHTML !== html) {
      textRef.current.innerHTML = html;
    }
  }, [box.text]); // 👈 IMPORTANT: NOT box.text
  return (
    <Rnd
      bounds="parent"
      disableDragging={thumbnail ? thumbnail : box.locked || !canDrag}
      position={{ x: box.x * scale, y: box.y * scale }}
      size={{ width: box.width * scale, height: box.height * scale }}
      enableResizing={{
        top: true,
        right: true,
        bottom: true,
        left: true,
        topLeft: true,
        topRight: true,
        bottomLeft: true,
        bottomRight: true,
      }}
      resizeHandleStyles={{
        top: { pointerEvents: "none" },
        bottom: { pointerEvents: "none" },
        left: { pointerEvents: "none" },
        right: { pointerEvents: "none" },
        topLeft: { pointerEvents: "none" },
        topRight: { pointerEvents: "none" },
        bottomLeft: { pointerEvents: "none" },
        bottomRight: { pointerEvents: "none" },
      }}
      resizeHandleComponent={{
        topLeft: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="topLeft"
          />
        ),
        topRight: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="topRight"
          />
        ),
        bottomLeft: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="bottomLeft"
          />
        ),
        bottomRight: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="bottomRight"
          />
        ),

        top: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="top"
          />
        ),
        bottom: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="bottom"
          />
        ),
        left: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="left"
          />
        ),
        right: (
          <ResizeHandle
            thumbnail={thumbnail}
            active={active}
            locked={box.locked}
            direction="right"
          />
        ),
      }}
      onMouseDown={(e) => {
        setActiveSlide(slide_id);
        // e.stopPropagation(); // 🔑 critical

        setActiveObject(box.id);
      }}
      onDragStop={(e, d) => {
        handleBoxChange({
          ...box,
          x: d.x / scale,
          y: d.y / scale,
        });
      }}
      onResizeStop={(e, dir, ref, delta, pos) => {
        handleBoxChange({
          ...box,
          width: ref.offsetWidth / scale, // ✅ FIX
          height: ref.offsetHeight / scale, // ✅ FIX
          x: pos.x / scale,
          y: pos.y / scale,
        });
      }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCanDrag(false)}
        style={{
          width: "100%",
          height: "100%",

          border:
            !thumbnail && active
              ? "1px solid #604cc3"
              : "1px solid transparent",
          boxSizing: "border-box", // ✅ FIX

          position: "absolute",
          display: "flex",
          justifyContent: "top",
          alignItems: "start",
          gap: 10 * scale + "px",
        }}
      >
        {!thumbnail && active && (
          <>
            <LockTextboxBtn
              handleBoxChange={handleBoxChange}
              scale={scale}
              box={box}
            />
            <DeleteTextboxBtn
              handleDeleteTextbox={handleDeleteTextbox}
              scale={scale}
            />
          </>
        )}

        {type === "option" && (
          <input
            type="checkBox"
            name={`slide-options-${slide_id}`}
            checked={selectedOptionId === box.id}
            onChange={() => {
              setSelectedOption(slide_id, box.id);
            }}
            style={{
              position: "absolute",
              top: 10 * scale,
              left: -40 * scale,
              zIndex: 9999,
              width: 25 * scale,
              height: 25 * scale,
              cursor: "pointer",
            }}
          />
        )}

        <div
          ref={textRef}
          onInput={(e) => {
            const html = e.currentTarget.innerHTML;
            handleBoxChange({
              ...box,
              text: html === "" || html === "<br>" ? "&nbsp;" : html,
            });
          }}
          contentEditable={thumbnail ? false : true}
          suppressContentEditableWarning
          onPaste={handlePastePlainText}
          style={{
            width: box.width * scale,
            height: box.height * scale,

            padding: 2 * scale,
            fontSize: box.font * scale + "px",
            outline: "none",
            cursor: thumbnail
              ? "default"
              : !box.locked && canDrag
              ? "move"
              : "text",
            userSelect: box.locked ? "none" : "text",
          }}
        ></div>
      </div>
    </Rnd>
  );
};

export { Textbox };
