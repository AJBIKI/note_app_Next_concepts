import { create } from "zustand";

export const useNotesStore = create((set) => ({
  notes: [],
  loading: false,
  error: null,

  fetchNotes: async () => {
    set({ loading: true, error: null });

    try {
      const res = await fetch("/api/notes", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch notes");
      }

      const notes = await res.json();
      set({ notes, loading: false });
    } catch (error) {
      set({
        error: error.message || "Something went wrong",
        loading: false,
      });
      throw error;
    }
  },

  createNote: async (title, content) => {
    set({ loading: true, error: null });

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (!res.ok) {
        throw new Error("Failed to create note");
      }

      const newNote = await res.json();

      set((state) => ({
        notes: [newNote, ...state.notes],
        loading: false,
      }));

      return newNote;
    } catch (error) {
      set({
        error: error.message || "Something went wrong",
        loading: false,
      });
      throw error;
    }
  },

  deleteNote: async (id) => {
    set({ loading: true, error: null });

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete note");
      }

      set((state) => ({
        notes: state.notes.filter((note) => note._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.message || "Something went wrong",
        loading: false,
      });
      throw error;
    }
  },

  updateNote: async (id, title, content) => {
    set({ loading: true, error: null });

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (!res.ok) {
        throw new Error("Failed to update note");
      }

      const updatedNote = await res.json();

      set((state) => ({
        notes: state.notes.map((note) =>
          note._id === id ? updatedNote : note
        ),
        loading: false,
      }));

      return updatedNote;
    } catch (error) {
      set({
        error: error.message || "Something went wrong",
        loading: false,
      });
      throw error;
    }
  },
}));