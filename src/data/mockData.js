// ============================================
// LUXORA CODE AI — MOCK DATA
// ============================================

export const LANGUAGES = {
  beginner: [
    { id: 'python', name: 'Python', icon: '🐍', color: '#3776AB', lessons: 48, students: '125K+', desc: 'Perfect first language. Versatile, readable, and powerful for AI, web, and data science.', level: 'Beginner' },
    { id: 'c', name: 'C Programming', icon: '⚙️', color: '#A8B9CC', lessons: 36, students: '89K+', desc: 'Foundation of system programming. Learn memory management and low-level computing.', level: 'Beginner' },
    { id: 'html', name: 'HTML', icon: '🌐', color: '#E34F26', lessons: 24, students: '200K+', desc: 'The backbone of the web. Structure and organize content for websites.', level: 'Beginner' },
    { id: 'css', name: 'CSS', icon: '🎨', color: '#1572B6', lessons: 28, students: '180K+', desc: 'Style the web beautifully. Master layouts, animations, and responsive design.', level: 'Beginner' },
    { id: 'javascript', name: 'JavaScript', icon: '⚡', color: '#F7DF1E', lessons: 56, students: '250K+', desc: 'The language of the web. Build interactive websites and full-stack applications.', level: 'Beginner' },
  ],
  intermediate: [
    { id: 'java', name: 'Java', icon: '☕', color: '#ED8B00', lessons: 52, students: '110K+', desc: 'Enterprise-grade language. Build robust, scalable applications and Android apps.', level: 'Intermediate' },
    { id: 'cpp', name: 'C++', icon: '🔧', color: '#00599C', lessons: 44, students: '75K+', desc: 'High-performance computing. Game engines, systems software, and competitive programming.', level: 'Intermediate' },
    { id: 'sql', name: 'SQL', icon: '🗄️', color: '#4479A1', lessons: 32, students: '95K+', desc: 'Master databases. Query, manipulate, and manage data like a professional.', level: 'Intermediate' },
    { id: 'typescript', name: 'TypeScript', icon: '📘', color: '#3178C6', lessons: 38, students: '85K+', desc: 'JavaScript with superpowers. Type-safe code for large-scale applications.', level: 'Intermediate' },
    { id: 'php', name: 'PHP', icon: '🐘', color: '#777BB4', lessons: 34, students: '65K+', desc: 'Server-side web development. Power dynamic websites and CMS platforms.', level: 'Intermediate' },
  ],
  advanced: [
    { id: 'dsa', name: 'Data Structures & Algorithms', icon: '🧮', color: '#FF6B6B', lessons: 64, students: '140K+', desc: 'Master problem-solving. Essential for tech interviews and competitive programming.', level: 'Advanced' },
    { id: 'system-design', name: 'System Design', icon: '🏗️', color: '#4ECDC4', lessons: 40, students: '60K+', desc: 'Design scalable systems. Learn architecture patterns used at top tech companies.', level: 'Advanced' },
    { id: 'ml', name: 'Machine Learning', icon: '🤖', color: '#FF9F43', lessons: 48, students: '95K+', desc: 'Build intelligent systems. Neural networks, deep learning, and AI applications.', level: 'Advanced' },
    { id: 'ai', name: 'Artificial Intelligence', icon: '🧠', color: '#A55EEA', lessons: 44, students: '80K+', desc: 'Advanced AI concepts. NLP, computer vision, reinforcement learning, and more.', level: 'Advanced' },
    { id: 'cloud', name: 'Cloud Computing', icon: '☁️', color: '#45B7D1', lessons: 36, students: '55K+', desc: 'Master AWS, GCP, Azure. Deploy, scale, and manage cloud infrastructure.', level: 'Advanced' },
  ],
};

export const ALL_LANGUAGES = [...LANGUAGES.beginner, ...LANGUAGES.intermediate, ...LANGUAGES.advanced];

export const AI_FEATURES = [
  { id: 'ai-teacher', title: 'AI Teacher', desc: 'Learn concepts explained like a human teacher with step-by-step walkthroughs and real-world examples.', icon: '🎓', gradient: 'from-purple-500 to-violet-600', link: '/ai-teacher' },
  { id: 'ai-chatbot', title: 'AI Chatbot', desc: '24/7 intelligent assistant that answers your coding questions instantly in any programming language.', icon: '💬', gradient: 'from-blue-500 to-cyan-500', link: '/ai-chatbot' },
  { id: 'ai-quiz', title: 'AI Quiz Generator', desc: 'Auto-generated quizzes with MCQs, coding challenges, and instant scoring with explanations.', icon: '📝', gradient: 'from-green-500 to-emerald-500', link: '/ai-quiz' },
  { id: 'ai-mentor', title: 'AI Coding Mentor', desc: 'Get your code reviewed, bugs detected, and optimization tips from an AI mentor.', icon: '🔍', gradient: 'from-orange-500 to-amber-500', link: '/ai-mentor' },
  { id: 'ai-planner', title: 'AI Study Planner', desc: 'Personalized learning schedules, goal tracking, and smart study recommendations.', icon: '📅', gradient: 'from-pink-500 to-rose-500', link: '/ai-study-planner' },
  { id: 'ai-interview', title: 'AI Interview Coach', desc: 'Mock technical interviews with coding challenges, system design, and AI feedback.', icon: '🎯', gradient: 'from-red-500 to-orange-500', link: '/ai-interview' },
  { id: 'ai-voice', title: 'AI Voice Teacher', desc: 'Learn through natural voice conversations with speech-to-text and text-to-speech.', icon: '🎙️', gradient: 'from-indigo-500 to-purple-500', link: '/ai-voice' },
  { id: 'ai-progress', title: 'AI Progress Analyzer', desc: 'Track strengths, monitor learning progress, and get personalized improvement plans.', icon: '📊', gradient: 'from-teal-500 to-cyan-500', link: '/dashboard' },
];

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: 0,
    annual: 0,
    desc: 'Get started with programming basics',
    badge: null,
    features: [
      'Basic course access (5 languages)',
      'Limited AI Chatbot (10 queries/day)',
      'Basic quizzes',
      'Community forum access',
      'Code playground (limited runs)',
    ],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Premium',
    price: 19,
    annual: 15,
    desc: 'Accelerate your learning journey',
    badge: 'Most Popular',
    features: [
      'All course access (15 languages)',
      'Unlimited AI Teacher',
      'Unlimited AI Chatbot',
      'AI Coding Mentor',
      'AI Quiz Generator',
      'Progress Analytics',
      'Coding challenges & projects',
      'Certificates',
    ],
    cta: 'Go Premium',
    popular: true,
  },
  {
    name: 'Pro',
    price: 39,
    annual: 29,
    desc: 'Complete career transformation',
    badge: 'Best Value',
    features: [
      'Everything in Premium',
      'AI Interview Coach',
      'AI Voice Teacher',
      'AI Study Planner',
      'Advanced projects',
      'Career guidance',
      'Priority support',
      '1-on-1 AI mentoring sessions',
      'Resume & portfolio review',
    ],
    cta: 'Go Pro',
    popular: false,
  },
];

export const TESTIMONIALS = [
  { name: 'Aisha Patel', role: 'Software Engineer @ Google', text: 'Luxora Code AI transformed my career. The AI teacher explained complex algorithms better than any course I\'ve taken.', avatar: '👩‍💻', rating: 5 },
  { name: 'Marcus Chen', role: 'Full-Stack Developer', text: 'The AI Interview Coach helped me ace my technical interviews. I got offers from 3 FAANG companies!', avatar: '👨‍💻', rating: 5 },
  { name: 'Sofia Rodriguez', role: 'Data Scientist', text: 'The personalized study plans kept me on track. I went from zero coding knowledge to a data science job in 8 months.', avatar: '👩‍🔬', rating: 5 },
  { name: 'James Kim', role: 'CS Student', text: 'The coding playground and AI mentor are incredible. Real-time feedback on my code makes learning so much faster.', avatar: '🧑‍🎓', rating: 5 },
];

export const STATS = [
  { label: 'Active Students', value: 250000, suffix: '+', prefix: '' },
  { label: 'Programming Languages', value: 15, suffix: '+', prefix: '' },
  { label: 'AI-Generated Lessons', value: 500, suffix: '+', prefix: '' },
  { label: 'Success Rate', value: 94, suffix: '%', prefix: '' },
];

export const CHALLENGES = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', language: 'Python', category: 'Arrays', solved: 45230, acceptance: 78 },
  { id: 2, title: 'Reverse Linked List', difficulty: 'Easy', language: 'Java', category: 'Linked Lists', solved: 38910, acceptance: 72 },
  { id: 3, title: 'Valid Parentheses', difficulty: 'Easy', language: 'JavaScript', category: 'Stacks', solved: 41500, acceptance: 68 },
  { id: 4, title: 'Merge Intervals', difficulty: 'Medium', language: 'Python', category: 'Arrays', solved: 28400, acceptance: 55 },
  { id: 5, title: 'Binary Tree Level Order', difficulty: 'Medium', language: 'C++', category: 'Trees', solved: 25100, acceptance: 61 },
  { id: 6, title: 'LRU Cache', difficulty: 'Medium', language: 'Java', category: 'Design', solved: 19800, acceptance: 42 },
  { id: 7, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', language: 'C++', category: 'Binary Search', solved: 12300, acceptance: 35 },
  { id: 8, title: 'Serialize Binary Tree', difficulty: 'Hard', language: 'Python', category: 'Trees', solved: 10500, acceptance: 38 },
];

export const PROJECTS = [
  { id: 1, title: 'AI Chatbot with Python', difficulty: 'Intermediate', tech: ['Python', 'Flask', 'OpenAI'], desc: 'Build a conversational AI chatbot using Python and OpenAI API.', duration: '2 weeks', likes: 1240 },
  { id: 2, title: 'E-commerce Website', difficulty: 'Advanced', tech: ['React', 'Node.js', 'MongoDB'], desc: 'Full-stack e-commerce platform with payment integration.', duration: '4 weeks', likes: 2100 },
  { id: 3, title: 'Portfolio Website', difficulty: 'Beginner', tech: ['HTML', 'CSS', 'JavaScript'], desc: 'Create a stunning personal portfolio website from scratch.', duration: '1 week', likes: 3400 },
  { id: 4, title: 'Weather Dashboard', difficulty: 'Beginner', tech: ['JavaScript', 'API', 'CSS'], desc: 'Real-time weather app with beautiful UI and API integration.', duration: '1 week', likes: 1800 },
  { id: 5, title: 'Social Media App', difficulty: 'Advanced', tech: ['React', 'Firebase', 'Tailwind'], desc: 'Build a real-time social media platform with authentication.', duration: '3 weeks', likes: 1560 },
  { id: 6, title: 'Machine Learning Pipeline', difficulty: 'Advanced', tech: ['Python', 'Scikit-learn', 'Pandas'], desc: 'End-to-end ML pipeline for data preprocessing, training, and evaluation.', duration: '3 weeks', likes: 980 },
];

export const MOCK_USER = {
  name: 'Rohit',
  email: 'rohit@example.com',
  avatar: '🧑‍💻',
  plan: 'Premium',
  streak: 12,
  coursesCompleted: 5,
  totalCourses: 15,
  challengesSolved: 87,
  rank: 1243,
  xp: 4560,
  level: 12,
  joinedDate: '2024-06-15',
  skills: {
    python: 85,
    javascript: 72,
    java: 45,
    dsa: 60,
    sql: 55,
    html_css: 90,
  },
  recentActivity: [
    { type: 'lesson', title: 'Python Decorators', date: '2 hours ago', icon: '📚' },
    { type: 'challenge', title: 'Two Sum (Easy)', date: '5 hours ago', icon: '🏆' },
    { type: 'quiz', title: 'JavaScript Arrays Quiz', date: '1 day ago', icon: '📝' },
    { type: 'project', title: 'Weather Dashboard', date: '2 days ago', icon: '🚀' },
    { type: 'lesson', title: 'SQL Joins Deep Dive', date: '3 days ago', icon: '📚' },
  ],
  certificates: [
    { title: 'Python Fundamentals', date: 'Jan 2025', icon: '🐍' },
    { title: 'Web Development Basics', date: 'Mar 2025', icon: '🌐' },
    { title: 'JavaScript Mastery', date: 'May 2025', icon: '⚡' },
  ],
  badges: [
    { title: 'First Code', icon: '🌟', earned: true },
    { title: '7-Day Streak', icon: '🔥', earned: true },
    { title: '30-Day Streak', icon: '💎', earned: false },
    { title: 'Bug Hunter', icon: '🐛', earned: true },
    { title: 'Quiz Master', icon: '🧠', earned: true },
    { title: 'Project Builder', icon: '🏗️', earned: false },
    { title: 'Top 100', icon: '🏅', earned: false },
    { title: 'AI Explorer', icon: '🤖', earned: true },
  ],
};

export const CODE_TEMPLATES = {
  python: `# Welcome to Luxora Code AI Playground!
# Try writing your Python code here

def greet(name):
    """A simple greeting function"""
    return f"Hello, {name}! Welcome to Luxora Code AI! 🚀"

# Call the function
message = greet("Developer")
print(message)

# Try a list comprehension
squares = [x**2 for x in range(1, 11)]
print(f"Squares: {squares}")
`,
  javascript: `// Welcome to Luxora Code AI Playground!
// Try writing your JavaScript code here

function greet(name) {
  return \`Hello, \${name}! Welcome to Luxora Code AI! 🚀\`;
}

// Call the function
const message = greet("Developer");
console.log(message);

// Try array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);
`,
  java: `// Welcome to Luxora Code AI Playground!
// Try writing your Java code here

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Developer! Welcome to Luxora Code AI! 🚀");

        // Try a loop
        for (int i = 1; i <= 5; i++) {
            System.out.println("Square of " + i + " = " + (i * i));
        }
    }
}
`,
  cpp: `// Welcome to Luxora Code AI Playground!
// Try writing your C++ code here

#include <iostream>
#include <vector>
using namespace std;

int main() {
    cout << "Hello, Developer! Welcome to Luxora Code AI! 🚀" << endl;

    // Try a vector
    vector<int> numbers = {1, 2, 3, 4, 5};
    for (int n : numbers) {
        cout << "Square of " << n << " = " << n * n << endl;
    }

    return 0;
}
`,
  c: `/* Welcome to Luxora Code AI Playground! */
/* Try writing your C code here */

#include <stdio.h>

int main() {
    printf("Hello, Developer! Welcome to Luxora Code AI! 🚀\\n");

    // Try a loop
    for (int i = 1; i <= 5; i++) {
        printf("Square of %d = %d\\n", i, i * i);
    }

    return 0;
}
`,
  typescript: `// Welcome to Luxora Code AI Playground!
// Try writing your TypeScript code here

interface User {
  name: string;
  level: number;
}

function greet(user: User): string {
  return \`Hello, \${user.name}! You're at level \${user.level} 🚀\`;
}

const developer: User = { name: "Developer", level: 1 };
console.log(greet(developer));
`,
  sql: `-- Welcome to Luxora Code AI Playground!
-- Try writing your SQL queries here

-- Create a sample table
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  language TEXT,
  score INTEGER
);

-- Insert sample data
INSERT INTO students VALUES (1, 'Alice', 'Python', 95);
INSERT INTO students VALUES (2, 'Bob', 'JavaScript', 88);
INSERT INTO students VALUES (3, 'Carol', 'Java', 92);

-- Query the data
SELECT name, language, score
FROM students
ORDER BY score DESC;
`,
  php: `<?php
// Welcome to Luxora Code AI Playground!
// Try writing your PHP code here

function greet($name) {
    return "Hello, $name! Welcome to Luxora Code AI! 🚀";
}

echo greet("Developer") . "\\n";

// Try an array
$languages = ["Python", "JavaScript", "Java", "C++"];
foreach ($languages as $index => $lang) {
    echo ($index + 1) . ". $lang\\n";
}
?>
`,
};

export const QUIZ_QUESTIONS = {
  python: [
    {
      question: 'What is the output of: print(type([]))',
      options: ["<class 'list'>", "<class 'tuple'>", "<class 'dict'>", "<class 'set'>"],
      correct: 0,
      explanation: 'An empty [] creates an empty list in Python, so type([]) returns <class \'list\'>.',
    },
    {
      question: 'Which keyword is used to define a function in Python?',
      options: ['function', 'func', 'def', 'define'],
      correct: 2,
      explanation: 'In Python, the "def" keyword is used to define a function.',
    },
    {
      question: 'What does the "len()" function do?',
      options: ['Returns the length of an object', 'Creates a new list', 'Sorts a list', 'Converts to string'],
      correct: 0,
      explanation: 'The len() function returns the number of items in an object (string, list, tuple, dict, etc.).',
    },
    {
      question: 'Which of the following is a mutable data type in Python?',
      options: ['String', 'Tuple', 'List', 'Integer'],
      correct: 2,
      explanation: 'Lists are mutable in Python, meaning their elements can be changed after creation.',
    },
    {
      question: 'What is a decorator in Python?',
      options: ['A design pattern', 'A function that modifies another function', 'A type of loop', 'A CSS feature'],
      correct: 1,
      explanation: 'A decorator is a function that takes another function and extends its behavior without modifying it.',
    },
  ],
  javascript: [
    {
      question: 'What is the output of: typeof null',
      options: ['"null"', '"undefined"', '"object"', '"boolean"'],
      correct: 2,
      explanation: 'This is a well-known JavaScript quirk. typeof null returns "object" due to a legacy bug.',
    },
    {
      question: 'Which method adds an element to the end of an array?',
      options: ['push()', 'pop()', 'shift()', 'unshift()'],
      correct: 0,
      explanation: 'push() adds one or more elements to the end of an array and returns the new length.',
    },
    {
      question: 'What does "===" compare?',
      options: ['Value only', 'Type only', 'Value and type', 'Reference'],
      correct: 2,
      explanation: '=== is the strict equality operator that compares both value and type without coercion.',
    },
  ],
};

export const INTERVIEW_QUESTIONS = [
  { id: 1, type: 'coding', difficulty: 'Easy', title: 'Reverse a String', description: 'Write a function that reverses a string without using built-in reverse methods.', timeLimit: 15 },
  { id: 2, type: 'coding', difficulty: 'Medium', title: 'Valid Anagram', description: 'Given two strings, determine if they are anagrams of each other.', timeLimit: 20 },
  { id: 3, type: 'system-design', difficulty: 'Hard', title: 'Design a URL Shortener', description: 'Design a system like bit.ly that can shorten URLs and redirect users.', timeLimit: 30 },
  { id: 4, type: 'behavioral', difficulty: 'Medium', title: 'Tell me about a challenging project', description: 'Describe a technically challenging project you worked on and how you overcame obstacles.', timeLimit: 10 },
  { id: 5, type: 'coding', difficulty: 'Hard', title: 'LRU Cache Implementation', description: 'Design and implement a Least Recently Used (LRU) cache.', timeLimit: 30 },
];
