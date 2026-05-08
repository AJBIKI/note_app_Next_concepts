'use client'

import { useState } from "react";
import Link from "next/link";

function Edit({ note }) {
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);
    const [loading, setLoading] = useState(false);

    async function onUpdate(updatedNote) {
        await fetch(`/api/notes/${updatedNote._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedNote),
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !content) return;

        try {
            setLoading(true);
            await onUpdate({ _id: note._id, title, content });
            alert("Note updated successfully");
        } catch (error) {
            console.error("Error updating note:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#fafafa] flex flex-col items-center pt-24 px-6">
            <div className="w-full max-w-2xl">
                {/* Navigation & Header */}
                <div className="mb-12 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mb-2">
                            Mode: Editor
                        </p>
                        <h1 className="text-4xl font-medium tracking-tight text-slate-900">
                            Refine your <span className="italic">thought.</span>
                        </h1>
                    </div>
                    <Link 
                        href="/" 
                        className="text-xs font-bold tracking-tight text-slate-400 hover:text-slate-900 transition-colors"
                    >
                        CANCEL
                    </Link>
                </div>

                {/* Form Container */}
                <form 
                    className="bg-white p-10 rounded-3xl border border-slate-100 shadow-[0_30px_60px_rgba(0,0,0,0.02)] space-y-10" 
                    onSubmit={handleSubmit}
                >
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold" htmlFor="title">
                            Subject
                        </label>
                        <input
                            className="w-full bg-transparent text-2xl font-medium border-b border-slate-100 py-3 focus:outline-none focus:border-slate-900 transition-colors placeholder:text-slate-200"
                            id="title"
                            type="text"
                            placeholder="Note title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold" htmlFor="content">
                            Body
                        </label>
                        <textarea
                            className="w-full bg-transparent text-slate-600 leading-relaxed border-b border-slate-100 py-3 focus:outline-none focus:border-slate-900 transition-colors placeholder:text-slate-200 min-h-[250px] resize-none"
                            id="content"
                            placeholder="Expand your idea..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>

                    <div className="pt-4">
                        <button
                            className="w-full py-4 bg-slate-900 text-white text-sm font-semibold rounded-2xl hover:bg-black transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-slate-200"
                            type="submit" 
                            disabled={loading}
                        >
                            {loading ? "SAVING CHANGES..." : "UPDATE ENTRY"}
                        </button>
                    </div>
                </form>

                {/* Footer Detail */}
                <p className="mt-8 text-center text-[10px] text-slate-300 tracking-widest uppercase">
                    Auto-saved to local workspace
                </p>
            </div>
        </div>
    )
}

export default Edit;