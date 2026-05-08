'use client'
import { useState } from "react";

function Form({ fetchNotes }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!title || !content) return;

        try {
            setLoading(true);
            const response = await fetch("/api/notes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, content }),
            });
            if (response.ok){
                setTitle("");
                setContent("");
                fetchNotes();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="p-8 bg-white border border-slate-100 rounded-2xl">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-8">New Entry</h2>
            <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                    <input
                        className="w-full bg-transparent text-xl font-medium border-b border-slate-100 py-2 focus:outline-none focus:border-slate-900 transition-colors placeholder:text-slate-300"
                        type="text"
                        placeholder="Title of your thought..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div>
                    <textarea
                        className="w-full bg-transparent text-slate-600 leading-relaxed border-b border-slate-100 py-2 focus:outline-none focus:border-slate-900 transition-colors placeholder:text-slate-300 min-h-[120px] resize-none"
                        placeholder="Start writing..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>
                <button
                    className="w-full py-4 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed tracking-tight"
                    type="submit" 
                    disabled={loading}
                >
                    {loading ? "Capturing..." : "Save Note"}
                </button>
            </form>
        </div>
    )
}
export default Form;