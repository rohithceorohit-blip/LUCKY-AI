import { useState } from 'react';
import { Rocket, Star, Heart, Clock, Search, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data/mockData';

export default function Projects() {
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = PROJECTS.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    const matchDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
    return matchSearch && matchDiff;
  });

  return (
    <div className="page-container" id="projects-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
              <Rocket className="text-[#A78BFA]" size={28} />
              Guided Projects
            </h1>
            <p className="text-[#A0A0B8] text-sm mt-1">Build portfolio-ready real-world projects with step-by-step AI guidelines</p>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B80]" size={16} />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input pl-10"
              />
            </div>
            
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-[#A0A0B8] outline-none"
            >
              <option value="All">All Difficulty</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Project Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div key={item.id} className="card flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs">
                  <span className="tag-gold text-[10px]">{item.difficulty}</span>
                  <span className="text-[#6B6B80] flex items-center gap-1">
                    <Clock size={12} /> {item.duration}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FFD700] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A0A0B8] leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {item.tech.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] text-[#6B6B80]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 flex items-center justify-between text-xs">
                <span className="text-[#6B6B80] flex items-center gap-1">
                  <Heart size={14} className="text-red-500 fill-red-500" /> {item.likes} likes
                </span>
                <button
                  onClick={() => window.location.href = `/playground?project=${item.id}`}
                  className="text-purple-400 font-semibold flex items-center gap-1 group-hover:text-[#FFD700] transition-colors"
                >
                  Build Project <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-[#6B6B80] text-sm">
              No projects matching filters found.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
