
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin({ name, email });
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:flex flex-col justify-center items-start p-12 lg:p-24 bg-indigo-600 text-white w-1/2">
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8 border border-white/30 backdrop-blur-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6">Master your <br/>communication.</h1>
        <p className="text-xl text-indigo-100 max-w-md">The world's most sophisticated AI coach for your next big interview. Speak with confidence, landed with intent.</p>
        
        <div className="mt-12 space-y-4">
          <div className="flex items-center space-x-3 text-indigo-100">
             <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">✓</div>
             <span className="font-medium">Real-time AI voice assistance</span>
          </div>
          <div className="flex items-center space-x-3 text-indigo-100">
             <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">✓</div>
             <span className="font-medium">Deep behavioral analytics</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Join CarrerPilot AI</h2>
            <p className="text-slate-500">Enter your details to begin your personalized session.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 transform active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
            >
              <span>Get Started</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </form>

          <p className="mt-12 text-center text-slate-400 text-sm">
            CarrerPilot AI is used by professionals at top tech companies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
