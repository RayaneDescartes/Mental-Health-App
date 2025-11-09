import { useState } from 'react';
import { Home, Wind, BookOpen, Sparkles, Plus, HeartPulse, Users, Moon } from 'lucide-react';
import { MoodCard } from './components/MoodCard';
import { GlassCard } from './components/GlassCard';
import { BreathingCircle } from './components/BreathingCircle';
import logoImage from './assets/logo.png';
import { JournalEntry } from './components/JournalEntry';
import { ResourceCard } from './components/ResourceCard';
import { Login } from './components/Login';
import { Personalization, PersonalizationData } from './components/Personalization';
import { NewJournalModal } from './components/NewJournalModal';
import { JournalDetailModal } from './components/JournalDetailModal';

export default function App() {
  const [appState, setAppState] = useState<'login' | 'personalization' | 'main'>('login');
  const [activeTab, setActiveTab] = useState<'home' | 'breathe' | 'journal' | 'resources'>('home');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [personalizationData, setPersonalizationData] = useState<PersonalizationData | null>(null);
  const [showNewJournalModal, setShowNewJournalModal] = useState(false);
  const [selectedJournalEntry, setSelectedJournalEntry] = useState<any | null>(null);
  const [journalEntries, setJournalEntries] = useState([
    {
      date: 'Oct 9, 2025',
      title: 'Night shift reflection',
      preview: 'Made a real difference for my patient in room 412 today. Their family was so grateful...',
      fullContent: 'Made a real difference for my patient in room 412 today. Their family was so grateful for the extra time I spent explaining the treatment plan and being there when they needed comfort. It reminded me why I chose nursing in the first place. Even on the hardest days, these moments make it all worthwhile.',
      mood: '💙 Fulfilled',
    },
    {
      date: 'Oct 7, 2025',
      title: 'Feeling overwhelmed',
      preview: 'Short-staffed again on the unit. Remembering why I became a nurse helps...',
      fullContent: 'Short-staffed again on the unit. It was one of those shifts where you feel like you\'re constantly running and still falling behind. Remembering why I became a nurse helps me push through. I need to remember to ask for help and take breaks when I need them. Self-care isn\'t selfish.',
      mood: '😰 Stressed',
    },
    {
      date: 'Oct 5, 2025',
      title: 'Post-shift decompression',
      preview: 'Used the breathing exercises after a tough 12-hour shift. Really helped me let go...',
      fullContent: 'Used the breathing exercises after a tough 12-hour shift. Really helped me let go of the stress and tension I was carrying. I\'m learning that taking care of myself isn\'t optional - it\'s necessary to be able to show up for my patients. Going to make the breathing exercises a regular part of my post-shift routine.',
      mood: '😌 Calm',
    },
  ]);

  const handleLogin = () => {
    setAppState('personalization');
  };

  const handlePersonalizationComplete = (data: PersonalizationData) => {
    setPersonalizationData(data);
    setAppState('main');
  };

  const handleSaveJournal = (entry: { title: string; content: string; mood: string }) => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    const newEntry = {
      date: formattedDate,
      title: entry.title,
      preview: entry.content.substring(0, 80) + '...',
      fullContent: entry.content,
      mood: entry.mood,
    };
    
    setJournalEntries([newEntry, ...journalEntries]);
  };

  const getPersonalizedQuote = (mood: string) => {
    if (!personalizationData) return '';
    
    const emojis = {
      happy: '🌟',
      sad: '💙',
      anxious: '🌊',
      loved: '💝',
      neutral: '✨',
    };

    const activities = {
      happy: personalizationData.happyActivity,
      sad: personalizationData.sadActivity,
      anxious: personalizationData.anxiousActivity,
      loved: personalizationData.lovedActivity,
      neutral: personalizationData.neutralActivity,
    };

    const messages = {
      happy: `Keep that positive energy going! Maybe it's a good time to ${activities.happy} ${emojis.happy}`,
      sad: `It's okay to feel this way. Take some time to ${activities.sad} and be gentle with yourself ${emojis.sad}`,
      anxious: `Take a deep breath. Try to ${activities.anxious} to help you feel more grounded ${emojis.anxious}`,
      loved: `You deserve all this love! Maybe ${activities.loved} would help you celebrate this feeling ${emojis.loved}`,
      neutral: `A balanced day is still a good day. Consider ${activities.neutral} to maintain your energy ${emojis.neutral}`,
    };

    return messages[mood as keyof typeof messages] || '';
  };

  const moodQuotes = {
    happy: "Your positive energy is contagious. Keep spreading that light throughout your unit! 🌟",
    neutral: "Even on ordinary days, you're making an extraordinary difference in patients' lives.",
    sad: "It's okay to feel this way. Your compassion shows how much you care. Remember to care for yourself too. 💙",
    loved: "You are appreciated. The care you give comes back to you. You deserve all the love you share.",
    anxious: "Take a deep breath. You've handled difficult situations before, and you'll get through this too. One step at a time. 🌊",
  };

  const moodResources = {
    happy: {
      title: "Celebrate Your Wins",
      tips: [
        "💫 Journal your positive moments from today",
        "🎵 Create a playlist of uplifting songs for future shifts",
        "🤝 Share your energy with colleagues who need support",
      ]
    },
    neutral: {
      title: "Maintain Your Balance",
      tips: [
        "☕ Take mindful breaks between tasks",
        "📱 Connect with friends or family after your shift",
        "🚶 Go for a short walk to reset your energy",
      ]
    },
    sad: {
      title: "Gentle Self-Care",
      tips: [
        "💙 Allow yourself to feel without judgment",
        "🛁 Take a warm bath or shower to decompress",
        "📞 Reach out to a trusted colleague or counselor",
        "✍️ Write down what's weighing on your heart",
      ]
    },
    loved: {
      title: "Embrace the Connection",
      tips: [
        "💝 Write a gratitude note to someone who supported you",
        "🌸 Practice loving-kindness meditation",
        "🤗 Share appreciation with your care team",
      ]
    },
    anxious: {
      title: "Calm Your Mind",
      tips: [
        "🌊 Try the 4-7-8 breathing exercise",
        "🧘 Practice grounding techniques (5-4-3-2-1)",
        "📝 Write down your worries and set them aside",
        "🎧 Listen to calming music or nature sounds",
      ]
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400 flex items-center justify-center p-4">
      {/* iPhone Container */}
      <div className="w-full max-w-[375px] h-[812px] bg-black rounded-[3rem] shadow-2xl p-3 relative overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50" />
        
        {/* Screen */}
        <div 
          className="w-full h-full rounded-[2.5rem] overflow-hidden relative"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1561765781-f7de2b8c56a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMG1vdW50YWluc3xlbnwxfHx8fDE3NjAxMDUzMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Content Area with Scroll */}
          <div className="h-full overflow-y-auto pb-24 pt-12 px-5">
            {/* Login Tab */}
            {appState === 'login' && (
              <Login onLogin={handleLogin} />
            )}

            {/* Personalization Tab */}
            {appState === 'personalization' && (
              <Personalization onComplete={handlePersonalizationComplete} />
            )}

            {/* Main Tab */}
            {appState === 'main' && (
              <>
                {/* Home Tab */}
                {activeTab === 'home' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    {/* Header with Logo */}
                    <div className="text-center mb-8">
                      <div className="flex items-center justify-center gap-2 mb-3">
                        <img src={logoImage} alt="NURture Logo" className="w-8 h-8" />
                        <h1 className="text-white">NURture</h1>
                      </div>
                      <p className="text-white/70">How are you feeling after your shift?</p>
                    </div>

                    {/* Mood Tracking */}
                    <GlassCard>
                      <h3 className="text-white mb-4">Today's Mood</h3>
                      <div className="grid grid-cols-3 gap-3">
                        <MoodCard
                          icon="happy"
                          label="Happy"
                          isSelected={selectedMood === 'happy'}
                          onClick={() => setSelectedMood('happy')}
                        />
                        <MoodCard
                          icon="neutral"
                          label="Okay"
                          isSelected={selectedMood === 'neutral'}
                          onClick={() => setSelectedMood('neutral')}
                        />
                        <MoodCard
                          icon="sad"
                          label="Sad"
                          isSelected={selectedMood === 'sad'}
                          onClick={() => setSelectedMood('sad')}
                        />
                        <MoodCard
                          icon="loved"
                          label="Loved"
                          isSelected={selectedMood === 'loved'}
                          onClick={() => setSelectedMood('loved')}
                        />
                        <MoodCard
                          icon="anxious"
                          label="Anxious"
                          isSelected={selectedMood === 'anxious'}
                          onClick={() => setSelectedMood('anxious')}
                        />
                      </div>
                    </GlassCard>

                    {/* Mood Quote - Shows when mood is selected */}
                    {selectedMood && (
                      <GlassCard className="animate-in fade-in duration-500">
                        <div className="text-center">
                          <p className="text-white/90 italic">
                            {getPersonalizedQuote(selectedMood) || moodQuotes[selectedMood as keyof typeof moodQuotes]}
                          </p>
                        </div>
                      </GlassCard>
                    )}

                    {/* Quick Actions */}
                    <GlassCard>
                      <h3 className="text-white mb-4">Quick Actions</h3>
                      <div className="space-y-3">
                        <button
                          onClick={() => setActiveTab('breathe')}
                          className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300 flex items-center gap-3"
                        >
                          <Wind className="w-5 h-5 text-white" />
                          <span className="text-white">Start Breathing Exercise</span>
                        </button>
                        <button
                          onClick={() => setActiveTab('journal')}
                          className="w-full backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300 flex items-center gap-3"
                        >
                          <BookOpen className="w-5 h-5 text-white" />
                          <span className="text-white">Write in Journal</span>
                        </button>
                      </div>
                    </GlassCard>

                    {/* Daily Affirmation for Nurses */}
                    <GlassCard className="text-center">
                      <Sparkles className="w-8 h-8 text-yellow-200 mx-auto mb-3" />
                      <p className="text-white/90 italic">
                        "You can't pour from an empty cup. Taking care of yourself isn't selfish—it's essential."
                      </p>
                      <p className="text-white/60 text-sm mt-2">Affirmation for Nurses</p>
                    </GlassCard>
                  </div>
                )}

                {/* Breathe Tab */}
                {activeTab === 'breathe' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="text-center mb-8">
                      <h1 className="text-white mb-2">Breathing Exercise</h1>
                      <p className="text-white/70">Decompress after your shift</p>
                    </div>

                    <GlassCard className="min-h-[300px] flex items-center justify-center">
                      <BreathingCircle />
                    </GlassCard>

                    <GlassCard>
                      <h3 className="text-white mb-3">4-7-8 Technique</h3>
                      <p className="text-white/60 text-sm mb-3">
                        Perfect for post-shift decompression or between difficult patient situations
                      </p>
                      <ul className="space-y-2 text-white/70 text-sm">
                        <li>• Breathe in for 4 seconds</li>
                        <li>• Hold your breath for 7 seconds</li>
                        <li>• Exhale slowly for 8 seconds</li>
                        <li>• Repeat to reset your nervous system</li>
                      </ul>
                    </GlassCard>

                    <div className="grid grid-cols-2 gap-3">
                      <button className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300">
                        <div className="text-white/90 mb-1">Session</div>
                        <div className="text-white">5 min</div>
                      </button>
                      <button className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300">
                        <div className="text-white/90 mb-1">Today</div>
                        <div className="text-white">3 times</div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Journal Tab */}
                {activeTab === 'journal' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h1 className="text-white mb-1">Shift Journal</h1>
                        <p className="text-white/70 text-sm">Reflect on your nursing journey</p>
                      </div>
                      <button className="p-3 rounded-full backdrop-blur-md bg-white/20 border border-white/30 hover:bg-white/30 transition-all duration-300" onClick={() => setShowNewJournalModal(true)}>
                        <Plus className="w-5 h-5 text-white" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {journalEntries.map((entry, index) => (
                        <JournalEntry key={index} {...entry} onClick={() => setSelectedJournalEntry(entry)} />
                      ))}
                    </div>

                    <GlassCard className="text-center">
                      <BookOpen className="w-8 h-8 text-white/60 mx-auto mb-3" />
                      <p className="text-white/80 mb-2">Document your shift</p>
                      <p className="text-white/60 text-sm">
                        Processing difficult shifts through journaling helps prevent burnout and compassion fatigue
                      </p>
                    </GlassCard>
                  </div>
                )}

                {/* Resources Tab */}
                {activeTab === 'resources' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="text-center mb-8">
                      <h1 className="text-white mb-2">Nurse Wellness</h1>
                      <p className="text-white/70">Resources designed for caregivers</p>
                    </div>

                    {/* Mood-Based Resources - Shows when mood is selected */}
                    {selectedMood && (
                      <GlassCard className="animate-in fade-in duration-500">
                        <h3 className="text-white mb-3">{moodResources[selectedMood as keyof typeof moodResources].title}</h3>
                        <p className="text-white/60 text-sm mb-3">Personalized tips based on your mood</p>
                        <div className="space-y-2">
                          {moodResources[selectedMood as keyof typeof moodResources].tips.map((tip, index) => (
                            <div key={index} className="text-white/80 text-sm py-2">
                              {tip}
                            </div>
                          ))}
                        </div>
                      </GlassCard>
                    )}

                    <GlassCard>
                      <h3 className="text-white mb-4">Guided Support</h3>
                      <div className="space-y-3">
                        <ResourceCard
                          icon={Moon}
                          title="Post-Night Shift Wind Down"
                          description="Help your body transition to rest"
                          duration="12 min"
                        />
                        <ResourceCard
                          icon={Wind}
                          title="Compassion Fatigue Relief"
                          description="Release emotional burden"
                          duration="15 min"
                        />
                        <ResourceCard
                          icon={HeartPulse}
                          title="Pre-Shift Centering"
                          description="Prepare mentally for your shift"
                          duration="8 min"
                        />
                        <ResourceCard
                          icon={Users}
                          title="Peer Support Circle"
                          description="Connect with fellow nurses"
                          duration="Live"
                        />
                      </div>
                    </GlassCard>

                    <GlassCard>
                      <h3 className="text-white mb-4">Nurse Self-Care</h3>
                      <div className="space-y-3">
                        <div className="backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                          <h4 className="text-white/90 mb-2">💧 Hydration on the Floor</h4>
                          <p className="text-sm text-white/60">
                            Set reminders to drink water between patient rounds
                          </p>
                        </div>
                        <div className="backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                          <h4 className="text-white/90 mb-2">🥗 Nourish Between Shifts</h4>
                          <p className="text-sm text-white/60">
                            Prep meals ahead for rotating schedules
                          </p>
                        </div>
                        <div className="backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                          <h4 className="text-white/90 mb-2">🌙 Sleep Schedule Tips</h4>
                          <p className="text-sm text-white/60">
                            Blackout curtains and white noise for day sleeping
                          </p>
                        </div>
                        <div className="backdrop-blur-sm bg-white/5 rounded-xl p-4 border border-white/10">
                          <h4 className="text-white/90 mb-2">🛑 Set Boundaries</h4>
                          <p className="text-sm text-white/60">
                            It's okay to say no to extra shifts when you need rest
                          </p>
                        </div>
                      </div>
                    </GlassCard>

                    <GlassCard className="text-center">
                      <p className="text-white/80 mb-2">Crisis Support</p>
                      <p className="text-white/60 text-sm mb-3">
                        If you're in crisis, reach out for help
                      </p>
                      <button className="backdrop-blur-md bg-white/20 border border-white/30 rounded-xl px-4 py-2 text-white hover:bg-white/30 transition-all duration-300">
                        Nurse Helpline Resources
                      </button>
                    </GlassCard>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Bottom Navigation */}
          {appState === 'main' && (
            <div className="absolute bottom-0 left-0 right-0 pb-6 px-5">
              <div className="backdrop-blur-xl bg-white/20 border border-white/30 rounded-3xl shadow-2xl p-2">
                <div className="flex items-center justify-around">
                  <button
                    onClick={() => setActiveTab('home')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all duration-300 ${
                      activeTab === 'home' ? 'bg-white/30' : 'hover:bg-white/10'
                    }`}
                  >
                    <Home className={`w-6 h-6 ${activeTab === 'home' ? 'text-white' : 'text-white/60'}`} />
                    <span className={`text-xs ${activeTab === 'home' ? 'text-white' : 'text-white/60'}`}>
                      Home
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveTab('breathe')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all duration-300 ${
                      activeTab === 'breathe' ? 'bg-white/30' : 'hover:bg-white/10'
                    }`}
                  >
                    <Wind className={`w-6 h-6 ${activeTab === 'breathe' ? 'text-white' : 'text-white/60'}`} />
                    <span className={`text-xs ${activeTab === 'breathe' ? 'text-white' : 'text-white/60'}`}>
                      Breathe
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveTab('journal')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all duration-300 ${
                      activeTab === 'journal' ? 'bg-white/30' : 'hover:bg-white/10'
                    }`}
                  >
                    <BookOpen className={`w-6 h-6 ${activeTab === 'journal' ? 'text-white' : 'text-white/60'}`} />
                    <span className={`text-xs ${activeTab === 'journal' ? 'text-white' : 'text-white/60'}`}>
                      Journal
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveTab('resources')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all duration-300 ${
                      activeTab === 'resources' ? 'bg-white/30' : 'hover:bg-white/10'
                    }`}
                  >
                    <Sparkles className={`w-6 h-6 ${activeTab === 'resources' ? 'text-white' : 'text-white/60'}`} />
                    <span className={`text-xs ${activeTab === 'resources' ? 'text-white' : 'text-white/60'}`}>
                      Resources
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Modals */}
      {showNewJournalModal && (
        <NewJournalModal
          onClose={() => setShowNewJournalModal(false)}
          onSave={handleSaveJournal}
        />
      )}
      
      {selectedJournalEntry && (
        <JournalDetailModal
          entry={selectedJournalEntry}
          onClose={() => setSelectedJournalEntry(null)}
        />
      )}
    </div>
  );
}