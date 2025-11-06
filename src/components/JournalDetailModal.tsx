import { X } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface JournalDetailModalProps {
  entry: {
    date: string;
    title: string;
    preview: string;
    mood: string;
    fullContent?: string;
  };
  onClose: () => void;
}

export function JournalDetailModal({ entry, onClose }: JournalDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md max-h-[600px] overflow-y-auto">
        <GlassCard>
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-white mb-1">{entry.title}</h3>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-white/60">{entry.date}</span>
                <span className="text-white/80">{entry.mood}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 transition-all duration-300"
            >
              <X className="w-5 h-5 text-white/80" />
            </button>
          </div>

          {/* Content */}
          <div className="text-white/80 leading-relaxed whitespace-pre-wrap">
            {entry.fullContent || entry.preview}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
