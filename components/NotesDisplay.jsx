'use client'
import React from 'react';
import NoteCard from './NoteCard';

export default function NotesDisplay({ notes, handleDelete }) {
  return (
    <div className="w-full">
      {/* Dynamic Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notes?.map((note) => (
          <NoteCard
            key={note._id}
            id={note._id}
            title={note.title}
            content={note.content}
            handleDelete={handleDelete}
          />
        ))}
      </div>
  
      {/* Empty State */}
      {notes?.length === 0 && (
        <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-3xl">
          <p className="text-sm font-medium text-slate-400 italic">
            Your workspace is empty.
          </p>
        </div>
      )}
    </div>
  );
}