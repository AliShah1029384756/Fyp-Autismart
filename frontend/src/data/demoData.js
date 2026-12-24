/** Frontend-only demo data for public tour (no backend). */

export const DEMO_CHILD = {
  id: 'demo-child-1',
  _id: 'demo-child-1',
  name: 'Demo Child',
  fullName: 'Demo Child',
  age: 6,
  gender: 'Not specified',
  dateOfBirth: 'Demo only',
  diagnosis: 'Illustrative placeholder — not a real diagnosis',
  notes: 'Synthetic placeholder for UI demonstration only. Not clinical data and not saved.',
};

export const DEMO_ASSESSMENTS = [
  {
    id: 'demo-asm-1',
    title: 'Sample Assessment 1',
    date: 'Demo only',
    score: 72,
    level: 'Demo placeholder',
    summary: 'Illustrative UI text only. Not an assessment result or clinical finding.',
  },
  {
    id: 'demo-asm-2',
    title: 'Sample Assessment 2',
    date: 'Demo only',
    score: 65,
    level: 'Demo placeholder',
    summary: 'Illustrative UI text only. Not an assessment result or clinical finding.',
  },
  {
    id: 'demo-asm-3',
    title: 'Sample Assessment 3',
    date: 'Demo only',
    score: 78,
    level: 'Demo placeholder',
    summary: 'Illustrative UI text only. Not an assessment result or clinical finding.',
  },
];

export const DEMO_CHAT = [
  {
    id: 1,
    role: 'user',
    text: 'This is a placeholder conversation for demonstrating the chat interface.',
    time: '10:12 AM',
  },
  {
    id: 2,
    role: 'assistant',
    text: 'This is sample UI content only, not personalized or clinical guidance.',
    time: '10:13 AM',
  },
  {
    id: 3,
    role: 'user',
    text: 'Are these sample scores clinical results?',
    time: '10:15 AM',
  },
  {
    id: 4,
    role: 'assistant',
    text: 'No. All demo scores and summaries are illustrative placeholders, not assessments or clinical findings.',
    time: '10:16 AM',
  },
];

export const demoUserForRole = (role) => {
  const base = {
    id: `demo-${role}`,
    isDemo: true,
    email: `demo.${role}@autismart.local`,
  };
  if (role === 'caregiver') {
    return { ...base, name: 'Demo Caregiver', fullName: 'Demo Caregiver', role: 'caregiver' };
  }
  if (role === 'expert') {
    return { ...base, name: 'Demo Expert', fullName: 'Demo Expert', role: 'expert' };
  }
  return { ...base, name: 'Demo Guest', fullName: 'Demo Guest', role: 'guest' };
};
