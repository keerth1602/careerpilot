
import React, { useState } from 'react';
import { ROLES } from '../constants';
import { Role, Difficulty } from '../types';

interface RoleSelectorProps {
  onStart: (role: Role, difficulty: Difficulty, questionCount: number) => void;
}

const RoleSelector: React.FC<RoleSelectorProps> = ({ onStart }) => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [questionCount, setQuestionCount] = useState<number>(5);

  const questionOptions = [
    { label: 'Short (5)', value: 5 },
    { label: 'Standard (10)', value: 10 },
    { label: 'Intensive (15)', value: 15 },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 animate-in fade-in duration-500">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Master Your Next Interview</h1>
        <p className="text-lg text-slate-600">Configure your session to match your actual upcoming interview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {ROLES.map((role) => (
          <button
            key={role.id}
            onClick={() => setSelectedRole(role)}
            className={`p-6 text-left rounded-2xl border-2 transition-all duration-200 hover:shadow-lg ${
              selectedRole?.id === role.id
                ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200'
                : 'border-slate-100 bg-white hover:border-indigo-300'
            }`}
          >
            <div className="text-4xl mb-3">{role.icon}</div>
            <h3 className="text-xl font-bold text-slate-800 mb-1">{role.name}</h3>
            <p className="text-sm text-slate-500 leading-snug">{role.description}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <span className="bg-indigo-100 text-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3 font-mono">2</span>
            Challenge Level
          </h3>
          <div className="flex flex-col gap-3">
            {Object.values(Difficulty).map((level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all text-left flex justify-between items-center ${
                  difficulty === level
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                }`}
              >
                {level}
                {difficulty === level && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <span className="bg-indigo-100 text-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3 font-mono">3</span>
            Interview Length
          </h3>
          <div className="flex flex-col gap-3">
            {questionOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setQuestionCount(opt.value)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all text-left flex justify-between items-center ${
                  questionCount === opt.value
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                }`}
              >
                {opt.label}
                {questionCount === opt.value && (
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center pb-10">
        <button
          onClick={() => selectedRole && onStart(selectedRole, difficulty, questionCount)}
          disabled={!selectedRole}
          className={`px-16 py-5 rounded-2xl text-xl font-extrabold transition-all ${
            selectedRole
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transform hover:-translate-y-1'
              : 'bg-slate-300 text-slate-100 cursor-not-allowed'
          }`}
        >
          Begin Simulation
        </button>
      </div>
    </div>
  );
};

export default RoleSelector;
