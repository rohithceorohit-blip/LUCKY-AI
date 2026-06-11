import { useState } from 'react';
import { BookOpen, ChevronRight, Play, Brain, Lightbulb, Code2, GraduationCap, ArrowRight, ChevronDown, Sparkles, Star } from 'lucide-react';
import { ALL_LANGUAGES } from '../data/mockData';

const LESSONS = {
  python: [
    { id: 1, title: 'Introduction to Python', duration: '15 min', completed: true },
    { id: 2, title: 'Variables & Data Types', duration: '20 min', completed: true },
    { id: 3, title: 'Control Flow (if/else)', duration: '25 min', completed: true },
    { id: 4, title: 'Loops (for, while)', duration: '20 min', completed: false },
    { id: 5, title: 'Functions & Scope', duration: '30 min', completed: false },
    { id: 6, title: 'Lists & Tuples', duration: '25 min', completed: false },
    { id: 7, title: 'Dictionaries & Sets', duration: '25 min', completed: false },
    { id: 8, title: 'File Handling', duration: '20 min', completed: false },
    { id: 9, title: 'OOP Fundamentals', duration: '35 min', completed: false },
    { id: 10, title: 'Error Handling', duration: '20 min', completed: false },
  ],
};

const LESSON_CONTENT = {
  title: 'Loops (for, while)',
  language: 'Python',
  level: 'Beginner',
  duration: '20 min',
  sections: [
    {
      heading: 'What are Loops?',
      content: `Loops are one of the most fundamental concepts in programming. They allow you to **repeat a block of code** multiple times without writing it again and again.

Think of it like this: Imagine you need to print "Hello" 100 times. Without loops, you'd need 100 print statements. With a loop, you need just 2 lines of code!

There are two main types of loops in Python:
• **for loop** — Used when you know how many times to repeat
• **while loop** — Used when you want to repeat until a condition is false`,
    },
    {
      heading: 'The for Loop',
      content: `The \`for\` loop iterates over a sequence (list, string, range, etc.) and executes the code block for each item.`,
      code: `# Basic for loop with range
for i in range(5):
    print(f"Iteration {i}")

# Output:
# Iteration 0
# Iteration 1
# Iteration 2
# Iteration 3
# Iteration 4

# Loop through a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(f"I love {fruit}!")

# Loop through a string
for char in "Python":
    print(char, end=" ")
# Output: P y t h o n`,
    },
    {
      heading: 'The while Loop',
      content: `The \`while\` loop repeats a block of code **as long as** a condition is True. Be careful — if the condition never becomes False, you get an infinite loop!`,
      code: `# Basic while loop
count = 0
while count < 5:
    print(f"Count is: {count}")
    count += 1  # Don't forget to update!

# Practical example: User input validation
password = ""
while password != "secret123":
    password = input("Enter password: ")
print("Access granted! ✅")

# While with break
while True:
    user_input = input("Type 'quit' to exit: ")
    if user_input == "quit":
        break
    print(f"You typed: {user_input}")`,
    },
    {
      heading: 'Loop Control: break, continue, pass',
      content: `Python provides three keywords to control loop behavior:
• **break** — Exits the loop entirely
• **continue** — Skips the current iteration and moves to the next
• **pass** — Does nothing (placeholder)`,
      code: `# break example
for i in range(10):
    if i == 5:
        break  # Stop at 5
    print(i)  # Prints 0, 1, 2, 3, 4

# continue example
for i in range(10):
    if i % 2 == 0:
        continue  # Skip even numbers
    print(i)  # Prints 1, 3, 5, 7, 9

# Nested loops
for i in range(3):
    for j in range(3):
        print(f"({i},{j})", end=" ")
    print()  # New line after each row`,
    },
    {
      heading: '🎯 Practice Exercise',
      content: `Try these exercises to solidify your understanding:

1. **FizzBuzz**: Print numbers 1-100. For multiples of 3, print "Fizz". For multiples of 5, print "Buzz". For multiples of both, print "FizzBuzz".
2. **Sum Calculator**: Use a while loop to keep asking the user for numbers and add them up. Stop when they enter 0.
3. **Pattern Printing**: Use nested loops to print a triangle pattern of stars.`,
      code: `# FizzBuzz Solution
for i in range(1, 101):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
    },
  ],
};

export default function AITeacher() {
  const [selectedLang, setSelectedLang] = useState('python');
  const [selectedLesson, setSelectedLesson] = useState(4); // Loops
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [showSidebar, setShowSidebar] = useState(true);

  const lang = ALL_LANGUAGES.find(l => l.id === selectedLang) || ALL_LANGUAGES[0];
  const lessons = LESSONS.python;
  const completedCount = lessons.filter(l => l.completed).length;

  return (
    <div className="page-container" id="ai-teacher-page">
      <div className="flex min-h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <aside className={`${showSidebar ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden border-r border-white/5 bg-[#0E0E18]/50 flex-shrink-0`}>
          <div className="w-80 p-4">
            {/* Language Selector */}
            <div className="mb-4">
              <label className="text-xs text-[#6B6B80] mb-1.5 block">Language</label>
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-purple-500"
                id="teacher-lang-select"
              >
                {ALL_LANGUAGES.map(l => (
                  <option key={l.id} value={l.id}>{l.icon} {l.name}</option>
                ))}
              </select>
            </div>

            {/* Progress */}
            <div className="mb-4 p-3 rounded-xl bg-white/[0.03] border border-white/5">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[#A0A0B8]">Progress</span>
                <span className="text-[#FFD700] font-medium">{completedCount}/{lessons.length}</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FFD700] to-[#7C3AED] rounded-full" style={{ width: `${(completedCount / lessons.length) * 100}%` }} />
              </div>
            </div>

            {/* Lessons List */}
            <div className="space-y-1">
              <p className="text-xs text-[#6B6B80] font-medium px-2 mb-2">LESSONS</p>
              {lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson.id)}
                  className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    selectedLesson === lesson.id
                      ? 'bg-purple-500/15 text-white border border-purple-500/20'
                      : 'text-[#A0A0B8] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    lesson.completed
                      ? 'bg-[#10B981] text-white'
                      : selectedLesson === lesson.id
                        ? 'bg-purple-500 text-white'
                        : 'bg-white/10 text-[#6B6B80]'
                  }`}>
                    {lesson.completed ? '✓' : lesson.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{lesson.title}</p>
                    <p className="text-[#6B6B80] text-xs">{lesson.duration}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 text-sm text-[#6B6B80] mb-2">
                  <span>{lang.icon} {lang.name}</span>
                  <ChevronRight size={14} />
                  <span className="text-[#A0A0B8]">{LESSON_CONTENT.title}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                  <GraduationCap size={28} className="text-[#FFD700]" />
                  {LESSON_CONTENT.title}
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-[#A0A0B8] outline-none"
                  id="teacher-level-select"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            {/* Lesson Info Bar */}
            <div className="flex flex-wrap items-center gap-4 mb-8 p-4 glass rounded-xl">
              <span className="tag"><BookOpen size={12} className="mr-1" /> {LESSON_CONTENT.duration}</span>
              <span className="tag-gold"><Star size={12} className="mr-1" /> {LESSON_CONTENT.level}</span>
              <span className="tag"><Code2 size={12} className="mr-1" /> {LESSON_CONTENT.language}</span>
            </div>

            {/* Lesson Sections */}
            <div className="space-y-10">
              {LESSON_CONTENT.sections.map((section, i) => (
                <div key={i} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    {section.heading.startsWith('🎯') ? null : <Lightbulb size={20} className="text-[#FFD700]" />}
                    {section.heading}
                  </h2>
                  <div className="text-[#A0A0B8] leading-relaxed whitespace-pre-line mb-4 text-[15px]">
                    {section.content.split('\n').map((line, j) => {
                      if (line.includes('**')) {
                        const parts = line.split(/\*\*(.*?)\*\*/g);
                        return (
                          <p key={j} className="mb-2">
                            {parts.map((part, k) =>
                              k % 2 === 1 ? <strong key={k} className="text-white">{part}</strong> : part
                            )}
                          </p>
                        );
                      }
                      if (line.startsWith('•')) return <p key={j} className="ml-4 mb-1">{line}</p>;
                      if (line.trim() === '') return <br key={j} />;
                      return <p key={j} className="mb-2">{line}</p>;
                    })}
                  </div>
                  {section.code && (
                    <div className="code-block">
                      <pre><code>{section.code}</code></pre>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* AI Ask Section */}
            <div className="mt-12 glass-strong p-6 text-center" id="ai-ask-section">
              <Brain size={32} className="mx-auto text-[#A78BFA] mb-3" />
              <h3 className="text-white font-semibold text-lg mb-2">Have Questions?</h3>
              <p className="text-[#A0A0B8] text-sm mb-4">Ask the AI Teacher to explain anything in more detail</p>
              <div className="flex gap-2 max-w-lg mx-auto">
                <input
                  type="text"
                  placeholder="Ask about this lesson..."
                  className="input flex-1"
                  id="teacher-ask-input"
                />
                <button className="btn-primary" id="teacher-ask-btn">
                  <Sparkles size={16} /> Ask AI
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <button className="btn-secondary" id="teacher-prev-btn">
                ← Previous Lesson
              </button>
              <button className="btn-primary" id="teacher-next-btn">
                Next Lesson <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
