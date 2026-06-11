import { useState } from 'react';
import { Bot, Mic, MicOff, Volume2, Sparkles, AlertCircle } from 'lucide-react';

export default function AIVoiceTeacher() {
  const [isListening, setIsListening] = useState(false);
  const [topic, setTopic] = useState('Variables in Python');
  const [transcript, setTranscript] = useState([
    { sender: 'AI', text: 'Hello! I am your AI Voice Teacher. What topic would you like to speak about today?' },
  ]);

  const toggleListen = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // simulate speech recognition
      setTimeout(() => {
        setTranscript(prev => [
          ...prev,
          { sender: 'User', text: 'Can you explain variables in Python?' }
        ]);
        setIsListening(false);

        // AI Speaks Back
        setTimeout(() => {
          setTranscript(prev => [
            ...prev,
            { sender: 'AI', text: 'In Python, variables are containers for storing data values. You do not need to declare their type. For example, x equals 5 creates an integer variable.' }
          ]);
        }, 1000);

      }, 3500);
    }
  };

  return (
    <div className="page-container" id="voice-teacher-page">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        
        <div className="card space-y-6 animate-fade-in-up">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white">
              <Volume2 size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold">AI Voice Teacher</h1>
              <p className="text-[#A0A0B8] text-sm">Interactive verbal code mentoring using natural conversation models</p>
            </div>
          </div>

          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl flex items-center gap-3 text-xs text-[#A0A0B8]">
            <AlertCircle size={16} className="text-[#FFD700] flex-shrink-0" />
            <span>Note: Make sure microphone permissions are granted. Audio output will play automatically.</span>
          </div>

          {/* Interactive Sphere Visualizer */}
          <div className="flex flex-col items-center justify-center py-12 bg-black/20 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent pointer-events-none" />
            
            {/* Visualizer waves */}
            <div className="flex items-center justify-center gap-1.5 h-16 mb-8">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full bg-gradient-to-t from-purple-500 to-[#FFD700] transition-all duration-300 ${
                    isListening ? 'animate-bounce' : 'h-3'
                  }`}
                  style={{
                    animationDelay: `${i * 100}ms`,
                    height: isListening ? `${24 + Math.random() * 40}px` : '12px'
                  }}
                />
              ))}
            </div>

            <button
              onClick={toggleListen}
              className={`w-20 h-20 rounded-full flex items-center justify-center border transition-all shadow-2xl ${
                isListening
                  ? 'bg-red-500/10 border-red-500 text-red-500 glow-purple scale-105'
                  : 'bg-gradient-to-br from-purple-500 to-[#7C3AED] border-purple-500 text-white hover:scale-105'
              }`}
              id="voice-mic-btn"
            >
              {isListening ? <MicOff size={28} /> : <Mic size={28} />}
            </button>
            <p className="text-xs text-[#A0A0B8] mt-4 font-semibold">
              {isListening ? 'Listening... Speak now' : 'Click to Speak'}
            </p>
          </div>

          {/* Dialogue transcript list */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Conversation Transcript</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              {transcript.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 text-xs p-3 rounded-xl border ${
                    item.sender === 'AI'
                      ? 'bg-white/[0.02] border-white/5 text-[#A0A0B8]'
                      : 'bg-purple-500/5 border-purple-500/15 text-white'
                  }`}
                >
                  <span className="font-bold text-white flex-shrink-0">{item.sender}:</span>
                  <p className="leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
