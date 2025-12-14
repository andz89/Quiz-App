import { create } from "zustand";

const useQuestionStore = create((set) => ({
  questions: [],

  addQuestion: (question) =>
    set((state) => ({
      questions: [...state.questions, question],
    })),

  updateQuestion: (id, updatedData) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.id === id ? { ...q, ...updatedData } : q
      ),
    })),

  removeQuestion: (id) =>
    set((state) => ({
      questions: state.questions.filter((q) => q.id !== id),
    })),

  setQuestions: (list) => set({ questions: list }),

  clearQuestions: () => set({ questions: [] }),
}));

export default useQuestionStore;
