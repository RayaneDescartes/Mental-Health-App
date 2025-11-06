import { Calendar, ChevronRight } from 'lucide-react';

interface JournalEntryProps {
  date: string;
  title: string;
  preview: string;
  mood: string;
  onClick?: () => void;
}

export function JournalEntry({ date, title, preview, mood, onClick }: JournalEntryProps) {
  return (
    <button 
      onClick={onClick}
      className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 text-left group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/60">{date}</span>
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs text-white/80">
              {mood}
            </span>
          </div>
          <h4 className="text-white/90 mb-1">{title}</h4>
          <p className="text-sm text-white/60 line-clamp-2">{preview}</p>
        </div>
        <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white/60 transition-colors flex-shrink-0" />
      </div>
    </button>
  );
}