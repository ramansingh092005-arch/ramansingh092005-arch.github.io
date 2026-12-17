// Experience, recognition, positions and education. Source: resume (December 2026).

export type RecordRow = { when: string; what: string; where: string; detail?: string };

export const experience: RecordRow[] = [
  {
    when: '2026 —',
    what: 'Quant Researcher',
    where: 'WorldQuant BRAIN · remote',
    detail: 'Alpha signals for global equities: Python signal pipelines, backtests, factor evaluation under risk and turnover limits.',
  },
  {
    when: '2025',
    what: 'Developer, CM Dashboard',
    where: 'India Invents · Govt. of NCT of Delhi',
    detail: 'Real-time analytics dashboard for the Chief Minister’s Office. All-India Rank 2 among 10 lakh+ registrations.',
  },
  {
    when: '2026',
    what: 'Co-author, PacketLLM',
    where: 'IIIT Nagpur · IEEE (under review)',
    detail: 'Dual-stage SecRoBERTa + Llama-3 intrusion detection with confidence-aware routing.',
  },
];

export const recognition: RecordRow[] = [
  { when: '2026', what: 'Gold Level', where: 'WorldQuant Challenge · WorldQuant BRAIN', detail: 'Certificate of accomplishment' },
  { when: '2026', what: 'All-India Rank 2', where: 'India Invents, Bharat Mandapam', detail: 'CM Dashboard, among 10 lakh+ registrations' },
  { when: '2025', what: 'Finalist', where: 'Smart India Hackathon 2025', detail: 'AdvaBlue: bike accident detection and emergency alerts' },
  { when: '2026', what: 'Semi-finalist', where: 'Flipkart GRiD' },
  { when: '2026', what: 'Proposal', where: 'Google Summer of Code · Eclipse Foundation', detail: 'AEGIS 2.0, Software Defined Vehicle (large project)' },
];

export const positions: RecordRow[] = [
  { when: '2026 —', what: 'ICPC Campus Ambassador', where: 'IIIT Nagpur', detail: 'Campus outreach; 50+ teams participated' },
  { when: '2025 —', what: 'Core member', where: 'GDG & DotSlash Coding Club', detail: 'Workshops, talks, hackathons; founding team of the Quant Club' },
];

export const education = {
  degree: 'B.Tech, Electronics & Communication Engineering',
  institute: 'Indian Institute of Information Technology, Nagpur',
  years: '2024 — present',
  cgpa: '8.44',
  note: 'SGPA 6.96 → 9.75 by the 4th semester',
  courses: ['Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'DBMS', 'System Design', 'OOP', 'Probability & Statistics', 'Linear Algebra'],
};

export const toolkit = [
  { group: 'Languages', items: ['C/C++', 'Python', 'TypeScript', 'Java', 'SQL', 'Dart'] },
  { group: 'Product', items: ['React', 'Flutter', 'React Native', 'Node.js', 'NestJS'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Prisma', 'Redis', 'Supabase'] },
  { group: 'Applied ML', items: ['BERT / RoBERTa', 'LLMs', 'RAG', 'TensorFlow'] },
];
