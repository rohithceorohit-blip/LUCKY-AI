import { useState } from 'react';
import { Trophy, Star, CheckCircle, Search, Play, Filter } from 'lucide-react';
import { CHALLENGES } from '../data/mockData';

export default function Challenges() {
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = CHALLENGES.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase());
    const matchDiff = difficultyFilter === 'All' || c.difficulty === difficultyFilter;
    return matchSearch && matchDiff;
  });

  return (
    <div className="page-container" id="challenges-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
              <Trophy className="text-[#FFD700]" size={28} />
              Coding Challenges
            </h1>
            <p className="text-[#A0A0B8] text-sm mt-1">Solve daily algorithms challenges and scale the leaderboards</p>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B80]" size={16} />
              <input
                type="text"
                placeholder="Search challenges..."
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
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Challenges List Table */}
        <div className="card overflow-x-auto p-0 border border-white/5">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/5 text-[#6B6B80] bg-white/[0.01]">
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Title</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold">Acceptance</th>
                <th className="p-4 font-semibold">Difficulty</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.01] transition-all">
                  <td className="p-4">
                    <CheckCircle className="text-[#10B981]" size={16} />
                  </td>
                  <td className="p-4 font-semibold text-white">
                    {item.title}
                  </td>
                  <td className="p-4 text-[#A0A0B8]">
                    {item.category}
                  </td>
                  <td className="p-4 text-[#A0A0B8]">
                    {item.acceptance}%
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                      item.difficulty === 'Easy' ? 'bg-[#10B981]/15 text-[#10B981]' :
                      item.difficulty === 'Medium' ? 'bg-[#F59E0B]/15 text-[#F59E0B]' :
                      'bg-[#EF4444]/15 text-[#EF4444]'
                    }`}>
                      {item.difficulty}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => window.location.href = `/playground?challenge=${item.id}`}
                      className="p-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-[#FFD700]/30 hover:bg-[#FFD700]/5 text-[#A0A0B8] hover:text-[#FFD700] transition-all"
                    >
                      <Play size={12} fill="currentColor" />
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-[#6B6B80]">
                    No challenges matching filters found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
