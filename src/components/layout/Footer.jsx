import { Link } from 'react-router-dom';
import { Code2, Mail, Heart } from 'lucide-react';

const FOOTER_LINKS = {
  'Platform': [
    { label: 'AI Teacher', path: '/ai-teacher' },
    { label: 'AI Chatbot', path: '/ai-chatbot' },
    { label: 'AI Coding Mentor', path: '/ai-mentor' },
    { label: 'Coding Playground', path: '/playground' },
    { label: 'Challenges', path: '/challenges' },
  ],
  'Learn': [
    { label: 'Python', path: '/languages' },
    { label: 'JavaScript', path: '/languages' },
    { label: 'Java', path: '/languages' },
    { label: 'Data Structures', path: '/languages' },
    { label: 'System Design', path: '/languages' },
  ],
  'Company': [
    { label: 'About Us', path: '/about' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Contact', path: '/contact' },
    { label: 'Community', path: '/community' },
    { label: 'Careers', path: '/about' },
  ],
  'Resources': [
    { label: 'Blog', path: '/community' },
    { label: 'Documentation', path: '/about' },
    { label: 'API Reference', path: '/about' },
    { label: 'Privacy Policy', path: '/about' },
    { label: 'Terms of Service', path: '/about' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0A0F] border-t border-white/5 mt-auto" id="footer">
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#7C3AED] flex items-center justify-center text-black font-bold">
                <Code2 size={20} />
              </div>
              <span className="font-bold text-lg">
                <span className="gradient-text-gold">Luxora</span>{' '}
                <span className="text-white">Code</span>{' '}
                <span className="gradient-text-purple">AI</span>
              </span>
            </Link>
            <p className="text-[#A0A0B8] text-sm leading-relaxed mb-6 max-w-xs">
              World-class AI-powered coding education. Learn programming with intelligent tutors, build projects, and prepare for your dream career.
            </p>
            <div className="flex items-center gap-3">
              {[
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  ), 
                  label: 'GitHub' 
                },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  ), 
                  label: 'Twitter' 
                },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  ), 
                  label: 'LinkedIn' 
                },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.163c-.272-1.018-1.077-1.819-2.096-2.092-1.849-.497-9.402-.497-9.402-.497s-7.554 0-9.403.497c-1.018.273-1.824 1.074-2.096 2.092-.497 1.849-.497 5.712-.497 5.712s0 3.863.497 5.713c.272 1.018 1.078 1.815 2.096 2.088 1.849.5 9.403.5 9.403.5s7.553 0 9.402-.5c1.019-.273 1.824-1.07 2.096-2.088.498-1.85.498-5.713.498-5.713s0-3.863-.498-5.712zM9.563 15.358V8.416l6.121 3.471-6.121 3.471z"/>
                    </svg>
                  ), 
                  label: 'YouTube' 
                },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-[#A0A0B8] hover:text-[#FFD700] hover:border-[#FFD700]/30 hover:bg-[#FFD700]/5 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-[#A0A0B8] hover:text-[#FFD700] text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass p-6 sm:p-8 mb-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <div className="flex-1 text-center sm:text-left">
            <h4 className="text-white font-semibold text-base mb-1">Stay in the loop</h4>
            <p className="text-[#A0A0B8] text-sm">Get weekly coding tips, AI updates, and learning resources.</p>
          </div>
          <div className="flex w-full sm:w-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="input flex-1 sm:w-64"
              id="footer-email"
            />
            <button className="btn-primary whitespace-nowrap" id="footer-subscribe">
              <Mail size={16} /> Subscribe
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6B6B80]">
          <p>© 2025 Luxora Code AI. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500 fill-red-500" /> using AI
          </p>
        </div>
      </div>
    </footer>
  );
}
