
import { Role } from './types';

export const ROLES: Role[] = [
  { id: 'swe', name: 'Software Engineer', description: 'Frontend, Backend, or Full Stack development roles.', icon: '💻' },
  { id: 'da', name: 'Data Analyst', description: 'Data visualization, SQL, and statistical analysis.', icon: '📊' },
  { id: 'ux', name: 'UI/UX Designer', description: 'User interface design, prototyping, and user research.', icon: '🎨' },
  { id: 'ml', name: 'AI/ML Engineer', description: 'Model development, deep learning, and data engineering.', icon: '🧠' },
  { id: 'hr', name: 'Human Resources', description: 'Talent acquisition, employee relations, and culture.', icon: '👥' },
  { id: 'pm', name: 'Product Manager', description: 'Product strategy, roadmap planning, and stakeholder management.', icon: '🚀' }
];

export const MAX_QUESTIONS = 5;
export const QUESTION_TIMER = 120; // 2 minutes in seconds
