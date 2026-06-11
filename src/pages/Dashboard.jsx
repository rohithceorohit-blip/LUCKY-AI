import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, BookOpen, Trophy, Flame, Star, Target, Award, ArrowRight, Calendar, Zap, Clock, Code2, Brain, TrendingUp, ChevronRight } from 'lucide-react';
import { MOCK_USER } from '../data/mockData';

const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function SkillBar({ label, value, color }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-[#A0A0B8]">{label}</span>
        <span className="text-white font-medium">{value}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color, trend }) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center`} style={{ background: `${color}15` }}>
        <span style={{ color }}>{icon}</span>
      </div>
      <div className="flex-1">
        <p className="text-[#6B6B80] text-xs mb-0.5">{label}</p>
        <p className="text-white text-xl font-bold">{value}</p>
      </div>
      {trend && (
        <span className="text-xs text-[#10B981] flex items-center gap-0.5">
          <TrendingUp size={12} /> {trend}
        </span>
      )}
    </div>
  );
}

export default function Dashboard() {
  const user = MOCK_USER;
  const [activeTab, setActiveTab] = useState('overview');

  // Generate mock streak data (last 12 weeks)
  const streakData = Array.from({ length: 84 }, (_, i) => ({
    day: i,
    active: Math.random() > 0.35,
    intensity: Math.floor(Math.random() * 4),
  }));

  return (
    <div className="page-container bg-gradient-to-b from-[#0A0A0F] to-[#0E0E18]" id="dashboard-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="glass-strong p-6 sm:p-8 mb-8 relative overflow-hidden" id="welcome-banner">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-[#FFD700]/5 pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">{user.avatar}</span>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold">
                    Welcome back, <span className="gradient-text-gold">{user.name}</span>!
                  </h1>
                  <p className="text-[#A0A0B8] text-sm">Keep up the momentum. You're on a {user.streak}-day streak! 🔥</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-center px-4 py-2 glass rounded-xl">
                <p className="text-xs text-[#A0A0B8]">Level</p>
                <p className="text-xl font-bold gradient-text-gold-purple">{user.level}</p>
              </div>
              <div className="text-center px-4 py-2 glass rounded-xl">
                <p className="text-xs text-[#A0A0B8]">XP</p>
                <p className="text-xl font-bold text-[#FFD700]">{user.xp.toLocaleString()}</p>
              </div>
              <div className="text-center px-4 py-2 glass rounded-xl">
                <p className="text-xs text-[#A0A0B8]">Rank</p>
                <p className="text-xl font-bold text-[#A78BFA]">#{user.rank}</p>
              </div>
            </div>
          </div>
          {/* XP Progress Bar */}
          <div className="relative mt-6">
            <div className="flex items-center justify-between text-xs text-[#6B6B80] mb-1">
              <span>Level {user.level}</span>
              <span>{user.xp % 500}/500 XP to Level {user.level + 1}</span>
            </div>
            <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[#FFD700] to-[#7C3AED]" style={{ width: `${(user.xp % 500) / 5}%` }} />
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={<Flame size={22} />} label="Day Streak" value={user.streak} color="#F59E0B" trend="+2" />
          <StatCard icon={<BookOpen size={22} />} label="Courses Done" value={`${user.coursesCompleted}/${user.totalCourses}`} color="#7C3AED" />
          <StatCard icon={<Trophy size={22} />} label="Challenges" value={user.challengesSolved} color="#10B981" trend="+5" />
          <StatCard icon={<Star size={22} />} label="Plan" value={user.plan} color="#FFD700" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2/3) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skill Analytics */}
            <div className="card" id="skill-analytics">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <BarChart3 size={18} className="text-[#A78BFA]" /> Skill Analytics
                </h3>
                <span className="tag text-xs">Updated today</span>
              </div>
              <div className="space-y-4">
                <SkillBar label="HTML & CSS" value={user.skills.html_css} color="#E34F26" />
                <SkillBar label="Python" value={user.skills.python} color="#3776AB" />
                <SkillBar label="JavaScript" value={user.skills.javascript} color="#F7DF1E" />
                <SkillBar label="DSA" value={user.skills.dsa} color="#FF6B6B" />
                <SkillBar label="SQL" value={user.skills.sql} color="#4479A1" />
                <SkillBar label="Java" value={user.skills.java} color="#ED8B00" />
              </div>
            </div>

            {/* Streak Heatmap */}
            <div className="card" id="streak-heatmap">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Calendar size={18} className="text-[#10B981]" /> Learning Streak
                </h3>
                <span className="text-sm text-[#A0A0B8]">Last 12 weeks</span>
              </div>
              <div className="flex gap-1 flex-wrap">
                {streakData.map((d, i) => (
                  <div
                    key={i}
                    className="w-3.5 h-3.5 rounded-sm transition-colors"
                    title={d.active ? `Active (intensity: ${d.intensity})` : 'Inactive'}
                    style={{
                      background: d.active
                        ? d.intensity >= 3 ? '#FFD700' : d.intensity >= 2 ? '#7C3AED' : '#5B21B6'
                        : 'rgba(255,255,255,0.04)',
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 mt-3 text-xs text-[#6B6B80]">
                <span>Less</span>
                {['rgba(255,255,255,0.04)', '#5B21B6', '#7C3AED', '#FFD700'].map((c, i) => (
                  <div key={i} className="w-3 h-3 rounded-sm" style={{ background: c }} />
                ))}
                <span>More</span>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="card" id="ai-recommendations">
              <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                <Brain size={18} className="text-[#FFD700]" /> AI Recommendations
              </h3>
              <div className="space-y-3">
                {[
                  { title: 'Practice Java Arrays', desc: 'Your Java skills need attention. Try 5 array challenges today.', icon: '☕', action: '/challenges' },
                  { title: 'Review SQL Joins', desc: 'Revisit JOIN operations — your quiz score dropped to 60%.', icon: '🗄️', action: '/ai-teacher' },
                  { title: 'Start System Design', desc: 'You\'re ready for System Design! Begin with URL Shortener.', icon: '🏗️', action: '/languages' },
                ].map((rec, i) => (
                  <Link key={i} to={rec.action} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-purple-500/20 transition-all group">
                    <span className="text-2xl">{rec.icon}</span>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{rec.title}</p>
                      <p className="text-[#6B6B80] text-xs">{rec.desc}</p>
                    </div>
                    <ChevronRight size={16} className="text-[#6B6B80] group-hover:text-[#FFD700] transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (1/3) */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="card" id="recent-activity">
              <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                <Clock size={18} className="text-[#A78BFA]" /> Recent Activity
              </h3>
              <div className="space-y-3">
                {user.recentActivity.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                    <span className="text-xl">{a.icon}</span>
                    <div className="flex-1">
                      <p className="text-white text-sm">{a.title}</p>
                      <p className="text-[#6B6B80] text-xs">{a.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div className="card" id="certificates">
              <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                <Award size={18} className="text-[#FFD700]" /> Certificates
              </h3>
              <div className="space-y-3">
                {user.certificates.map((cert, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-[#FFD700]/5 to-purple-500/5 border border-[#FFD700]/10">
                    <span className="text-xl">{cert.icon}</span>
                    <div>
                      <p className="text-white text-sm font-medium">{cert.title}</p>
                      <p className="text-[#6B6B80] text-xs">{cert.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement Badges */}
            <div className="card" id="badges">
              <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                <Zap size={18} className="text-[#10B981]" /> Badges
              </h3>
              <div className="grid grid-cols-4 gap-3">
                {user.badges.map((badge, i) => (
                  <div
                    key={i}
                    className={`text-center py-3 rounded-xl border transition-all ${
                      badge.earned
                        ? 'bg-white/[0.03] border-[#FFD700]/20 hover:border-[#FFD700]/40'
                        : 'bg-white/[0.01] border-white/5 opacity-40 grayscale'
                    }`}
                    title={badge.title}
                  >
                    <span className="text-2xl">{badge.icon}</span>
                    <p className="text-[#A0A0B8] text-[10px] mt-1 truncate px-1">{badge.title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card" id="quick-actions">
              <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'AI Chat', icon: '💬', path: '/ai-chatbot' },
                  { label: 'Quiz', icon: '📝', path: '/ai-quiz' },
                  { label: 'Playground', icon: '💻', path: '/playground' },
                  { label: 'Interview', icon: '🎯', path: '/ai-interview' },
                ].map((action) => (
                  <Link
                    key={action.label}
                    to={action.path}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-purple-500/20 transition-all"
                  >
                    <span className="text-2xl">{action.icon}</span>
                    <span className="text-xs text-[#A0A0B8]">{action.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
