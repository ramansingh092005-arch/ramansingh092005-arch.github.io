// Identity, links and contact. Edit here; every page reads from this file.
// A link set to null is not rendered as a link (no dead buttons). Fill it in when you have the verified URL.

export const site = {
  name: 'Utkarsh Singh',
  shortName: 'Utkarsh',
  monogram: 'U/',
  url: 'https://ramansingh092005-arch.github.io',
  role: 'Founder · Engineer · Researcher',
  positioning:
    'I build technology at the intersection of real-world problems, software engineering, and applied research.',
  description:
    'Utkarsh Singh builds complete products for messy real-world workflows: Nyayika (legal practice), AasPaas (neighbourhood commerce) and NagarVaani (civic grievances). B.Tech ECE, IIIT Nagpur.',
  location: 'Nagpur · India',
  timezone: 'Asia/Kolkata',
  education: { institute: 'IIIT Nagpur', degree: 'B.Tech, Electronics & Communication', years: '2024 — present', cgpa: '8.44' },
  email: 'ramansingh092005@gmail.com',
  phone: { display: '+91 95194 96877', href: 'tel:+919519496877' },
} as const;

export type Social = { label: string; handle: string; url: string | null; note?: string };

export const socials: Social[] = [
  { label: 'GitHub', handle: 'ramansingh092005-arch', url: 'https://github.com/ramansingh092005-arch' },
  { label: 'LinkedIn', handle: 'utkarsh-singh-a07966274', url: 'https://www.linkedin.com/in/utkarsh-singh-a07966274/' },
];

export type Rating = { platform: string; value: string; detail: string; url: string | null };

// Ratings are from the resume. TODO: add each profile URL to make it a link.
export const ratings: Rating[] = [
  { platform: 'CodeChef', value: '4★', detail: 'max rating 1601', url: 'https://www.codechef.com/users/mad_coder_09' },
  { platform: 'Codeforces', value: '1225', detail: 'Pupil', url: 'https://codeforces.com/profile/utkarsh0402' },
  { platform: 'LeetCode', value: '1450', detail: 'contest rating', url: 'https://leetcode.com/u/SINGH_UTKAR0402/' },
];
