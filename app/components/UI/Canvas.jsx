"use client";
import { useEffect, useState, useRef } from "react";

import { SlideContentDragable } from "./SlideContent";

const SLIDE_WIDTH = 960;
const SLIDE_HEIGHT = 600;

export default function PPTCanvas({ slide, onChange }) {
  const [scale, setScale] = useState(1);

  const [active, setActive] = useState({
    isActive: false,
    id: null,
  });

  useEffect(() => {
    let margin = 20;
    const resize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const scaleX = vw / SLIDE_WIDTH;
      const scaleY = vh / SLIDE_HEIGHT;

      setScale(Math.min(scaleX, scaleY) * 0.8);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <>
      <div
        onMouseDown={(e) => {
          e.stopPropagation(); // 🔑 critical
          setActive(false);
        }}
        style={{
          width: "100vw",
          height: "100vh",
          background: "#1f2937",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: SLIDE_WIDTH,
            height: SLIDE_HEIGHT,
            background: "#fff",
            position: "relative",
            transform: `scale(${scale})`,
            transformOrigin: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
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
            />
          ))}
          {/* <SlideContentDragable
            box={box}
            onActivate={() => setActive(true)}
            activeTextbox={active}
            scale={scale}
            onChange={onChange}
          /> */}
        </div>
      </div>
    </>
  );
}
