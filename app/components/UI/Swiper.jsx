"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import fitty from "fitty";
import { useEffect, useRef, useCallback, useState } from "react";
import TextEditor from "./TextEditor";

export default function MySlider() {
  const fittyInstances = useRef([]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Clean existing fitty instances
  const cleanupFitty = () => {
    fittyInstances.current.forEach((inst) => {
      if (inst.unsubscribe) inst.unsubscribe();
      if (inst.teardown) inst.teardown();
    });
    fittyInstances.current = [];
  };

  // Fit only elements inside the active slide
  const runFittyOnActiveSlide = useCallback(() => {
    // wait for layout to stabilize
    requestAnimationFrame(() => {
      setTimeout(() => {
        cleanupFitty();

        const activeSlide = document.querySelector(".swiper-slide-active");
        if (!activeSlide) return;

        // find only the wrapper targets (outer element)
        const targets = activeSlide.querySelectorAll(".fit-text");

        targets.forEach((el) => {
          // ensure proper layout for fitty
          el.style.display = "block";
          el.style.whiteSpace = "normal";
          el.style.wordBreak = "break-word";

          const instArray = fitty(el, {
            minSize: 20,
            maxSize: 200,
            multiLine: true,
            observeMutations: false, // we'll control updates manually
          });

          const instList = Array.isArray(instArray) ? instArray : [instArray];
          instList.forEach((i) => i.fit && i.fit());
          fittyInstances.current.push(...instList);
        });
      }, 80); // delay ensures stable layout
    });
  }, []);

  useEffect(() => {
    runFittyOnActiveSlide();
    window.addEventListener("resize", runFittyOnActiveSlide);
    window.addEventListener("orientationchange", runFittyOnActiveSlide);

    return () => {
      cleanupFitty();
      window.removeEventListener("resize", runFittyOnActiveSlide);
      window.removeEventListener("orientationchange", runFittyOnActiveSlide);
    };
  }, [runFittyOnActiveSlide]);

  // helper to call fitty with micro-delay (used by editor callbacks)
  const delayedFitty = () => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        runFittyOnActiveSlide();
      }, 25);
    });
  };

  return (
    <div
      className={`  ${
        isFullscreen ? "fixed inset-0 z-[99999] bg-black " : "aspect-[16/9]"
      }`}
    >
      <button
        onClick={() => {
          const el = document.documentElement;
          if (!document.fullscreenElement) {
            setIsFullscreen(true);
            el.requestFullscreen();
          } else {
            setIsFullscreen(false);
            document.exitFullscreen();
          }
        }}
        className="px-3 py-1 bg-black text-white rounded w-[300px]"
      >
        Fullscreen
      </button>

      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        className="h-full w-full"
        onSlideChange={runFittyOnActiveSlide}
        onInit={runFittyOnActiveSlide}
      >
        <SwiperSlide>
          <div className="w-full h-full  bg-gray-200 rounded-md relative py-5  px-5 text-left">
            <div className="w-full ">
              {/* IMPORTANT: fit-text is the OUTER wrapper only */}
              <div className="fit-text">
                {/* TextEditor contains the editable div but NOT the fit-text class */}
                <TextEditor onTextUpdate={delayedFitty} />
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="w-full h-full  bg-gray-200 rounded-md relative py-5  px-5 text-left">
            <div className="w-full ">
              <div className="w-full ">
                {/* IMPORTANT: fit-text is the OUTER wrapper only */}
                <div className="fit-text">
                  {/* TextEditor contains the editable div but NOT the fit-text class */}
                  <TextEditor onTextUpdate={delayedFitty} />
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
