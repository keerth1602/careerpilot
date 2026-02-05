
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import RoleSelector from './components/RoleSelector';
import ChatInterface from './components/ChatInterface';
import FeedbackReport from './components/FeedbackReport';
import { Role, Difficulty, InterviewSession, EvaluationResult, User } from './types';
import { evaluateInterview } from './services/geminiService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('interview_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('interview_user');
      }
    }
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('interview_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    setSession(null);
    setEvaluation(null);
    localStorage.removeItem('interview_user');
  };

  const startInterview = (role: Role, difficulty: Difficulty, questionCount: number) => {
    setSession({
      role,
      difficulty,
      questionCount,
      currentQuestionIndex: 0,
      messages: [],
      status: 'interviewing'
    });
    setEvaluation(null);
  };

  const updateSession = (newSession: InterviewSession) => {
    setSession(newSession);
  };

  const finishInterview = async () => {
    if (!session) return;
    
    setIsEvaluating(true);
    try {
      const result = await evaluateInterview(session);
      setEvaluation(result);
      setSession({ ...session, status: 'completed' });
    } catch (error) {
      alert("Something went wrong during evaluation. Please try again.");
      console.error(error);
    } finally {
      setIsEvaluating(false);
    }
  };

  const restart = () => {
    setSession(null);
    setEvaluation(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex flex-col font-sans text-slate-900">
      {/* Navbar (Always visible user info) */}
      <header className="yoodli-glass sticky top-0 z-[100] px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={restart}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight text-slate-800 uppercase">CareerPilot AI</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4 bg-slate-50 p-2 pl-4 pr-3 rounded-2xl border border-slate-100">
             <div className="text-right">
                <p className="text-xs font-bold text-slate-900 leading-none">{user.name}</p>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">{user.email}</p>
             </div>
             <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold border border-indigo-200">
                {user.name.charAt(0).toUpperCase()}
             </div>
             <button 
                onClick={handleLogout}
                className="ml-2 text-slate-300 hover:text-red-500 transition-colors"
                title="Log out"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
             </button>
          </div>
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-bold text-slate-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">Dashboard</a>
            <a href="#" className="hover:text-indigo-600 transition-colors whitespace-nowrap">Save and Refresh</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Backend</a>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto py-8">
        {isEvaluating ? (
          <div className="flex flex-col items-center justify-center h-[70vh] space-y-8 animate-in fade-in duration-500">
            <div className="relative">
              <div className="w-24 h-24 border-b-4 border-indigo-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                 </div>
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-slate-900">Analyzing Your Session</h2>
              <p className="text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">Gemini is processing your response patterns, sentiment, and technical accuracy.</p>
            </div>
          </div>
        ) : !session ? (
          <RoleSelector onStart={startInterview} />
        ) : session.status === 'interviewing' ? (
          <ChatInterface 
            session={session} 
            onUpdateSession={updateSession} 
            onComplete={finishInterview}
          />
        ) : evaluation ? (
          <FeedbackReport 
            evaluation={evaluation} 
            session={session} 
            onRestart={restart} 
          />
        ) : null}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">© 2024 CareerPilot AI</p>
            <p className="text-slate-300 text-[10px] font-bold mt-1">EMPOWERING CAREERS WITH GOOGLE GEMINI 3 FLASH</p>
          </div>
          <div className="flex space-x-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Career Blog</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
