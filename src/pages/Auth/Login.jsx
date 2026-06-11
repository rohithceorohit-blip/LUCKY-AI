import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogIn, Sparkles, AlertCircle } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'rohit@example.com' && password === 'password') {
      window.location.href = '/dashboard';
    } else {
      setError('Invalid email or password. Use: rohit@example.com / password');
    }
  };

  return (
    <div className="page-container flex items-center justify-center min-h-[80vh]" id="login-page">
      <div className="card w-full max-w-sm animate-fade-in-up">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-xl font-bold text-white">Sign In</h1>
          <p className="text-[#A0A0B8] text-xs mt-1">Access your personalized learning dashboards</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-center gap-2">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Email Address</label>
            <input
              type="email"
              required
              placeholder="e.g. rohit@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              id="login-email"
            />
          </div>

          <div>
            <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              id="login-password"
            />
          </div>

          <button type="submit" className="btn-primary w-full justify-center">
            <LogIn size={14} /> Sign In
          </button>
        </form>

        {/* OAuth Divider */}
        <div className="my-6 flex items-center justify-between text-xs text-[#6B6B80]">
          <div className="w-[40%] h-[1px] bg-white/5" />
          <span>OR</span>
          <div className="w-[40%] h-[1px] bg-white/5" />
        </div>

        <button
          onClick={() => window.location.href = '/dashboard'}
          className="w-full py-2.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all"
        >
          <Sparkles size={14} className="text-[#FFD700]" /> Sign In with Google
        </button>

        <p className="text-center text-xs text-[#6B6B80] mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-purple-400 hover:text-white transition-colors">
            Register now
          </Link>
        </p>

      </div>
    </div>
  );
}
