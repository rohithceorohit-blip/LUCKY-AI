import { useState } from 'react';
import { BookOpen, Sparkles, Star, Search, ChevronRight } from 'lucide-react';
import { LANGUAGES } from '../data/mockData';

export default function Languages() {
  const [activeTab, setActiveTab] = useState('beginner');
  const [search, setSearch] = useState('');

  const list = LANGUAGES[activeTab] || [];
  const filtered = list.filter(lang =>
    lang.name.toLowerCase().includes(search.toLowerCase()) ||
    lang.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container" id="languages-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Programming Courses</h1>
            <p className="text-[#A0A0B8] text-sm mt-1">Explore interactive structured curricula adaptively guided by AI mentors</p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B80]" size={16} />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
              id="languages-search"
            />
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex gap-2 border-b border-white/5 pb-4 mb-8">
          {['beginner', 'intermediate', 'advanced'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
                activeTab === tab
                  ? 'bg-purple-500/10 border border-purple-500/20 text-white'
                  : 'text-[#A0A0B8] hover:text-white'
              }`}
            >
              {tab} Level
            </button>
          ))}
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((lang) => (
            <div key={lang.id} className="card group flex flex-col justify-between" id={`course-card-${lang.id}`}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{lang.icon}</span>
                  <span className="tag-gold text-[10px]">{lang.level}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FFD700] transition-colors">
                  {lang.name}
                </h3>
                <p className="text-xs text-[#A0A0B8] leading-relaxed mb-6">
                  {lang.desc}
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 flex items-center justify-between text-xs">
                <span className="text-[#6B6B80]">{lang.lessons} Lessons • {lang.students} students</span>
                <button
                  onClick={() => window.location.href = `/ai-teacher?lang=${lang.id}`}
                  className="text-purple-400 font-semibold flex items-center gap-1 group-hover:text-[#FFD700] transition-colors"
                >
                  Start Course <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-[#6B6B80] text-sm">
              No courses match your query filter.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
