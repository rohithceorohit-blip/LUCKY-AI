import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Code2, Sparkles, Trash2, Copy, Check, Loader2, ChevronDown } from 'lucide-react';

const QUICK_PROMPTS = [
  'Explain Python decorators',
  'How does async/await work in JavaScript?',
  'What is a linked list?',
  'Explain SQL JOIN types',
  'How to reverse a string in Java?',
  'What is Big O notation?',
];

const SIMULATED_RESPONSES = {
  default: `Great question! Let me explain this in detail.

Here's a breakdown:

**Key Concepts:**
1. This is a fundamental programming concept
2. It's used widely in software development
3. Understanding this will help you write better code

\`\`\`python
# Here's an example
def example_function():
    """This demonstrates the concept"""
    result = "Hello, World!"
    return result

# Usage
output = example_function()
print(output)
\`\`\`

**Best Practices:**
- Always write clean, readable code
- Use meaningful variable names
- Add comments for complex logic
- Test your code thoroughly

Would you like me to explain any specific part in more detail? 🚀`,
};

function formatMessage(text) {
  // Simple markdown-like formatting
  return text.split('\n').map((line, i) => {
    if (line.startsWith('```')) return null;
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-semibold text-white mt-3 mb-1">{line.replace(/\*\*/g, '')}</p>;
    }
    if (line.startsWith('- ')) {
      return <p key={i} className="text-[#A0A0B8] ml-4 text-sm">• {line.substring(2)}</p>;
    }
    if (line.match(/^\d+\./)) {
      return <p key={i} className="text-[#A0A0B8] ml-4 text-sm">{line}</p>;
    }
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} className="text-[#A0A0B8] text-sm">{line}</p>;
  });
}

function extractCodeBlocks(text) {
  const blocks = [];
  const regex = /```(\w*)\n([\s\S]*?)```/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    blocks.push({ language: match[1] || 'code', code: match[2].trim() });
  }
  return blocks;
}

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="my-3 rounded-xl overflow-hidden border border-white/10">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
        <span className="text-xs text-[#A0A0B8] font-mono">{language}</span>
        <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-[#6B6B80] hover:text-[#FFD700] transition-colors">
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 bg-[#0D1117] text-sm overflow-x-auto">
        <code className="text-[#E6EDF3] font-mono text-xs leading-relaxed whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}

export default function AIChatbot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hello! 👋 I'm your **Luxora AI Coding Assistant**. I'm here to help you with:

- 💡 Programming concepts and explanations
- 🐛 Debugging and error fixing
- 📝 Code examples in any language
- 🧮 Algorithm and data structure help
- 🎯 Interview preparation tips

Ask me anything about programming! What would you like to learn today?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLang, setSelectedLang] = useState('All Languages');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1500));

    const response = SIMULATED_RESPONSES.default;
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([messages[0]]);
  };

  return (
    <div className="page-container flex flex-col h-screen" id="chatbot-page">
      {/* Header */}
      <div className="bg-[#0E0E18]/80 backdrop-blur-xl border-b border-white/5 px-4 sm:px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Bot size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold text-base flex items-center gap-2">
                AI Chatbot <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              </h1>
              <p className="text-[#6B6B80] text-xs">Always online • Multi-language support</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-[#A0A0B8] outline-none focus:border-purple-500"
              id="chatbot-lang-select"
            >
              <option>All Languages</option>
              <option>Python</option>
              <option>JavaScript</option>
              <option>Java</option>
              <option>C++</option>
              <option>SQL</option>
            </select>
            <button onClick={clearChat} className="p-2 rounded-lg hover:bg-white/5 text-[#6B6B80] hover:text-red-400 transition-colors" title="Clear chat" id="chatbot-clear">
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in-up`} style={{ animationDuration: '0.3s' }}>
              <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-gradient-to-br from-[#FFD700] to-[#FFA500]' : 'bg-gradient-to-br from-blue-500 to-cyan-500'}`}>
                {msg.role === 'user' ? <User size={16} className="text-black" /> : <Bot size={16} className="text-white" />}
              </div>
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-[#7C3AED]/20 border-purple-500/20' : 'bg-white/[0.03] border-white/5'} border rounded-2xl px-5 py-4 ${msg.role === 'user' ? 'rounded-tr-md' : 'rounded-tl-md'}`}>
                {msg.role === 'user' ? (
                  <p className="text-white text-sm">{msg.content}</p>
                ) : (
                  <>
                    {formatMessage(msg.content.replace(/```[\s\S]*?```/g, ''))}
                    {extractCodeBlocks(msg.content).map((block, j) => (
                      <CodeBlock key={j} language={block.language} code={block.code} />
                    ))}
                  </>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 animate-fade-in-up" style={{ animationDuration: '0.3s' }}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white/[0.03] border border-white/5 rounded-2xl rounded-tl-md px-5 py-4">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#A78BFA] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-[#A78BFA] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-[#A78BFA] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Prompts */}
      {messages.length <= 1 && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-3">
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => { setInput(prompt); inputRef.current?.focus(); }}
                className="px-3 py-1.5 rounded-lg text-xs text-[#A0A0B8] bg-white/5 border border-white/5 hover:border-purple-500/30 hover:text-white transition-all"
              >
                <Sparkles size={10} className="inline mr-1 text-[#FFD700]" />
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-white/5 bg-[#0E0E18]/80 backdrop-blur-xl px-4 sm:px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about programming..."
                rows={1}
                className="input resize-none min-h-[48px] max-h-32 pr-12"
                id="chatbot-input"
                style={{ paddingRight: '48px' }}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="btn-primary p-3 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none"
              id="chatbot-send"
            >
              {isTyping ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
          <p className="text-[#6B6B80] text-xs mt-2 text-center">
            Luxora AI can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
