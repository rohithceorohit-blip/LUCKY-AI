import { Sparkles, Code2, Globe, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="page-container" id="about-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        
        {/* Story Section */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-extrabold text-white">Our Mission</h1>
          <p className="text-[#A0A0B8] text-sm leading-relaxed max-w-2xl mx-auto">
            At Luxora Code AI, we believe high-quality coding education should be universally accessible. 
            By combining state-of-the-art AI systems with interactive compilers, we provide personalized 
            mentorship to students worldwide.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { icon: <Code2 size={24} className="text-[#FFD700]" />, title: 'Interactive Learning', desc: 'Write, run, and compile code in real-time right inside the browser.' },
            { icon: <Sparkles size={24} className="text-[#A78BFA]" />, title: 'AI Guided Tutors', desc: 'Instantly explain syntax, review formatting, and suggest optimizations.' },
            { icon: <Globe size={24} className="text-[#3B82F6]" />, title: 'Global Community', desc: 'Join other programmers in competitive hackathons and forum discussions.' },
          ].map((item, idx) => (
            <div key={idx} className="card p-6 space-y-3">
              <div className="mx-auto w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-semibold text-white text-sm">{item.title}</h3>
              <p className="text-xs text-[#A0A0B8] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Tech details */}
        <div className="card text-center bg-white/[0.02]">
          <h2 className="text-lg font-bold text-white mb-2">Technical Foundations</h2>
          <p className="text-xs text-[#A0A0B8] max-w-xl mx-auto mb-6">
            Luxora Code AI uses OpenAI GPT and Gemini model structures to power natural voice and chatbot tutors. 
            The browser environment uses sandboxed judges to safely execute client code.
          </p>
          <div className="flex justify-center gap-6 text-[10px] text-[#6B6B80]">
            <span>FastAPI Python Backend</span>
            <span>•</span>
            <span>React + Tailwind Frontend</span>
            <span>•</span>
            <span>PostgreSQL Data Store</span>
          </div>
        </div>

      </div>
    </div>
  );
}
