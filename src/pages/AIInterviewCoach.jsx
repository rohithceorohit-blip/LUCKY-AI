import { useState } from 'react';
import { Target, Sparkles, Bot, AlertTriangle, ChevronRight, Mic, Timer, Check, Award, BookOpen } from 'lucide-react';
import { INTERVIEW_QUESTIONS } from '../data/mockData';

export default function AIInterviewCoach() {
  const [coachState, setCoachState] = useState('config'); // config, session, feedback
  const [selectedTopic, setSelectedTopic] = useState('coding');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(600); // 10 minutes default
  
  // Feedback summary simulation
  const [feedback, setFeedback] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const startSession = () => {
    const matched = INTERVIEW_QUESTIONS.filter(q => q.type === selectedTopic);
    setQuestions(matched.length > 0 ? matched : INTERVIEW_QUESTIONS);
    setCurrentIdx(0);
    setAnswer('');
    setCoachState('session');
  };

  const toggleVoiceRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // simulated voice transcript input
      setTimeout(() => {
        setAnswer("I will initialize two pointer values. Left pointer at zero index, and right pointer at array length minus one. Then in a loop, I'll calculate sum of indices. If match found, return the index pair, else shift pointers based on sorted sum condition.");
        setIsRecording(false);
      }, 3000);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
      setAnswer('');
    } else {
      setIsEvaluating(true);
      setCoachState('feedback');
      
      // Simulate evaluation
      setTimeout(() => {
        setIsEvaluating(false);
        setFeedback({
          score: 85,
          correctness: 'Correct logic sequence matching optimized pointer movement.',
          strengths: ['Identified optimal O(N) linear time approach', 'Clear verbal execution description'],
          gaps: ['Missed explicitly checking for empty arrays or null variables', 'Consider discussing index bounds'],
          nextSteps: 'Practice LRU Cache or sorting algorithms next.'
        });
      }, 2000);
    }
  };

  return (
    <div className="page-container" id="interview-coach-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* State 1: Configuration Form */}
        {coachState === 'config' && (
          <div className="card max-w-xl mx-auto animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white">
                <Target size={20} />
              </div>
              <div>
                <h1 className="text-xl font-bold">AI Interview Coach</h1>
                <p className="text-[#A0A0B8] text-sm">Simulate technical mock interviews and get detailed diagnostics feedback</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-xs text-[#A0A0B8] font-semibold mb-2 block">Choose Interview Topic Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Coding / Algorithms', id: 'coding' },
                    { label: 'System Design', id: 'system-design' },
                    { label: 'Behavioral Questions', id: 'behavioral' },
                  ].map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all text-left ${
                        selectedTopic === topic.id
                          ? 'bg-[#7C3AED]/20 border-purple-500 text-white'
                          : 'bg-white/5 border-white/5 text-[#A0A0B8] hover:bg-white/10'
                      }`}
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={startSession} className="btn-primary w-full justify-center mt-4">
                <Sparkles size={16} /> Start Technical Interview
              </button>
            </div>
          </div>
        )}

        {/* State 2: Active Interview Q&A Session */}
        {coachState === 'session' && questions.length > 0 && (
          <div className="card animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5 text-xs text-[#A0A0B8]">
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <span className="flex items-center gap-1.5 text-[#FFD700]">
                <Timer size={14} /> Time Remaining: 10 mins
              </span>
            </div>

            <div className="mb-6">
              <span className="tag-gold text-[10px] mb-2 inline-block">{questions[currentIdx].difficulty}</span>
              <h2 className="text-lg font-bold text-white mb-2">{questions[currentIdx].title}</h2>
              <p className="text-[#A0A0B8] text-sm leading-relaxed whitespace-pre-wrap">{questions[currentIdx].description}</p>
            </div>

            <div className="space-y-4 mb-6">
              <label className="text-xs text-[#A0A0B8] font-semibold block">Your Answer / Code Design Solution</label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your design solution details or code here..."
                className="w-full h-48 bg-[#0D1117] text-white font-mono text-xs p-4 rounded-xl border border-white/5 outline-none focus:border-purple-500/50 resize-none leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={toggleVoiceRecording}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  isRecording
                    ? 'bg-red-500/10 border-red-500 text-red-500 animate-pulse'
                    : 'bg-white/5 border-white/5 text-[#A0A0B8] hover:bg-white/10'
                }`}
              >
                <Mic size={14} /> {isRecording ? 'Listening...' : 'Answer with Voice'}
              </button>

              <button
                onClick={handleNext}
                disabled={!answer.trim()}
                className="btn-primary"
              >
                {currentIdx + 1 === questions.length ? 'Submit Interview' : 'Next Question'} <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* State 3: Diagnostic Report Feedback */}
        {coachState === 'feedback' && (
          <div className="card space-y-6 animate-fade-in-up">
            {isEvaluating ? (
              <div className="flex flex-col items-center justify-center py-10 gap-3">
                <Sparkles size={32} className="text-[#FFD700] animate-spin" />
                <p className="text-sm text-[#A0A0B8]">AI Coach is calculating scorecard performance...</p>
              </div>
            ) : (
              feedback && (
                <>
                  <div className="text-center border-b border-white/5 pb-6">
                    <Award size={48} className="mx-auto text-[#FFD700] mb-3" />
                    <h1 className="text-2xl font-bold text-white">Interview Scorecard</h1>
                    <div className="inline-block mt-4 px-6 py-3 rounded-2xl bg-purple-500/5 border border-purple-500/10">
                      <p className="text-[#6B6B80] text-[10px] font-semibold uppercase tracking-wider">Overall Performance Score</p>
                      <p className="text-4xl font-extrabold gradient-text-gold-purple mt-1">{feedback.score}%</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                      <h3 className="font-semibold text-[#10B981] text-sm">Key Strengths</h3>
                      <ul className="space-y-2 text-[#A0A0B8]">
                        {feedback.strengths.map((str, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[#10B981] font-bold">✓</span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                      <h3 className="font-semibold text-[#FFD700] text-sm">Actionable Gaps</h3>
                      <ul className="space-y-2 text-[#A0A0B8]">
                        {feedback.gaps.map((gap, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[#FFD700] font-bold">•</span>
                            <span>{gap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#7C3AED]/5 border border-[#7C3AED]/10 text-xs text-[#A0A0B8] leading-relaxed">
                    <h3 className="font-semibold text-white mb-1">Diagnostic Details</h3>
                    <p>{feedback.correctness}</p>
                  </div>

                  <div className="flex justify-center gap-3">
                    <button onClick={() => setCoachState('config')} className="btn-secondary">
                      Start New Session
                    </button>
                    <button onClick={() => window.location.href = '/dashboard'} className="btn-primary">
                      Go to Dashboard
                    </button>
                  </div>
                </>
              )
            )}
          </div>
        )}

      </div>
    </div>
  );
}
