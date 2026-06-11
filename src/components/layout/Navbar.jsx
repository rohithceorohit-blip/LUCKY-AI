import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Sparkles, Code2, User, LogIn } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  {
    label: 'Learn', children: [
      { label: '🌐 Programming Languages', path: '/languages' },
      { label: '🎓 AI Teacher', path: '/ai-teacher' },
      { label: '💬 AI Chatbot', path: '/ai-chatbot' },
      { label: '📝 AI Quiz Generator', path: '/ai-quiz' },
      { label: '🎙️ AI Voice Teacher', path: '/ai-voice' },
    ]
  },
  {
    label: 'Practice', children: [
      { label: '💻 Coding Playground', path: '/playground' },
      { label: '🏆 Challenges', path: '/challenges' },
      { label: '🚀 Projects', path: '/projects' },
    ]
  },
  {
    label: 'AI Tools', children: [
      { label: '🔍 AI Coding Mentor', path: '/ai-mentor' },
      { label: '📅 AI Study Planner', path: '/ai-study-planner' },
      { label: '🎯 AI Interview Coach', path: '/ai-interview' },
      { label: '📊 Progress Analyzer', path: '/dashboard' },
    ]
  },
  { label: 'Community', path: '/community' },
  { label: 'Pricing', path: '/pricing' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group" id="nav-logo">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#7C3AED] flex items-center justify-center text-black font-bold text-sm transition-transform group-hover:scale-110">
              <Code2 size={20} />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight">
                <span className="gradient-text-gold">Luxora</span>{' '}
                <span className="text-white">Code</span>{' '}
                <span className="gradient-text-purple">AI</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      openDropdown === link.label
                        ? 'text-white bg-white/5'
                        : 'text-[#A0A0B8] hover:text-white'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-56 py-2 rounded-xl bg-[#1A1A2E]/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            location.pathname === child.path
                              ? 'text-[#FFD700] bg-white/5'
                              : 'text-[#A0A0B8] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-[#FFD700] bg-white/5'
                      : 'text-[#A0A0B8] hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/login" className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#A0A0B8] hover:text-white transition-colors" id="nav-login">
              <LogIn size={16} /> Sign In
            </Link>
            <Link
              to="/register"
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#0A0A0F] hover:shadow-lg hover:shadow-[#FFD700]/20 transition-all hover:-translate-y-0.5"
              id="nav-register"
            >
              <Sparkles size={16} /> Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            id="nav-mobile-toggle"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#0E0E18]/98 backdrop-blur-xl border-t border-white/5">
          <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    className="flex items-center justify-between w-full px-3 py-3 text-sm font-medium text-[#A0A0B8] hover:text-white"
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                  </button>
                  {openDropdown === link.label && (
                    <div className="pl-4 space-y-1">
                      {link.children.map((child) => (
                        <Link key={child.path} to={child.path} className="block px-3 py-2.5 text-sm text-[#A0A0B8] hover:text-white hover:bg-white/5 rounded-lg">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.path} to={link.path} className={`block px-3 py-3 text-sm font-medium rounded-lg ${location.pathname === link.path ? 'text-[#FFD700] bg-white/5' : 'text-[#A0A0B8] hover:text-white'}`}>
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-4 border-t border-white/5 space-y-2">
              <Link to="/login" className="block w-full text-center px-4 py-3 text-sm font-medium text-white border border-white/10 rounded-xl hover:bg-white/5">Sign In</Link>
              <Link to="/register" className="block w-full text-center px-4 py-3 text-sm font-bold rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#0A0A0F]">Get Started</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
