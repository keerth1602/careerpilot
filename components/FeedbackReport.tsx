
import React from 'react';
import { EvaluationResult, InterviewSession } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface FeedbackReportProps {
  evaluation: EvaluationResult;
  session: InterviewSession;
  onRestart: () => void;
}

const FeedbackReport: React.FC<FeedbackReportProps> = ({ evaluation, session, onRestart }) => {
  const chartData = [
    { subject: 'Clarity', A: evaluation.scores.clarity, fullMark: 100 },
    { subject: 'Technical', A: evaluation.scores.technicalAccuracy, fullMark: 100 },
    { subject: 'Confidence', A: evaluation.scores.confidence, fullMark: 100 },
    { subject: 'Communication', A: evaluation.scores.communication, fullMark: 100 },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8 animate-in fade-in duration-700">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-10 bg-indigo-600 text-white flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div>
            <h1 className="text-4xl font-extrabold mb-2">Interview Summary</h1>
            <p className="text-indigo-100 text-lg opacity-90">
              Role: {session.role.name} • Level: {session.difficulty}
            </p>
          </div>
          <div className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 min-w-[180px]">
            <span className="text-sm font-medium uppercase tracking-widest opacity-80 mb-1">Overall Score</span>
            <span className="text-6xl font-black">{evaluation.overallScore}%</span>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Chart Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Skill Breakdown
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
                  <Radar
                    name="Performance"
                    dataKey="A"
                    stroke="#4f46e5"
                    fill="#4f46e5"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {chartData.map((skill) => (
                <div key={skill.subject} className="bg-slate-50 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-semibold text-slate-700">{skill.subject}</span>
                    <span className="text-indigo-600 font-bold">{skill.A}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${skill.A}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analysis Section */}
          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <span className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center mr-3">✓</span>
                Key Strengths
              </h3>
              <ul className="space-y-3">
                {evaluation.strengths.map((s, i) => (
                  <li key={i} className="flex items-start text-slate-600 bg-green-50/50 p-3 rounded-xl border border-green-100">
                    <span className="text-green-500 mr-2 font-bold">•</span>
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center mr-3">!</span>
                Growth Opportunities
              </h3>
              <ul className="space-y-3">
                {evaluation.areasToImprove.map((a, i) => (
                  <li key={i} className="flex items-start text-slate-600 bg-amber-50/50 p-3 rounded-xl border border-amber-100">
                    <span className="text-amber-500 mr-2 font-bold">•</span>
                    {a}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="p-8 bg-slate-50 border-t border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Sample Improved Answer</h3>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-slate-700 italic leading-relaxed shadow-sm">
            "{evaluation.sampleBetterAnswer}"
          </div>
          
          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Final Feedback</h3>
            <p className="text-slate-600 leading-relaxed">
              {evaluation.finalSummary}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center pb-12">
        <button
          onClick={onRestart}
          className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 transform hover:scale-105"
        >
          New Interview Practice
        </button>
      </div>
    </div>
  );
};

export default FeedbackReport;
