import { React, useState, useEffect, useRef } from "react";
import { Rnd } from "react-rnd";

const EDGE_THRESHOLD = 10;

const SlideContentDragable = ({
  box,
  scale,
  activeTextbox,
  onActivate,
  slide_id,
  onChange,
}) => {
  const active = activeTextbox.isActive && activeTextbox.id === box.id;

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
  useEffect(() => {
    if (!textRef.current) return;

    const html = box.text || "&nbsp;";

    // Only hydrate when switching boxes
    if (textRef.current.innerHTML !== html) {
      textRef.current.innerHTML = html;
    }
  }, []); // 👈 IMPORTANT: NOT box.text
  return (
    <Rnd
      bounds="parent"
      disableDragging={box.locked || !canDrag}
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
            active={active}
            locked={box.locked}
            direction="topLeft"
          />
        ),
        topRight: (
          <ResizeHandle
            active={active}
            locked={box.locked}
            direction="topRight"
          />
        ),
        bottomLeft: (
          <ResizeHandle
            active={active}
            locked={box.locked}
            direction="bottomLeft"
          />
        ),
        bottomRight: (
          <ResizeHandle
            active={active}
            locked={box.locked}
            direction="bottomRight"
          />
        ),

        top: (
          <ResizeHandle active={active} locked={box.locked} direction="top" />
        ),
        bottom: (
          <ResizeHandle
            active={active}
            locked={box.locked}
            direction="bottom"
          />
        ),
        left: (
          <ResizeHandle active={active} locked={box.locked} direction="left" />
        ),
        right: (
          <ResizeHandle active={active} locked={box.locked} direction="right" />
        ),
      }}
      onMouseDown={(e) => {
        e.stopPropagation(); // 🔑 critical
        onActivate(box.id);
      }}
      onDragStop={(e, d) => {
        onChange({
          ...box,
          x: d.x / scale,
          y: d.y / scale,
          slide_id: slide_id,
        });
      }}
      onResizeStop={(e, dir, ref, delta, pos) => {
        onChange({
          ...box,
          width: ref.offsetWidth / scale, // ✅ FIX
          height: ref.offsetHeight / scale, // ✅ FIX
          x: pos.x / scale,
          y: pos.y / scale,
          slide_id: slide_id,
        });
      }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCanDrag(false)}
        style={{
          width: "100%",
          height: "100%",

          border: active ? "1px solid #604cc3" : "1px solid transparent",
          boxSizing: "border-box", // ✅ FIX
          background: "#fff",
          position: "absolute",
        }}
      >
        {active && (
          <button
            className="no-select"
            contentEditable={false}
            onClick={(e) => {
              e.stopPropagation();

              const nextLocked = !box.locked;

              onChange({
                ...box,
                locked: nextLocked,
                slide_id: slide_id, // ✅ correct value
              });
            }}
            style={{
              position: "absolute",
              top: 4,
              right: -40,
              zIndex: 9999, // 🔑 important
              fontSize: box.font * scale + "px",
              padding: "2px 6px",
              background: "#604cc3",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {box.locked ? "🔒" : "🔓"}
          </button>
        )}

        <div
          ref={textRef}
          onInput={(e) => {
            const html = e.currentTarget.innerHTML;
            onChange({
              ...box,
              text: html === "" || html === "<br>" ? "&nbsp;" : html,
              slide_id: slide_id,
            });
          }}
          contentEditable={true}
          suppressContentEditableWarning
          style={{
            padding: 12 * scale,
            fontSize: box.font * scale + "px",
            outline: "none",
            cursor: !box.locked && canDrag ? "move" : "text",
            userSelect: box.locked ? "none" : "text",
          }}
        ></div>
      </div>
    </Rnd>
  );
};
const ResizeHandle = ({ direction, active, locked }) => {
  const HANDLE_SIZE = 9;
  const BORDER_SIZE = 1;
  const OFFSET = HANDLE_SIZE / 2 + BORDER_SIZE;
  const addCornerValue = 12;
  const addMiddleValue = 7;
  const base = {
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    background: "#fff",
    border: "1px solid #604cc3",
    // borderRadius: "50%",
    position: "absolute",
    zIndex: 20,
    pointerEvents: "auto", // ⭐ IMPORTANT
  };

  const positions = {
    topLeft: {
      top: -OFFSET + addCornerValue,
      left: -OFFSET + addCornerValue,
      cursor: "nwse-resize",
    },
    topRight: {
      top: -OFFSET + addCornerValue,
      right: -OFFSET + addCornerValue,
      cursor: "nesw-resize",
    },
    bottomLeft: {
      bottom: -OFFSET + addCornerValue,
      left: -OFFSET + addCornerValue,
      cursor: "nesw-resize",
    },
    bottomRight: {
      bottom: -OFFSET + addCornerValue,
      right: -OFFSET + addCornerValue,
      cursor: "nwse-resize",
    },

    top: {
      top: -OFFSET + addMiddleValue,
      left: "50%",
      transform: "translateX(-50%)",
      cursor: "ns-resize",
    },
    bottom: {
      bottom: -OFFSET + addMiddleValue,
      left: "50%",
      transform: "translateX(-50%)",
      cursor: "ns-resize",
    },
    left: {
      left: -OFFSET + addMiddleValue,
      top: "50%",
      transform: "translateY(-50%)",
      cursor: "ew-resize",
    },
    right: {
      right: -OFFSET + addMiddleValue,
      top: "50%",
      transform: "translateY(-50%)",
      cursor: "ew-resize",
    },
  };

  return (
    <>
      {active && !locked && (
        <div style={{ ...base, ...positions[direction] }} />
      )}
    </>
  );
};

export { SlideContentDragable };
