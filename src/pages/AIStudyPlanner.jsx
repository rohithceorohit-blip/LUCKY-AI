import { useState } from 'react';
import { Calendar, Clock, Plus, Target, Check, Sparkles, AlertCircle, Award } from 'lucide-react';

export default function AIStudyPlanner() {
  const [targetLang, setTargetLang] = useState('python');
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [timelineWeeks, setTimelineWeeks] = useState(6);
  const [plannerState, setPlannerState] = useState('config'); // config, active
  const [plan, setPlan] = useState([]);

  const generatePlan = () => {
    // Generate simulated weekly curriculum
    const generated = Array.from({ length: timelineWeeks }, (_, idx) => ({
      week: idx + 1,
      title: `Week ${idx + 1}: Core Mastery`,
      topics: [
        `Module ${idx * 2 + 1} - Logic Structures & Complex Functions`,
        `Module ${idx * 2 + 2} - Problem Solving and Basic Algorithms`
      ],
      completed: idx < 1, // first week completed for demo
    }));
    setPlan(generated);
    setPlannerState('active');
  };

  const toggleWeek = (idx) => {
    const updated = [...plan];
    updated[idx].completed = !updated[idx].completed;
    setPlan(updated);
  };

  return (
    <div className="page-container" id="study-planner-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* Configuration Form */}
        {plannerState === 'config' && (
          <div className="card max-w-xl mx-auto animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white">
                <Calendar size={20} />
              </div>
              <div>
                <h1 className="text-xl font-bold">AI Study Planner</h1>
                <p className="text-[#A0A0B8] text-sm">Generate customizable learning roadmap schedules using AI</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-xs text-[#A0A0B8] font-semibold mb-2 block">What do you want to learn?</label>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="input"
                >
                  <option value="python">🐍 Python for AI development</option>
                  <option value="javascript">⚡ Web Development with React</option>
                  <option value="dsa">🧮 Data Structures & Algorithms</option>
                  <option value="system-design">🏗️ System Design Architecture</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-[#A0A0B8] font-semibold mb-2 block">Weekly Commitment</label>
                <div className="grid grid-cols-3 gap-3">
                  {[5, 10, 20].map((hours) => (
                    <button
                      key={hours}
                      type="button"
                      onClick={() => setWeeklyHours(hours)}
                      className={`py-2 rounded-xl border text-sm font-semibold transition-all ${
                        weeklyHours === hours
                          ? 'bg-[#7C3AED]/20 border-purple-500 text-white'
                          : 'bg-white/5 border-white/5 text-[#A0A0B8] hover:bg-white/10'
                      }`}
                    >
                      {hours} hrs / week
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-[#A0A0B8] font-semibold mb-2 block">Roadmap Timeline</label>
                <div className="grid grid-cols-3 gap-3">
                  {[4, 6, 12].map((weeks) => (
                    <button
                      key={weeks}
                      type="button"
                      onClick={() => setTimelineWeeks(weeks)}
                      className={`py-2 rounded-xl border text-sm font-semibold transition-all ${
                        timelineWeeks === weeks
                          ? 'bg-[#7C3AED]/20 border-purple-500 text-white'
                          : 'bg-white/5 border-white/5 text-[#A0A0B8] hover:bg-white/10'
                      }`}
                    >
                      {weeks} Weeks
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={generatePlan} className="btn-primary w-full justify-center mt-4">
                <Sparkles size={16} /> Create My Custom Study Plan
              </button>
            </div>
          </div>
        )}

        {/* Plan Display Panel */}
        {plannerState === 'active' && plan.length > 0 && (
          <div className="space-y-6 animate-fade-in-up">
            
            {/* Header info */}
            <div className="card flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-xl font-bold flex items-center gap-2">
                  <Target className="text-[#FFD700]" size={22} />
                  Your Study Roadmap
                </h1>
                <p className="text-[#A0A0B8] text-xs mt-1">Goal: Mastering {targetLang} at {weeklyHours} hours per week</p>
              </div>
              <button onClick={() => setPlannerState('config')} className="btn-secondary py-1.5 px-4 text-xs">
                Edit Goal
              </button>
            </div>

            {/* Timeline cards */}
            <div className="space-y-4">
              {plan.map((item, idx) => (
                <div
                  key={idx}
                  className={`card flex items-start gap-4 transition-all ${
                    item.completed ? 'bg-[#10B981]/5 border-[#10B981]/20' : ''
                  }`}
                >
                  <button
                    onClick={() => toggleWeek(idx)}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-1 transition-all ${
                      item.completed
                        ? 'bg-[#10B981] border-[#10B981] text-white'
                        : 'border-white/20 text-transparent hover:border-white/40'
                    }`}
                  >
                    <Check size={14} />
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className={`font-semibold ${item.completed ? 'text-[#6B6B80] line-through' : 'text-white'}`}>
                        {item.title}
                      </h3>
                      {item.completed && <span className="text-xs text-[#10B981] font-semibold">Completed</span>}
                    </div>

                    <ul className="space-y-2 mt-3 text-xs text-[#A0A0B8]">
                      {item.topics.map((t, tIdx) => (
                        <li key={tIdx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
