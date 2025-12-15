const slides = [
  {
    slide_id: "slide-1",
    name: "Slide 1",
    objects: [
      {
        type: "rect",
        id: "rect-1",
        x: 120,
        y: 300,
        width: 300,
        height: 120,
        text: "<b>Slide 1 text</b>",
        locked: false,
        font: 20,
      },
      {
        type: "textbox",
        id: "textbox-1",
        x: 120,
        y: 100,
        width: 300,
        height: 120,
        text: "<b>Slide tae text</b>",
        locked: false,
        font: 20,
      },
    ],
    background: "#ffffff",
  },
  {
    slide_id: "slide-2",
    name: "Slide 2",
    objects: [
      {
        type: "rect",
        id: "rect-1",
        x: 120,
        y: 100,
        width: 300,
        height: 120,
        text: "<b>Slide 2 text</b>",
        locked: false,
        font: 20,
      },
      {
        type: "textbox",
        id: "textbox-1",
        x: 120,
        y: 100,
        width: 300,
        height: 120,
        text: "<b>Slide 2 text</b>",
        locked: false,
        font: 20,
      },
    ],
    background: "#ffffff",
  },
];
export function loadAllSlides() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...slides]); // shallow copy
    }, 300);
  });
}

// fake in-memory DB (one slide at a time)
let STORE = {
  slide_1: [
    {
      id: "text-1",
      x: 120,
      y: 100,
      width: 300,
      height: 120,
      text: "<b>Slide 1 text</b>",
      locked: false,
    },
  ],

  slide_2: [
    {
      id: "text-2",
      x: 200,
      y: 180,
      width: 320,
      height: 140,
      text: "<b>Saved <u>from</u> DB</b>",
      locked: false,
    },
  ],
};

/* -----------------------------
   LOAD ONE SLIDE
------------------------------ */
export async function loadBoxes(slideId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(STORE[slideId] ? [...STORE[slideId]] : []);
    }, 300);
  });
}

/* -----------------------------
   SAVE ONE SLIDE
------------------------------ */
export async function saveBoxes(slideId, boxes) {
  if (!slideId || !Array.isArray(boxes)) return;

  STORE[slideId] = [...boxes];
  console.log("DB SAVED:", slideId, STORE[slideId]);
}

/* -----------------------------
   UPDATE ONE BOX (OPTIONAL)
------------------------------ */
export async function updateBox(slideId, boxId, updates) {
  if (!STORE[slideId]) return;

  STORE[slideId] = STORE[slideId].map((box) =>
    box.id === boxId ? { ...box, ...updates } : box
  );
}

/* -----------------------------
   DEBUG
------------------------------ */
export function debugStore() {
  console.log("STORE:", JSON.parse(JSON.stringify(STORE)));
}
