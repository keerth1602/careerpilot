
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, InterviewSession } from '../types';
import { generateNextQuestion } from '../services/geminiService';
import Timer from './Timer';
import { QUESTION_TIMER } from '../constants';

interface ChatInterfaceProps {
  session: InterviewSession;
  onUpdateSession: (session: InterviewSession) => void;
  onComplete: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ session, onUpdateSession, onComplete }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [transcription, setTranscription] = useState('');
  
  const recognitionRef = useRef<any>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setTranscription(finalTranscript + interimTranscript);
        setInput(finalTranscript + interimTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }

    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakText = useCallback((text: string) => {
    window.speechSynthesis.cancel();
    speechRef.current = new SpeechSynthesisUtterance(text);
    speechRef.current.onstart = () => setIsAiSpeaking(true);
    speechRef.current.onend = () => setIsAiSpeaking(false);
    window.speechSynthesis.speak(speechRef.current);
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      setTranscription('');
      setInput('');
      recognitionRef.current?.start();
      setIsRecording(true);
    }
  };

  const handleNextQuestion = async (currentSession: InterviewSession) => {
    setIsLoading(true);
    try {
      const questionText = await generateNextQuestion(currentSession);
      const aiMessage: Message = {
        id: Date.now().toString(),
        role: 'ai',
        content: questionText,
        timestamp: new Date()
      };
      
      const updated = {
        ...currentSession,
        messages: [...currentSession.messages, aiMessage]
      };
      onUpdateSession(updated);
      speakText(questionText);
    } catch (error) {
      console.error("Error generating question:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (session.messages.length === 0) {
      handleNextQuestion(session);
    } else if (session.messages[session.messages.length - 1].role === 'ai') {
      // Speak initial/last AI question if not already speaking
      if (!window.speechSynthesis.speaking) {
         speakText(session.messages[session.messages.length - 1].content);
      }
    }
  }, []);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    if (isRecording) {
      recognitionRef.current?.stop();
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    const nextIndex = session.currentQuestionIndex + 1;
    const isFinished = nextIndex >= session.questionCount;

    const updatedSession = {
      ...session,
      messages: [...session.messages, userMessage],
      currentQuestionIndex: nextIndex
    };

    onUpdateSession(updatedSession);
    setInput('');
    setTranscription('');

    if (isFinished) {
      onComplete();
    } else {
      await handleNextQuestion(updatedSession);
    }
  };

  const currentQuestion = session.messages.filter(m => m.role === 'ai').pop();
  const progress = (session.currentQuestionIndex / session.questionCount) * 100;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-100px)] max-w-7xl mx-auto gap-6 px-4">
      {/* Main Session View */}
      <div className="flex-1 flex flex-col bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden relative">
        {/* Header with Progress */}
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center space-x-3">
             <div className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
               Q{session.currentQuestionIndex + 1} of {session.questionCount}
             </div>
             <h2 className="font-bold text-slate-800">{session.role.name} Simulation</h2>
          </div>
          <Timer duration={QUESTION_TIMER} isActive={!isLoading && !isAiSpeaking} onTimeUp={handleSubmit} />
        </div>

        <div className="w-full h-1 bg-slate-50">
          <div className="bg-indigo-500 h-full transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>

        {/* Center Stage: The Question */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16 text-center">
           {isLoading ? (
             <div className="space-y-4 animate-pulse">
                <div className="h-10 w-96 bg-slate-100 rounded-full mx-auto"></div>
                <div className="h-4 w-64 bg-slate-50 rounded-full mx-auto"></div>
             </div>
           ) : (
             <div className="max-w-2xl animate-in fade-in zoom-in-95 duration-500">
               {isAiSpeaking && (
                 <div className="flex items-center justify-center space-x-1 mb-8">
                   {[1, 2, 3, 4, 5].map(i => (
                     <div key={i} className="w-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ height: `${Math.random() * 24 + 12}px`, animationDelay: `${i * 0.1}s` }} />
                   ))}
                 </div>
               )}
               <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
                 {currentQuestion?.content || "Waiting for question..."}
               </h1>
               <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">AI Interviewer is asking...</p>
             </div>
           )}
        </div>

        {/* User Input Stage */}
        <div className="p-8 border-t border-slate-50 bg-slate-50/50">
           {isRecording && (
             <div className="mb-6 p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100 text-indigo-900 italic text-center text-lg animate-in slide-in-from-bottom-4 duration-300">
                "{transcription || 'Listening...'}"
             </div>
           )}

           <div className="flex items-center space-x-4">
              <button
                type="button"
                onClick={toggleRecording}
                disabled={isLoading || isAiSpeaking}
                className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                  isRecording 
                    ? 'bg-red-500 text-white shadow-lg shadow-red-100 mic-pulse' 
                    : 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:scale-105'
                } disabled:opacity-50 disabled:grayscale`}
              >
                {isRecording ? (
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H10a1 1 0 01-1-1v-4z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                )}
              </button>

              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isRecording ? "Transcription in progress..." : "Type or speak your answer..."}
                  className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                />
              </div>

              <button
                onClick={() => handleSubmit()}
                disabled={!input.trim() || isLoading}
                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 disabled:opacity-50 transition-all flex items-center space-x-2"
              >
                <span>Next</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
           </div>
        </div>
      </div>

      {/* Side Insights (Yoodli Style) */}
      <div className="w-full lg:w-80 space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Live Insights</h3>
           <div className="space-y-6">
              <div className="flex justify-between items-center">
                 <span className="text-slate-600 text-sm font-medium">Eye Contact</span>
                 <span className="text-green-500 text-xs font-bold bg-green-50 px-2 py-0.5 rounded">Optimal</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-slate-600 text-sm font-medium">Filler Words</span>
                 <span className="text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded">2 detected</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-slate-600 text-sm font-medium">Pacing</span>
                 <span className="text-indigo-500 text-xs font-bold bg-indigo-50 px-2 py-0.5 rounded">130 wpm</span>
              </div>
           </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl shadow-slate-200 overflow-hidden relative group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl -mr-16 -mt-16 group-hover:bg-indigo-500/30 transition-all duration-1000"></div>
           <h3 className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">Tips</h3>
           <p className="text-sm text-slate-300 leading-relaxed italic">
             "Try using the STAR method for behavioral questions: Situation, Task, Action, and Result."
           </p>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
