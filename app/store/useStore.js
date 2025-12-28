import { create } from "zustand";

export const useSlidesStore = create((set, get) => ({
  /* STATE */
  presentationId: null,
  slidesData: [],
  activeSlideId: "slide-1",
  activeObjectId: null,
  fontSize: null,
  // 👇 DIRTY TRACKING
  dirtySlideIds: new Set(),
  setPresentationId: (id) => set({ presentationId: id }),
  /* ACTIONS */
  setSlidesData: (slides) =>
    set({
      slidesData: slides,
      dirtySlideIds: new Set(), // reset dirty on load
    }),

  setActiveSlide: (slideId) => set({ activeSlideId: slideId }),

  setActiveObject: (id) =>
    set((state) => {
      if (!id) {
        return { activeObjectId: null };
      }

      const slide = state.slidesData.find((s) =>
        s.objects.some((o) => o.id === id)
      );
      const obj = slide?.objects.find((o) => o.id === id);

      return {
        activeObjectId: id,
        fontSize: obj?.font ?? state.fontSize,
      };
    }),

  /* INTERNAL HELPER */
  markSlideDirty: (slideId) =>
    set((state) => {
      const dirty = new Set(state.dirtySlideIds);
      dirty.add(slideId);
      return { dirtySlideIds: dirty };
    }),

  /* SLIDE ACTIONS */

  addSlide: (slide) =>
    set((state) => {
      const dirty = new Set(state.dirtySlideIds);
      dirty.add(slide.slide_id);

      return {
        slidesData: [...state.slidesData, slide],
        dirtySlideIds: dirty,
      };
    }),

  addTextboxToSlide: (slideId, textbox) =>
    set((state) => {
      const dirty = new Set(state.dirtySlideIds);
      dirty.add(slideId);

      return {
        slidesData: state.slidesData.map((slide) =>
          slide.slide_id !== slideId
            ? slide
            : { ...slide, objects: [...slide.objects, textbox] }
        ),
        dirtySlideIds: dirty,
      };
    }),

  updateBox: (updatedBox, activeSlideId) =>
    set((state) => {
      const dirty = new Set(state.dirtySlideIds);
      dirty.add(activeSlideId);

      return {
        slidesData: state.slidesData.map((slide) =>
          slide.slide_id !== activeSlideId
            ? slide
            : {
                ...slide,
                objects: slide.objects.map((b) =>
                  b.id === updatedBox.id ? updatedBox : b
                ),
              }
        ),
        dirtySlideIds: dirty,
      };
    }),
  removeTextbox: (slideId, boxId) =>
    set((state) => {
      const dirty = new Set(state.dirtySlideIds);
      dirty.add(slideId);

      return {
        slidesData: state.slidesData.map((slide) =>
          slide.slide_id === slideId
            ? {
                ...slide,
                objects: slide.objects.filter((obj) => obj.id !== boxId),
              }
            : slide
        ),
        activeObjectId: null,
        dirtySlideIds: dirty,
      };
    }),
  setSelectedOption: (slideId, optionBoxId) =>
    set((state) => {
      const dirty = new Set(state.dirtySlideIds);
      dirty.add(slideId);

      return {
        slidesData: state.slidesData.map((slide) =>
          slide.slide_id === slideId
            ? {
                ...slide,

                selectedOptionId: optionBoxId,
              }
            : slide
        ),
        dirtySlideIds: dirty,
      };
    }),

  reorderSlides: (fromIndex, toIndex) =>
    set((state) => {
      const slides = [...state.slidesData];
      const [moved] = slides.splice(fromIndex, 1);
      slides.splice(toIndex, 0, moved);
      return { slidesData: slides };
    }),

  setFontSize: (fontSize) =>
    set((state) => {
      if (!state.activeObjectId) return state;

      // find which slide contains the active object
      const slideWithObject = state.slidesData.find((slide) =>
        slide.objects.some((obj) => obj.id === state.activeObjectId)
      );

      if (!slideWithObject) return state;

      const dirty = new Set(state.dirtySlideIds);
      dirty.add(slideWithObject.slide_id);

      return {
        slidesData: state.slidesData.map((slide) =>
          slide.slide_id !== slideWithObject.slide_id
            ? slide
            : {
                ...slide,
                objects: slide.objects.map((obj) =>
                  obj.id === state.activeObjectId
                    ? { ...obj, font: fontSize }
                    : obj
                ),
              }
        ),
        dirtySlideIds: dirty,
      };
    }),

  /* AFTER SAVE */
  clearDirtySlides: () => set({ dirtySlideIds: new Set() }),
}));
const useActiveFontSize = () =>
  useSlidesStore((state) => {
    if (!state.activeObjectId) return "";

    for (const slide of state.slidesData) {
      const obj = slide.objects.find((o) => o.id === state.activeObjectId);

      if (obj) {
        return typeof obj.font === "number" ? obj.font : "";
      }
    }

    return "";
  });

//create empty slide data
const createEmptySlide = () => ({
  slide_id: `slide-${Date.now()}`, // simple + reliable
  objects: [], // start empty
});
const createTextbox = (slideWidth, slideHeight) => {
  const width = slideWidth / 3;
  const height = slideHeight / 8;

  return {
    type: "textbox",
    id: `textbox-${Date.now()}`,
    x: (slideWidth - width) / 2,
    y: (slideHeight - height) / 2,
    width,
    height,
    text: "Title Text",
    locked: false,
    font: 28,
  };
};
const createTextboxOption = (slideWidth, slideHeight) => {
  const width = slideWidth / 3;
  const height = slideHeight / 8;

  return {
    type: "option",
    id: `textbox-${Date.now()}`,
    x: (slideWidth - width) / 2,
    y: (slideHeight - height) / 2,
    width,
    height,
    text: "Title Text choice",
    locked: false,
    font: 28,
  };
};
export {
  useActiveFontSize,
  createEmptySlide,
  createTextbox,
  createTextboxOption,
};
