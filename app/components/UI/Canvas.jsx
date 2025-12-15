"use client";
import { useEffect, useState, useRef } from "react";

import { SlideContentDragable } from "./SlideContent";

const SLIDE_WIDTH = 960;
const SLIDE_HEIGHT = 600;

export default function PPTCanvas({ slide, onChange }) {
  const [scale, setScale] = useState(1);
  const [canResize, setCanResize] = useState(true);
  const [active, setActive] = useState({
    isActive: false,
    id: null,
  });

  useEffect(() => {
    const resize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const scaleX = vw / SLIDE_WIDTH;
      const scaleY = vh / SLIDE_HEIGHT;

      setScale(Math.min(scaleX, scaleY) * 0.85);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const visualWidth = SLIDE_WIDTH * scale;
  const visualHeight = SLIDE_HEIGHT * scale;
  return (
    <>
      <div
        onMouseDown={(e) => {
          e.stopPropagation(); // 🔑 critical
          setActive(false);
        }}
        style={{
          width: "100vw",
          padding: "10px",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: visualWidth,
            height: visualHeight,
            background: "#fff",
            position: "relative",
            padding: "0",
          }}
          className="shadow-sm"
        >
          {slide.objects.map((box) => (
            <SlideContentDragable
              key={box.id}
              box={box}
              slide_id={slide.slide_id}
              onActivate={(id) => {
                setActive({ isActive: true, id });
              }}
              activeTextbox={active}
              scale={scale}
              onChange={onChange}
              visualHeight={visualHeight}
              visualWidth={visualWidth}
              SLIDE_WIDTH={SLIDE_WIDTH}
              SLIDE_HEIGHT={SLIDE_HEIGHT}
            />
          ))}
        </div>
      </div>
    </>
  );
}
