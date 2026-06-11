import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Zap, Code2, Brain, Star, ChevronRight, Bot, BookOpen, Trophy, Rocket } from 'lucide-react';
import { AI_FEATURES, STATS, TESTIMONIALS, ALL_LANGUAGES } from '../data/mockData';

/* ====== Animated Counter ====== */
function AnimatedCounter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = Date.now();
        const tick = () => {
          const progress = Math.min((Date.now() - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * end));
          if (progress < 1) requestAnimationFrame(tick);
        };
        tick();
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ====== Typing Effect ====== */
function TypingText({ texts, speed = 80, pause = 2000 }) {
  const [displayed, setDisplayed] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.substring(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pause);
        } else {
          setCharIndex(charIndex + 1);
        }
      } else {
        setDisplayed(current.substring(0, charIndex));
        if (charIndex === 0) {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        } else {
          setCharIndex(charIndex - 1);
        }
      }
    }, isDeleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, speed, pause]);

  return (
    <span className="gradient-text-gold-purple">
      {displayed}
      <span className="inline-block w-0.5 h-8 sm:h-10 bg-[#FFD700] ml-1 animate-pulse align-middle" />
    </span>
  );
}

/* ====== Floating Orb ====== */
function GlowOrb() {
  return (
    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-br from-purple-500/20 to-gold-400/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-purple-500/20 animate-spin-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-[#FFD700]/10 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
    </div>
  );
}

export default function Home() {
  return (
    <div className="page-container">
      {/* === HERO === */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden" id="hero">
        <GlowOrb />
        {/* Particles */}
        <div className="particles-bg">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${6 + Math.random() * 8}s`,
                background: i % 3 === 0 ? 'rgba(255,215,0,0.3)' : 'rgba(124,58,237,0.3)',
              }}
            />
          ))}
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-[#A0A0B8] mb-8 animate-fade-in-up">
            <Sparkles size={14} className="text-[#FFD700]" />
            <span>AI-Powered Coding Education Platform</span>
            <ChevronRight size={14} />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Learn to Code with{' '}
            <br className="hidden sm:block" />
            <TypingText texts={['AI Intelligence', 'Expert Mentors', 'Smart Practice', 'Your Own Pace']} />
          </h1>

          <p className="text-lg sm:text-xl text-[#A0A0B8] max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Master programming through personalized AI teachers, interactive coding challenges,
            and intelligent mentorship. From beginner to software engineer.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/register" className="btn-primary text-base px-8 py-4 rounded-xl" id="hero-cta-start">
              <Rocket size={20} /> Start Learning Free
            </Link>
            <Link to="/playground" className="btn-secondary text-base px-8 py-4 rounded-xl" id="hero-cta-playground">
              <Play size={20} /> Try Playground
            </Link>
          </div>

          {/* Trust Bar */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[#6B6B80] animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <span className="flex items-center gap-1"><Star size={14} className="text-[#FFD700] fill-[#FFD700]" /> 4.9/5 Rating</span>
            <span>•</span>
            <span>250,000+ Students</span>
            <span>•</span>
            <span>15+ Languages</span>
            <span>•</span>
            <span>Free to Start</span>
          </div>
        </div>
      </section>

      {/* === STATS === */}
      <section className="relative py-16 border-y border-white/5 bg-gradient-to-r from-[#0E0E18] via-[#0A0A0F] to-[#0E0E18]" id="stats-section">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-black gradient-text-gold-purple mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[#A0A0B8] text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === AI FEATURES === */}
      <section className="section" id="features-section">
        <div className="text-center mb-14">
          <span className="tag mb-4 inline-flex">
            <Brain size={14} className="mr-1.5" /> Powered by AI
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            8 Intelligent AI Features
          </h2>
          <p className="text-[#A0A0B8] max-w-xl mx-auto">
            Our AI-powered tools adapt to your learning style and help you master programming faster than ever.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AI_FEATURES.map((feature, i) => (
            <Link
              key={feature.id}
              to={feature.link}
              className="card group animate-fade-in-up"
              style={{ animationDelay: `${i * 0.05}s` }}
              id={`feature-${feature.id}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{feature.title}</h3>
              <p className="text-[#A0A0B8] text-sm leading-relaxed">{feature.desc}</p>
              <div className="mt-4 flex items-center gap-1 text-[#FFD700] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* === LANGUAGES === */}
      <section className="section bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" id="languages-section">
        <div className="text-center mb-14">
          <span className="tag-gold mb-4 inline-flex">
            <Code2 size={14} className="mr-1.5" /> 15+ Languages
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Master Any Programming Language
          </h2>
          <p className="text-[#A0A0B8] max-w-xl mx-auto">
            From Python to System Design — structured courses with AI-powered lessons for every skill level.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {ALL_LANGUAGES.map((lang, i) => (
            <Link
              key={lang.id}
              to="/languages"
              className="card text-center group py-6 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.03}s` }}
              id={`lang-${lang.id}`}
            >
              <div className="text-4xl mb-3">{lang.icon}</div>
              <h4 className="text-white font-semibold text-sm mb-1">{lang.name}</h4>
              <p className="text-[#6B6B80] text-xs">{lang.lessons} lessons</p>
              <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full" style={{ background: `${lang.color}20`, color: lang.color }}>
                {lang.level}
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/languages" className="btn-secondary" id="view-all-languages">
            View All Courses <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section className="section" id="how-it-works">
        <div className="text-center mb-14">
          <span className="tag mb-4 inline-flex">
            <Zap size={14} className="mr-1.5" /> How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Your Path to Mastery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: '01', icon: <BookOpen size={28} />, title: 'Choose Your Path', desc: 'Select a language and skill level. Our AI creates a personalized curriculum.' },
            { step: '02', icon: <Brain size={28} />, title: 'Learn with AI', desc: 'Interactive lessons with AI explanations, examples, and real-time Q&A.' },
            { step: '03', icon: <Code2 size={28} />, title: 'Practice & Build', desc: 'Code in our playground, solve challenges, and build real-world projects.' },
            { step: '04', icon: <Trophy size={28} />, title: 'Get Certified', desc: 'Earn certificates, ace interviews, and launch your tech career.' },
          ].map((item, i) => (
            <div key={item.step} className="relative text-center animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="text-6xl font-black gradient-text-gold-purple opacity-20 mb-2">{item.step}</div>
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#7C3AED]/20 to-[#FFD700]/10 border border-white/10 flex items-center justify-center text-[#A78BFA] mb-4">
                {item.icon}
              </div>
              <h4 className="text-white font-semibold mb-2">{item.title}</h4>
              <p className="text-[#A0A0B8] text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === TESTIMONIALS === */}
      <section className="section bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" id="testimonials-section">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Loved by <span className="gradient-text-gold">250,000+</span> Students
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-[#FFD700] fill-[#FFD700]" />
                ))}
              </div>
              <p className="text-[#A0A0B8] text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                <span className="text-2xl">{t.avatar}</span>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-[#6B6B80] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === CTA === */}
      <section className="section" id="cta-section">
        <div className="relative glass-strong p-10 sm:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-[#FFD700]/5 pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Start Your Coding Journey?
            </h2>
            <p className="text-[#A0A0B8] max-w-xl mx-auto mb-8">
              Join 250,000+ students learning with AI. Free to start, no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary text-base px-10 py-4" id="cta-register">
                <Sparkles size={18} /> Start Learning Free
              </Link>
              <Link to="/pricing" className="btn-secondary text-base px-10 py-4" id="cta-pricing">
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
