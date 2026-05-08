'use client';

import { useState, useEffect } from "react";
import Form from "@/components/Form";
import NotesDisplay from "@/components/NotesDisplay";
import Image from "next/image";

export default function Home() {
  const [notes, setNotes] = useState([]);

  async function fetchNotes() {
    const response = await fetch("/api/notes");
    const data = await response.json();
    setNotes(data);
  }

  async function onDelete(id) {
    await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });
    fetchNotes();
  }

  // Simplified logic for UI focus
  async function onUpdate(note) {
    await fetch(`api/notes/${note._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    });
    fetchNotes();
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-slate-200">
      {/* Editorial Header Section */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-12 border-b border-slate-200/60">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold mb-3">
              Personal Workspace
            </p>
            <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-[0.9]">
              Notes <span className="text-slate-300">&</span> Thoughts.
            </h1>
          </div>
          <p className="text-slate-500 max-w-xs text-sm leading-relaxed">
            A minimalist space designed to capture ideas, manage tasks, and organize your digital second brain.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Form & Visual */}
          <div className="lg:col-span-4 space-y-12">
            <div className="sticky top-12">
              <div className="bg-white p-1 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                <Form fetchNotes={fetchNotes} />
              </div>
              
              <div className="mt-12 relative group overflow-hidden rounded-xl bg-slate-100">
                 <Image
                  src="/notes-app.png"
                  alt="Workspace Visual"
                  width={400}
                  height={300}
                  className="object-cover opacity-80 mix-blend-multiply grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Notes Feed */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-medium">Recent Entries</h2>
              <span className="text-xs font-mono text-slate-400">{notes.length} Total</span>
            </div>
            
            <div className="w-full">
              <NotesDisplay notes={notes} handleDelete={onDelete} />
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}