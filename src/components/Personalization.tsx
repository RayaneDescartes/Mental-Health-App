import { useState } from 'react';
import { Heart, Frown, Cloud, ArrowRight, Sparkles } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface PersonalizationProps {
  onComplete: (preferences: PersonalizationData) => void;
}

export interface PersonalizationData {
  happyActivity: string;
  sadActivity: string;
  anxiousActivity: string;
  lovedActivity: string;
  neutralActivity: string;
}

export function Personalization({ onComplete }: PersonalizationProps) {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<PersonalizationData>({
    happyActivity: '',
    sadActivity: '',
    anxiousActivity: '',
    lovedActivity: '',
    neutralActivity: '',
  });

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      onComplete(preferences);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return preferences.happyActivity.trim() !== '';
      case 2:
        return preferences.sadActivity.trim() !== '';
      case 3:
        return preferences.anxiousActivity.trim() !== '';
      case 4:
        return preferences.lovedActivity.trim() !== '';
      case 5:
        return preferences.neutralActivity.trim() !== '';
      default:
        return false;
    }
  };

  return (
    <div className="h-full overflow-y-auto pb-24 pt-12 px-5 animate-in fade-in duration-500">
      <div className="max-w-sm mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <Sparkles className="w-10 h-10 text-white mx-auto mb-3" />
          <h2 className="text-white mb-2">Let's Personalize Your Experience</h2>
          <p className="text-white/70 text-sm">Help us tailor NURture to your needs</p>
          <div className="mt-4 flex gap-2 justify-center">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-1.5 w-8 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-white' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Happy */}
        {step === 1 && (
          <GlassCard className="animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-yellow-300" />
              <h3 className="text-white">When you're happy...</h3>
            </div>
            <p className="text-white/70 text-sm mb-4">
              What activity brings you joy and helps you celebrate good moments?
            </p>
            <input
              type="text"
              value={preferences.happyActivity}
              onChange={(e) =>
                setPreferences({ ...preferences, happyActivity: e.target.value })
              }
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
              placeholder="e.g., reading a book, listening to music"
            />
          </GlassCard>
        )}

        {/* Step 2: Sad */}
        {step === 2 && (
          <GlassCard className="animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Frown className="w-6 h-6 text-blue-300" />
              <h3 className="text-white">When you're feeling down...</h3>
            </div>
            <p className="text-white/70 text-sm mb-4">
              What helps comfort you during difficult times?
            </p>
            <input
              type="text"
              value={preferences.sadActivity}
              onChange={(e) =>
                setPreferences({ ...preferences, sadActivity: e.target.value })
              }
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
              placeholder="e.g., watching a comfort show, taking a bath"
            />
          </GlassCard>
        )}

        {/* Step 3: Anxious */}
        {step === 3 && (
          <GlassCard className="animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Cloud className="w-6 h-6 text-purple-300" />
              <h3 className="text-white">When you're anxious...</h3>
            </div>
            <p className="text-white/70 text-sm mb-4">
              What calms your mind and helps you feel grounded?
            </p>
            <input
              type="text"
              value={preferences.anxiousActivity}
              onChange={(e) =>
                setPreferences({ ...preferences, anxiousActivity: e.target.value })
              }
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
              placeholder="e.g., deep breathing, going for a walk"
            />
          </GlassCard>
        )}

        {/* Step 4: Loved */}
        {step === 4 && (
          <GlassCard className="animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-pink-300" />
              <h3 className="text-white">When you feel loved...</h3>
            </div>
            <p className="text-white/70 text-sm mb-4">
              What makes you feel connected and appreciated?
            </p>
            <input
              type="text"
              value={preferences.lovedActivity}
              onChange={(e) =>
                setPreferences({ ...preferences, lovedActivity: e.target.value })
              }
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
              placeholder="e.g., spending time with family, journaling"
            />
          </GlassCard>
        )}

        {/* Step 5: Neutral */}
        {step === 5 && (
          <GlassCard className="animate-in fade-in duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-green-300" />
              <h3 className="text-white">On ordinary days...</h3>
            </div>
            <p className="text-white/70 text-sm mb-4">
              What helps you maintain balance and recharge?
            </p>
            <input
              type="text"
              value={preferences.neutralActivity}
              onChange={(e) =>
                setPreferences({ ...preferences, neutralActivity: e.target.value })
              }
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
              placeholder="e.g., having coffee, light exercise"
            />
          </GlassCard>
        )}

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`w-full rounded-xl py-3 text-white transition-all duration-300 flex items-center justify-center gap-2 ${
            canProceed()
              ? 'bg-white/20 border border-white/30 hover:bg-white/30'
              : 'bg-white/10 border border-white/20 opacity-50 cursor-not-allowed'
          }`}
        >
          {step < 5 ? 'Next' : 'Complete Setup'}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
