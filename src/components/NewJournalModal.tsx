import { useState } from 'react';
import { X, Save } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface NewJournalModalProps {
  onClose: () => void;
  onSave: (entry: { title: string; content: string; mood: string }) => void;
}

export function NewJournalModal({ onClose, onSave }: NewJournalModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('');

  const handleSave = () => {
    if (title.trim() && content.trim() && mood.trim()) {
      onSave({ title, content, mood });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md">
        <GlassCard>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white">New Journal Entry</h3>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 transition-all duration-300"
            >
              <X className="w-5 h-5 text-white/80" />
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="text-white/80 text-sm mb-2 block">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                placeholder="e.g., Night shift reflection"
              />
            </div>

            <div>
              <label className="text-white/80 text-sm mb-2 block">How are you feeling?</label>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                placeholder="e.g., 😌 Calm, 💙 Fulfilled"
              />
            </div>

            <div>
              <label className="text-white/80 text-sm mb-2 block">Your thoughts</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
                placeholder="Write about your shift, how you're feeling, or what's on your mind..."
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={onClose}
                className="flex-1 bg-white/10 border border-white/20 rounded-xl py-3 text-white hover:bg-white/20 transition-all duration-300 text-center"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!title.trim() || !content.trim() || !mood.trim()}
                className={`flex-1 rounded-xl py-3 text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                  title.trim() && content.trim() && mood.trim()
                    ? 'bg-white/20 border border-white/30 hover:bg-white/30'
                    : 'bg-white/10 border border-white/20 opacity-50 cursor-not-allowed'
                }`}
              >
                <Save className="w-5 h-5" />
                Save
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}