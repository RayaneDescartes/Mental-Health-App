import { LucideIcon } from 'lucide-react';

interface ResourceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  duration?: string;
}

export function ResourceCard({ icon: Icon, title, description, duration }: ResourceCardProps) {
  return (
    <button className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-white/20 transition-all duration-300 text-left hover:scale-[1.02]">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-white/90">{title}</h4>
            {duration && (
              <span className="text-xs text-white/60 flex-shrink-0 ml-2">{duration}</span>
            )}
          </div>
          <p className="text-sm text-white/60">{description}</p>
        </div>
      </div>
    </button>
  );
}
