import { create } from "zustand";

export const useNotesStore = create((set, get) => ({
  notes: [],
  loading: false,
  error: null,

  fetchNotes: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/notes");
      const data = await res.json();
      set({ notes: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  createNote: async (title, content) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const newNote = await res.json();

      set((state) => ({
        notes: [newNote, ...state.notes],
        loading: false,
      }));

      return newNote;
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  deleteNote: async (id) => {
    set({ loading: true, error: null });
    try {
      await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      set((state) => ({
        notes: state.notes.filter((note) => note._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  updateNote: async (id, title, content) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const updatedNote = await res.json();

      set((state) => ({
        notes: state.notes.map((note) =>
          note._id === id ? updatedNote.note ?? updatedNote : note
        ),
        loading: false,
      }));

      return updatedNote;
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));