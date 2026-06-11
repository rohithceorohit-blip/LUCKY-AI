import { useState } from 'react';
import { Sparkles, HelpCircle, Check, X, ArrowRight, RotateCcw, Award, BookOpen, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/mockData';

export default function AIQuizGenerator() {
  const [selectedLang, setSelectedLang] = useState('python');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [numQuestions, setNumQuestions] = useState(5);
  const [quizState, setQuizState] = useState('config'); // config, active, results
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState({}); // idx: selectedOptionIndex
  const [isAnswered, setIsAnswered] = useState(false);

  const startQuiz = () => {
    // Retrieve mock questions or default to python
    const available = QUIZ_QUESTIONS[selectedLang] || QUIZ_QUESTIONS.python;
    // Clone and limit
    const selected = [...available].slice(0, numQuestions);
    setQuestions(selected);
    setCurrentIdx(0);
    setAnswers({});
    setSelectedOption(null);
    setIsAnswered(false);
    setQuizState('active');
  };

  const handleOptionSelect = (optionIdx) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
  };

  const submitAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    
    setAnswers(prev => ({ ...prev, [currentIdx]: selectedOption }));
    setIsAnswered(true);
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(answers[currentIdx + 1] !== undefined ? answers[currentIdx + 1] : null);
      setIsAnswered(answers[currentIdx + 1] !== undefined);
    } else {
      setQuizState('results');
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) correct++;
    });
    return correct;
  };

  const score = calculateScore();
  const percentage = questions.length ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="page-container" id="quiz-page">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        
        {/* State 1: Configuration Form */}
        {quizState === 'config' && (
          <div className="card animate-fade-in-up" id="quiz-config">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
                <Sparkles size={20} />
              </div>
              <div>
                <h1 className="text-xl font-bold">AI Quiz Generator</h1>
                <p className="text-[#A0A0B8] text-sm">Automatically generate customized assessments using AI</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-xs text-[#A0A0B8] font-semibold mb-2 block">Choose Language / Topic</label>
                <select
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value)}
                  className="input"
                  id="quiz-lang"
                >
                  <option value="python">🐍 Python Fundamentals</option>
                  <option value="javascript">⚡ JavaScript Mastery</option>
                  <option value="java">☕ Java Core</option>
                  <option value="cpp">🔧 C++ Concepts</option>
                  <option value="sql">🗄️ SQL Queries</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-[#A0A0B8] font-semibold mb-2 block">Difficulty Level</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDifficulty(lvl)}
                      className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                        difficulty === lvl
                          ? 'bg-[#7C3AED]/20 border-purple-500 text-white shadow-lg shadow-purple-500/10'
                          : 'bg-white/5 border-white/5 text-[#A0A0B8] hover:bg-white/10'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-[#A0A0B8] font-semibold mb-2 block">Number of Questions</label>
                <div className="grid grid-cols-4 gap-3">
                  {[3, 5, 10, 15].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNumQuestions(num)}
                      className={`py-2 rounded-xl border text-sm font-semibold transition-all ${
                        numQuestions === num
                          ? 'bg-[#7C3AED]/20 border-purple-500 text-white'
                          : 'bg-white/5 border-white/5 text-[#A0A0B8] hover:bg-white/10'
                      }`}
                    >
                      {num} Qs
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={startQuiz}
                className="btn-primary w-full justify-center mt-4"
                id="quiz-start-btn"
              >
                <Sparkles size={16} /> Generate Quiz with AI
              </button>
            </div>
          </div>
        )}

        {/* State 2: Active Quiz */}
        {quizState === 'active' && questions.length > 0 && (
          <div className="card animate-fade-in-up" id="quiz-active">
            {/* Progress bar */}
            <div className="flex items-center justify-between text-xs text-[#A0A0B8] mb-4">
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <span className="tag-gold">{difficulty}</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-[#FFD700] rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            <h2 className="text-lg font-semibold text-white mb-6 flex items-start gap-2.5">
              <HelpCircle className="text-[#FFD700] flex-shrink-0 mt-1" size={20} />
              <span>{questions[currentIdx].question}</span>
            </h2>

            <div className="space-y-3 mb-6">
              {questions[currentIdx].options.map((opt, oIdx) => {
                let cardStyle = 'bg-white/5 border-white/5 text-[#A0A0B8] hover:bg-white/10';
                
                if (isAnswered) {
                  const correctIdx = questions[currentIdx].correct;
                  if (oIdx === correctIdx) {
                    cardStyle = 'bg-[#10B981]/10 border-[#10B981] text-[#10B981]';
                  } else if (selectedOption === oIdx) {
                    cardStyle = 'bg-[#EF4444]/10 border-[#EF4444] text-[#EF4444]';
                  }
                } else if (selectedOption === oIdx) {
                  cardStyle = 'bg-purple-500/10 border-purple-500 text-white';
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleOptionSelect(oIdx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 rounded-xl border flex items-center justify-between text-sm transition-all ${cardStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && oIdx === questions[currentIdx].correct && <Check size={16} />}
                    {isAnswered && selectedOption === oIdx && oIdx !== questions[currentIdx].correct && <X size={16} />}
                  </button>
                );
              })}
            </div>

            {/* Explanation box */}
            {isAnswered && (
              <div className="mb-6 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 text-xs text-[#A0A0B8] animate-fade-in-up">
                <p className="font-semibold text-white mb-1.5 flex items-center gap-1.5">
                  <Sparkles size={12} className="text-[#FFD700]" /> AI Explanation:
                </p>
                <p className="leading-relaxed">{questions[currentIdx].explanation}</p>
              </div>
            )}

            {/* Controls */}
            <div className="flex justify-end gap-3">
              {!isAnswered ? (
                <button
                  onClick={submitAnswer}
                  disabled={selectedOption === null}
                  className="btn-purple px-6 py-2.5 rounded-xl disabled:opacity-40 disabled:hover:shadow-none disabled:cursor-not-allowed"
                >
                  Submit Answer
                </button>
              ) : (
                <button onClick={nextQuestion} className="btn-primary px-6 py-2.5 rounded-xl">
                  {currentIdx + 1 === questions.length ? 'Show Results' : 'Next Question'} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* State 3: Results Page */}
        {quizState === 'results' && (
          <div className="card text-center animate-fade-in-up" id="quiz-results">
            <Award size={48} className="mx-auto text-[#FFD700] mb-4" />
            <h1 className="text-2xl font-bold text-white mb-1">Quiz Completed!</h1>
            <p className="text-[#A0A0B8] text-sm mb-6">Here is your AI assessment summary</p>

            <div className="inline-block px-8 py-6 rounded-2xl bg-white/[0.02] border border-white/5 mb-8">
              <p className="text-[#6B6B80] text-xs font-semibold uppercase tracking-wider mb-1">Your Score</p>
              <p className="text-4xl font-extrabold gradient-text-gold-purple">{percentage}%</p>
              <p className="text-[#A0A0B8] text-xs mt-2">{score} of {questions.length} Correct Answers</p>
            </div>

            <div className="max-w-md mx-auto space-y-3 text-left mb-8">
              <h3 className="text-sm font-semibold text-white mb-2">AI Diagnostic Report:</h3>
              <div className="flex items-start gap-2 text-xs text-[#A0A0B8]">
                <CheckCircle2 size={14} className="text-[#10B981] flex-shrink-0 mt-0.5" />
                <span>Excellent understanding of fundamental coding models and logic structures in {selectedLang}.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-[#A0A0B8]">
                <AlertCircle size={14} className="text-[#FFD700] flex-shrink-0 mt-0.5" />
                <span>Recommendation: Revisit control scopes and complex array mutations to improve scoring.</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button onClick={() => setQuizState('config')} className="btn-secondary justify-center">
                <RotateCcw size={16} /> Try Another Quiz
              </button>
              <button onClick={() => window.location.href = '/playground'} className="btn-primary justify-center">
                Open Coding Playground
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
