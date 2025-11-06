import { Smile, Meh, Frown, Heart, Cloud } from 'lucide-react';

interface MoodCardProps {
  icon: 'happy' | 'neutral' | 'sad' | 'loved' | 'anxious';
  label: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function MoodCard({ icon, label, isSelected, onClick }: MoodCardProps) {
  const icons = {
    happy: Smile,
    neutral: Meh,
    sad: Frown,
    loved: Heart,
    anxious: Cloud,
  };

  const Icon = icons[icon];

  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center gap-2 p-4 rounded-2xl
        backdrop-blur-md border transition-all duration-300
        ${
          isSelected
            ? 'bg-white/30 border-white/40 shadow-lg scale-105'
            : 'bg-white/10 border-white/20 hover:bg-white/20'
        }
      `}
    >
      <Icon className={`w-8 h-8 ${isSelected ? 'text-white' : 'text-white/80'}`} />
      <span className={`text-sm ${isSelected ? 'text-white' : 'text-white/80'}`}>
        {label}
      </span>
    </button>
  );
}
