import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Sparkles, Terminal, RotateCcw, Share2, Code2, Bot, HelpCircle, CheckCircle, AlertCircle, Copy, Check } from 'lucide-react';
import { CODE_TEMPLATES } from '../data/mockData';

export default function CodingPlayground() {
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(CODE_TEMPLATES.python);
  const [output, setOutput] = useState('Run your code to see the output here...');
  const [isRunning, setIsRunning] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([
    {
      type: 'info',
      message: 'Write some code and press "Run Code" to execute it instantly in the browser.',
    },
    {
      type: 'tip',
      message: 'Click the "AI Review" button to get automated optimization suggestions and feedback.',
    }
  ]);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    setCode(CODE_TEMPLATES[newLang] || '');
    setOutput('Output cleared. Ready to run...');
  };

  const runCode = () => {
    setIsRunning(true);
    setOutput('Executing code...');
    
    // Simulate compilation/execution delay
    setTimeout(() => {
      setIsRunning(false);
      
      // Basic simulation of outputs
      if (language === 'python') {
        setOutput("Hello, Developer! Welcome to Luxora Code AI! 🚀\nSquares: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\n\nExecution finished successfully (exit code 0).");
      } else if (language === 'javascript') {
        setOutput("Hello, Developer! Welcome to Luxora Code AI! 🚀\nDoubled: [ 2, 4, 6, 8, 10 ]\n\nExecution finished successfully (exit code 0).");
      } else if (language === 'java') {
        setOutput("Hello, Developer! Welcome to Luxora Code AI! 🚀\nSquare of 1 = 1\nSquare of 2 = 4\nSquare of 3 = 9\nSquare of 4 = 16\nSquare of 5 = 25\n\nExecution finished successfully (exit code 0).");
      } else if (language === 'cpp') {
        setOutput("Hello, Developer! Welcome to Luxora Code AI! 🚀\nSquare of 1 = 1\nSquare of 2 = 4\nSquare of 3 = 9\nSquare of 4 = 16\nSquare of 5 = 25\n\nExecution finished successfully (exit code 0).");
      } else if (language === 'c') {
        setOutput("Hello, Developer! Welcome to Luxora Code AI! 🚀\nSquare of 1 = 1\nSquare of 2 = 4\nSquare of 3 = 9\nSquare of 4 = 16\nSquare of 5 = 25\n\nExecution finished successfully (exit code 0).");
      } else if (language === 'typescript') {
        setOutput("Hello, Developer! You're at level 1 🚀\n\nExecution finished successfully (exit code 0).");
      } else if (language === 'sql') {
        setOutput("Table 'students' created.\n3 records inserted.\n\nQuery Results:\nname       | language   | score\n-----------+------------+------\nAlice      | Python     | 95\nCarol      | Java       | 92\nBob        | JavaScript | 88\n\n(3 rows affected)");
      } else if (language === 'php') {
        setOutput("Hello, Developer! Welcome to Luxora Code AI! 🚀\n1. Python\n2. JavaScript\n3. Java\n4. C++\n\nExecution finished successfully (exit code 0).");
      } else {
        setOutput("Code executed successfully.");
      }
    }, 1200);
  };

  const handleReset = () => {
    setCode(CODE_TEMPLATES[language] || '');
    setOutput('Editor reset to template.');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const requestAiReview = () => {
    setIsAiAnalyzing(true);
    setAiSuggestions([]);
    
    // Simulate AI model review
    setTimeout(() => {
      setIsAiAnalyzing(false);
      setAiSuggestions([
        {
          type: 'success',
          message: 'Code check passed! Syntax is valid and matches styling standards.',
        },
        {
          type: 'tip',
          message: `In ${language}, consider writing unit tests to verify standard behavior under edge cases.`,
        },
        {
          type: 'info',
          message: 'Optimization check: Big O complexity is O(N) time and O(1) space auxiliary.',
        }
      ]);
    }, 2000);
  };

  return (
    <div className="page-container flex flex-col h-screen" id="playground-page">
      {/* Control bar */}
      <div className="bg-[#0E0E18]/80 backdrop-blur-xl border-b border-white/5 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#7C3AED] flex items-center justify-center text-black font-bold">
            <Code2 size={18} />
          </div>
          <div>
            <h1 className="text-white font-semibold text-sm">Coding Playground</h1>
            <p className="text-[#6B6B80] text-xs">Run, test and optimize in real-time</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={handleLanguageChange}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-[#A0A0B8] outline-none focus:border-purple-500"
            id="playground-lang"
          >
            <option value="python">Python 3</option>
            <option value="javascript">JavaScript (ES6)</option>
            <option value="typescript">TypeScript</option>
            <option value="java">Java 17</option>
            <option value="cpp">C++ (GCC 17)</option>
            <option value="c">C (GCC 9)</option>
            <option value="sql">SQL (SQLite)</option>
            <option value="php">PHP 8</option>
          </select>

          <button onClick={handleReset} className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/15 text-[#A0A0B8] hover:text-white transition-all text-xs flex items-center gap-1.5" title="Reset Code" id="playground-reset">
            <RotateCcw size={14} /> Reset
          </button>

          <button onClick={handleCopy} className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/15 text-[#A0A0B8] hover:text-white transition-all text-xs flex items-center gap-1.5" title="Copy Code" id="playground-copy">
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={requestAiReview}
            disabled={isAiAnalyzing}
            className="btn-secondary px-4 py-1.5 rounded-lg text-xs flex items-center gap-1.5 hover:shadow-md border border-[#7C3AED]/20"
            id="playground-ai-review"
          >
            <Sparkles size={14} className="text-[#FFD700] animate-pulse" />
            {isAiAnalyzing ? 'Analyzing...' : 'AI Mentor Review'}
          </button>
          
          <button
            onClick={runCode}
            disabled={isRunning}
            className="btn-primary px-5 py-1.5 rounded-lg text-xs flex items-center gap-1.5"
            id="playground-run"
          >
            <Play size={14} fill="currentColor" /> {isRunning ? 'Running...' : 'Run Code'}
          </button>
        </div>
      </div>

      {/* Editor & Console Split */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Monaco Editor Panel */}
        <div className="flex-1 border-r border-white/5 relative bg-[#1E1E1E]">
          <Editor
            height="100%"
            language={language}
            value={code}
            onChange={(val) => setCode(val || '')}
            theme="vs-dark"
            options={{
              fontSize: 14,
              fontFamily: "'JetBrains Mono', monospace",
              minimap: { enabled: false },
              wordWrap: 'on',
              scrollbar: { vertical: 'visible', horizontal: 'visible' },
              automaticLayout: true,
              padding: { top: 16 }
            }}
          />
        </div>

        {/* Right Pane: Console Output & AI Panel */}
        <div className="w-full md:w-96 flex flex-col bg-[#0A0A0F] border-t md:border-t-0 border-white/5">
          {/* Console Console tab */}
          <div className="flex-1 flex flex-col min-h-0 border-b border-white/5">
            <div className="px-4 py-2 border-b border-white/5 flex items-center gap-2 text-xs font-semibold text-[#A0A0B8] bg-white/[0.02]">
              <Terminal size={14} />
              <span>Console Output</span>
            </div>
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-[#E6EDF3] leading-relaxed bg-[#0D1117] whitespace-pre-wrap">
              {output}
            </div>
          </div>

          {/* AI Advisor Panel */}
          <div className="h-64 flex flex-col min-h-0">
            <div className="px-4 py-2 border-b border-white/5 flex items-center gap-2 text-xs font-semibold text-[#A0A0B8] bg-white/[0.02]">
              <Bot size={14} className="text-[#FFD700]" />
              <span>AI Coding Assistant</span>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0A0A0F]">
              {isAiAnalyzing ? (
                <div className="flex flex-col items-center justify-center h-full gap-2">
                  <Sparkles className="animate-spin text-[#FFD700]" size={28} />
                  <p className="text-xs text-[#A0A0B8]">AI is reviewing syntax, style and efficiency...</p>
                </div>
              ) : (
                <>
                  {aiSuggestions.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                        item.type === 'success'
                          ? 'bg-[#10B981]/5 border-[#10B981]/20 text-[#10B981]'
                          : item.type === 'tip'
                          ? 'bg-[#FFD700]/5 border-[#FFD700]/20 text-[#FFD700]'
                          : 'bg-white/5 border-white/10 text-[#A0A0B8]'
                      }`}
                    >
                      {item.type === 'success' ? (
                        <CheckCircle size={14} className="flex-shrink-0 mt-0.5" />
                      ) : item.type === 'tip' ? (
                        <Sparkles size={14} className="flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                      )}
                      <span>{item.message}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
