import Link from 'next/link';

export default function NoteCard({ id, title, content, handleDelete }) {
  return (
    <div className="group relative flex flex-col h-full p-6 bg-white border border-slate-100 rounded-2xl transition-all duration-500 hover:border-slate-200 hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
      <div className="flex-1">
        <div className="flex justify-between items-start mb-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Memory</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-200 group-hover:bg-blue-500 transition-colors" />
        </div>
        
        <h2 className="text-lg font-semibold text-slate-900 leading-snug mb-3 group-hover:text-blue-600 transition-colors">
          {title}
        </h2>
  
        <p className="text-sm leading-relaxed text-slate-500 line-clamp-3">
          {content}
        </p>
      </div>
  
      <div className="mt-8 flex items-center justify-between pt-4 border-t border-slate-50">
        <Link 
            href={`notes/${id}/edit`} 
            className="text-xs font-bold tracking-tight text-slate-400 hover:text-slate-900 transition-colors"
        >
          EDIT
        </Link>
  
        <button 
            onClick={() => handleDelete(id)} 
            className="text-xs font-bold tracking-tight text-red-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
        >
          DELETE
        </button>
      </div>
    </div>
  );
}