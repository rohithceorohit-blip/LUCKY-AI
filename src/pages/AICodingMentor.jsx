import { useState } from 'react';
import { Sparkles, Bot, AlertTriangle, Lightbulb, Code2, ArrowRight, Check, CheckCircle2 } from 'lucide-react';

const MOCK_MEMENTOR_OUTPUT = {
  original: `def find_duplicates(numbers):
    duplicates = []
    for i in range(len(numbers)):
        for j in range(i + 1, len(numbers)):
            if numbers[i] == numbers[j] and numbers[i] not in duplicates:
                duplicates.append(numbers[i])
    return duplicates`,
  improved: `def find_duplicates(numbers):
    seen = set()
    duplicates = set()
    for num in numbers:
        if num in seen:
            duplicates.add(num)
        else:
            seen.add(num)
    return list(duplicates)`,
  review: {
    complexity: {
      original: 'Time: O(N²) • Space: O(N)',
      improved: 'Time: O(N) • Space: O(N)',
    },
    bugs: [
      {
        title: 'Performance Blocker',
        desc: 'The original solution uses nested loops, resulting in O(N²) time complexity. This will cause timeout issues on datasets larger than 10,000 items.',
      }
    ],
    improvements: [
      {
        title: 'Use Sets for Lookup',
        desc: 'Sets in Python provide O(1) average lookup complexity. Checking if an element exists in a set is substantially faster than list scanning.',
      },
      {
        title: 'Readability',
        desc: 'Iterating directly over elements is cleaner than using range(len(...)) indices.',
      }
    ],
  }
};

export default function AICodingMentor() {
  const [code, setCode] = useState(MOCK_MEMENTOR_OUTPUT.original);
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleReview = () => {
    setIsAnalyzing(true);
    setResult(null);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult(MOCK_MEMENTOR_OUTPUT);
    }, 1800);
  };

  return (
    <div className="page-container" id="mentor-page">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        
        {/* Top Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white">
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold">AI Coding Mentor</h1>
            <p className="text-[#A0A0B8] text-sm">Analyze code structure, find errors, and apply optimization recommendations</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="card space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-white">Paste your code to analyze</label>
              <select className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-xs text-[#A0A0B8] outline-none">
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="java">Java</option>
              </select>
            </div>
            
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-80 bg-[#0D1117] text-[#E6EDF3] font-mono text-xs p-4 rounded-xl border border-white/5 outline-none focus:border-purple-500/50 resize-none leading-relaxed"
              id="mentor-code-input"
            />

            <button
              onClick={handleReview}
              disabled={isAnalyzing || !code.trim()}
              className="btn-primary w-full justify-center"
              id="mentor-analyze-btn"
            >
              <Sparkles size={16} /> {isAnalyzing ? 'Analyzing code...' : 'Review & Optimize'}
            </button>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {isAnalyzing && (
              <div className="card flex flex-col items-center justify-center h-full min-h-[300px] gap-2.5">
                <div className="w-10 h-10 rounded-full border-2 border-[#7C3AED] border-t-transparent animate-spin" />
                <p className="text-sm text-[#A0A0B8]">Mentor is performing code review...</p>
              </div>
            )}

            {!isAnalyzing && !result && (
              <div className="card flex flex-col items-center justify-center h-full min-h-[300px] text-center border-dashed border-white/10">
                <Bot size={40} className="text-[#6B6B80] mb-3" />
                <h3 className="text-white font-semibold mb-1">Waiting for Analysis</h3>
                <p className="text-xs text-[#A0A0B8] max-w-xs">Submit code to get structural metrics and optimization advice</p>
              </div>
            )}

            {!isAnalyzing && result && (
              <div className="space-y-5 animate-fade-in-up">
                
                {/* Complexity card */}
                <div className="card bg-white/[0.02]">
                  <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">Complexity Comparison</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <p className="text-xs text-[#6B6B80] mb-1">Your Code</p>
                      <p className="text-sm font-bold text-[#EF4444]">{result.review.complexity.original}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
                      <p className="text-xs text-[#6B6B80] mb-1">Improved</p>
                      <p className="text-sm font-bold text-[#10B981]">{result.review.complexity.improved}</p>
                    </div>
                  </div>
                </div>

                {/* Bug / Issues Detected */}
                {result.review.bugs.map((bug, i) => (
                  <div key={i} className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 text-xs flex gap-3">
                    <AlertTriangle size={18} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">{bug.title}</h4>
                      <p className="text-[#A0A0B8] leading-relaxed">{bug.desc}</p>
                    </div>
                  </div>
                ))}

                {/* Optimization / Best Practices */}
                <div className="card">
                  <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">Refactor Tips</h3>
                  <div className="space-y-3">
                    {result.review.improvements.map((imp, i) => (
                      <div key={i} className="flex gap-2.5 text-xs text-[#A0A0B8]">
                        <CheckCircle2 size={16} className="text-[#10B981] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-white mb-0.5">{imp.title}</p>
                          <p className="leading-relaxed">{imp.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Improved Code Block */}
                <div className="card">
                  <h3 className="text-xs font-semibold text-white mb-2 uppercase tracking-wider">Optimized Implementation</h3>
                  <div className="code-block">
                    <pre><code>{result.improved}</code></pre>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
