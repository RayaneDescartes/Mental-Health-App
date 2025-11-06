import { useState } from 'react';
import { Lock, User } from 'lucide-react';
import { GlassCard } from './GlassCard';
import logoImage from 'figma:asset/2024aff3506e90efc74222d9d57d3f6e1c0e2b63.png';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Fake credentials
    if (username === 'nurse' && password === 'care2024') {
      setError('');
      onLogin();
    } else {
      setError('Invalid credentials. Try: nurse / care2024');
    }
  };

  return (
    <div className="h-full flex items-center justify-center px-5 animate-in fade-in duration-500">
      <div className="w-full max-w-sm space-y-6">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <img src={logoImage} alt="NURture Logo" className="w-16 h-16" />
            <h1 className="text-white">NURture</h1>
          </div>
          <p className="text-white/70">Your mental health companion</p>
        </div>

        {/* Login Form */}
        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-white/80 text-sm mb-2 block">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-10 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-white/80 text-sm mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-10 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="text-red-300 text-sm text-center p-2 bg-red-500/20 rounded-lg border border-red-400/30">
                {error}
              </div>
            )}

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="w-full max-w-[200px] bg-white/20 border border-white/30 rounded-xl py-3 text-white hover:bg-white/30 transition-all duration-300"
              >
                Sign In
              </button>
            </div>
          </form>
        </GlassCard>

        {/* Demo Credentials */}
        <GlassCard className="text-center">
          <p className="text-white/60 text-sm mb-2">Demo Credentials</p>
          <p className="text-white/80 text-sm">Username: nurse</p>
          <p className="text-white/80 text-sm">Password: care2024</p>
        </GlassCard>
      </div>
    </div>
  );
}