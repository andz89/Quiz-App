"use client";
import { useEffect, useState, useRef } from "react";
import Canvas from "./Canvas";
import { loadBoxes, saveBoxes, loadAllSlides } from "../lib/db.js";
import applyFormat from "./Tools";

const Slider = () => {
  const [isLoading, setIsLoading] = useState(true);

  const [slidesData, setSlidesData] = useState([]);

  const handleBoxChange = (updatedBox) => {
    setSlidesData((prev) =>
      prev.map((slide) => {
        if (slide.slide_id !== updatedBox.slide_id) {
          return slide;
        }

        return {
          ...slide,
          objects: slide.objects.map((b) =>
            b.id === updatedBox.id ? updatedBox : b
          ),
        };
      })
    );
  };

  const handleSaveData = () => {
    console.log(slidesData);
  };

  useEffect(() => {
    loadAllSlides().then((data) => {
      setSlidesData(data);
    });
  }, []);

  return (
    <div className="bg-gray-100 h-screen ">
      <div
        className="fixed top-0 left-0 z-50 w-full bg-white border-b border-gray-200 px-3 py-2
                grid grid-cols-3 items-center shadow-sm no-select  "
      >
        {/* Left */}
        <div className="flex gap-1">
          <button
            className="px-3 py-1 text-sm font-medium text-gray-700 rounded
                       hover:bg-gray-100 active:bg-gray-200"
          >
            File
          </button>
          <button
            className="px-3 py-1 text-sm font-medium text-gray-700 rounded
                       hover:bg-gray-100 active:bg-gray-200"
          >
            Options
          </button>
        </div>

        {/* Center */}
        <div className="flex justify-center gap-1">
          <button
            onClick={() => applyFormat("b")}
            className="px-2 py-1 rounded text-sm font-medium text-gray-700
                       hover:bg-gray-100 active:bg-gray-200 border"
          >
            B
          </button>
          <button
            onClick={() => applyFormat("i")}
            className="px-2 py-1 rounded text-sm italic font-medium text-gray-700
                       hover:bg-gray-100 active:bg-gray-200 border"
          >
            I
          </button>
          <button
            onClick={() => applyFormat("u")}
            className="px-2 py-1 rounded text-sm italic font-medium text-gray-700
                       hover:bg-gray-100 active:bg-gray-200 border"
          >
            U
          </button>
        </div>

        {/* Right */}
        <div className="flex justify-end">
          <button
            onClick={handleSaveData}
            className="px-4 py-1.5 text-sm font-medium text-white rounded
                 bg-blue-600 hover:bg-blue-700 active:bg-blue-800
                 shadow-sm"
          >
            Save
          </button>
        </div>
      </div>

      {/* {isLoading ? (
        <div className="text-gray-800 text-2xl text-dark">Loading…</div>
      ) : (
        box.map((q) => <Canvas key={q.id} box={q} onChange={handleBoxChange} />)
      )} */}
      <div className="h-screen  overflow-y-scroll mt-12 pb-12 bg-gray-100">
        {slidesData.map((slide) => (
          <Canvas
            key={slide.slide_id}
            slide={slide}
            onChange={handleBoxChange}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;

{
}
