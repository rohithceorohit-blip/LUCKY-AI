import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AITeacher from './pages/AITeacher';
import AIChatbot from './pages/AIChatbot';
import AIQuizGenerator from './pages/AIQuizGenerator';
import AICodingMentor from './pages/AICodingMentor';
import AIStudyPlanner from './pages/AIStudyPlanner';
import AIInterviewCoach from './pages/AIInterviewCoach';
import AIVoiceTeacher from './pages/AIVoiceTeacher';
import CodingPlayground from './pages/CodingPlayground';
import Languages from './pages/Languages';
import Challenges from './pages/Challenges';
import Projects from './pages/Projects';
import Community from './pages/Community';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

export default function App() {
  const location = useLocation();
  
  // Hide Navbar/Footer inside the full-screen coding playground and chatbot routes for optimized editing experience
  const hideLayout = location.pathname === '/playground' || location.pathname === '/ai-chatbot';

  return (
    <>
      {!hideLayout && <Navbar />}
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* AI Features */}
          <Route path="/ai-teacher" element={<AITeacher />} />
          <Route path="/ai-chatbot" element={<AIChatbot />} />
          <Route path="/ai-quiz" element={<AIQuizGenerator />} />
          <Route path="/ai-mentor" element={<AICodingMentor />} />
          <Route path="/ai-study-planner" element={<AIStudyPlanner />} />
          <Route path="/ai-interview" element={<AIInterviewCoach />} />
          <Route path="/ai-voice" element={<AIVoiceTeacher />} />
          
          {/* Practice & Content */}
          <Route path="/playground" element={<CodingPlayground />} />
          <Route path="/languages" element={<Languages />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/community" element={<Community />} />
          <Route path="/pricing" element={<Pricing />} />
          
          {/* Brand/Auth */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </>
  );
}
