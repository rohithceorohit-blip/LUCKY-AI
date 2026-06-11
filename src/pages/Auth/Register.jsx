import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Sparkles } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });

  const handleRegister = (e) => {
    e.preventDefault();
    window.location.href = '/dashboard';
  };

  return (
    <div className="page-container flex items-center justify-center min-h-[80vh]" id="register-page">
      <div className="card w-full max-w-sm animate-fade-in-up">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-xl font-bold text-white">Create Account</h1>
          <p className="text-[#A0A0B8] text-xs mt-1">Start learning programming with AI models today</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Rohit"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input"
              id="register-name"
            />
          </div>

          <div>
            <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Email Address</label>
            <input
              type="email"
              required
              placeholder="e.g. rohit@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input"
              id="register-email"
            />
          </div>

          <div>
            <label className="text-xs text-[#A0A0B8] font-semibold mb-1 block">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="input"
              id="register-password"
            />
          </div>

          <button type="submit" className="btn-primary w-full justify-center">
            <UserPlus size={14} /> Create Account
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
          <Sparkles size={14} className="text-[#FFD700]" /> Sign Up with Google
        </button>

        <p className="text-center text-xs text-[#6B6B80] mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-white transition-colors">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}
