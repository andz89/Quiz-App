import { create } from "zustand";

export const useAppStore = create((set) => ({
  activeId: null,
  htmlData: {},

  setActiveId: (id) => set({ activeId: id }),

  setHtmlForId: (id, html) =>
    set((state) => ({
      htmlData: {
        ...state.htmlData,
        [id]: html,
      },
    })),

  // function to inject HTML into the DOM
  injectHtmlToElement: (id, html) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = html;
    } else {
      console.warn("Element not found for ID:", id);
    }
  },
}));
