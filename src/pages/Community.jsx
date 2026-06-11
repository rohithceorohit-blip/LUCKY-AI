import { useState } from 'react';
import { Users, Star, Award, MessageSquare, Trophy, Flame, Play } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export default function Community() {
  const [activeTab, setActiveTab] = useState('forums');

  const forumThreads = [
    { title: 'How to optimize recursion in Python algorithms?', author: 'David L.', replies: 14, category: 'Python' },
    { title: 'React Server Components: standard best practices', author: 'Clara K.', replies: 28, category: 'React' },
    { title: 'Preparing for system design FAANG interviews', author: 'Alex H.', replies: 42, category: 'Career' },
  ];

  const rankings = [
    { rank: 1, name: 'Aria Carter', score: 14200, avatar: '🥇' },
    { rank: 2, name: 'Lucas Scott', score: 12900, avatar: '🥈' },
    { rank: 3, name: 'Emma Vance', score: 11500, avatar: '🥉' },
  ];

  return (
    <div className="page-container" id="community-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Top Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl font-extrabold text-white flex items-center justify-center gap-2">
            <Users className="text-[#A78BFA]" size={28} />
            Luxora Community
          </h1>
          <p className="text-[#A0A0B8] text-sm mt-1">Connect, compete, and share coding roadmaps with other programmers</p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 border-b border-white/5 pb-4 mb-8">
          {['forums', 'competitions', 'leaderboards'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
                activeTab === tab
                  ? 'bg-purple-500/10 border border-purple-500/20 text-white'
                  : 'text-[#A0A0B8] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Forums List */}
        {activeTab === 'forums' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-bold text-white mb-2">Discussion Threads</h2>
              {forumThreads.map((thread, idx) => (
                <div key={idx} className="card p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-[#A0A0B8] flex-shrink-0">
                    <MessageSquare size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-white truncate hover:text-[#FFD700] transition-all cursor-pointer">
                      {thread.title}
                    </h3>
                    <p className="text-[#6B6B80] text-[10px] mt-1">Started by {thread.author} • {thread.category}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs text-[#A0A0B8]">{thread.replies} replies</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white mb-2">Trending Groups</h2>
              <div className="card space-y-3">
                {['Python Masters', 'React Developers', 'DSA Bootcampers'].map((group, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs">
                    <span className="text-white font-medium">{group}</span>
                    <button className="text-purple-400 font-semibold hover:text-[#FFD700] transition-colors">Join Group</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Competitions */}
        {activeTab === 'competitions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
            {[
              { title: 'Weekly Algo Battle #12', date: 'June 14th, 2026', type: 'Algorithms', prize: '$200 Amazon Card' },
              { title: 'Web App Hackathon', date: 'June 28th, 2026', type: 'Full-Stack', prize: 'Pro Plan Subscription' },
            ].map((comp, idx) => (
              <div key={idx} className="card flex flex-col justify-between p-6">
                <div>
                  <span className="tag-gold text-[9px] mb-3 inline-block">Active Registration</span>
                  <h3 className="text-base font-bold text-white mb-2">{comp.title}</h3>
                  <p className="text-[#A0A0B8] text-xs leading-relaxed mb-4">
                    Compete on dynamic system structures against other learners. Prize: {comp.prize}.
                  </p>
                </div>
                <div className="border-t border-white/5 pt-4 flex items-center justify-between text-xs">
                  <span className="text-[#6B6B80]">{comp.date}</span>
                  <button className="btn-primary py-1.5 px-4 text-[10px] rounded-lg">Register</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Leaderboards */}
        {activeTab === 'leaderboards' && (
          <div className="card max-w-xl mx-auto animate-fade-in-up">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 justify-center">
              <Trophy className="text-[#FFD700]" size={20} />
              Global Rankings
            </h2>
            <div className="space-y-3">
              {rankings.map((user) => (
                <div key={user.rank} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{user.avatar}</span>
                    <span className="font-semibold text-white">{user.name}</span>
                  </div>
                  <span className="font-bold text-[#FFD700]">{user.score.toLocaleString()} XP</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
