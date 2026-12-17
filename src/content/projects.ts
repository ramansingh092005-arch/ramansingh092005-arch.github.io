// Project content. Every claim here was checked against the code, docs or live product (December 2026).
// Screenshot names refer to files generated into public/work/<project>/ by `npm run images`.

export type Shot = { src: string; alt: string; caption?: string; kind: 'desktop' | 'phone' };
export type LinkItem = { label: string; url: string; note?: string };
export type Fact = { k: string; v: string };

export type Project = {
  slug: 'nyayika' | 'aaspaas' | 'nagarvaani';
  index: string;
  name: string;
  devanagari?: string;
  domain: string;
  tag: string;
  status: { label: string; tone: 'live' | 'beta' | 'demo' };
  oneLiner: string;
  summary: string;
  year: string;
  stack: string[];
  role: string;
  links: LinkItem[];
  facts: Fact[];
  cover: string;
  screenshotNote: string;
};

export const projects: Project[] = [
  {
    slug: 'nyayika',
    index: '01',
    name: 'Nyayika',
    devanagari: 'न्यायिका',
    domain: 'Legal practice operating system',
    tag: 'Legal-tech',
    status: { label: 'Live', tone: 'live' },
    oneLiner: 'A law firm’s practice, finally on the record.',
    summary:
      'Two apps on one API: Nyayika for advocates and their staff, Nyayika Client for the people they represent. Cases, hearings, documents, tasks, invoices and messages in one place, in English and Hindi.',
    year: '2026',
    stack: ['Flutter (web + Android)', 'NestJS', 'Prisma', 'PostgreSQL', 'Render'],
    role: 'Founder. Product, architecture and engineering.',
    links: [
      { label: 'Advocate app', url: 'https://nyayika-advocate.onrender.com/' },
      { label: 'Client app', url: 'https://nyayika-client.onrender.com/' },
    ],
    facts: [
      { k: 'Apps', v: 'Advocate + Client, one codebase' },
      { k: 'Backend', v: 'NestJS · Prisma · PostgreSQL' },
      { k: 'Documents', v: 'AES-256-GCM at rest' },
      { k: 'Languages', v: 'English · हिंदी' },
    ],
    cover: 'nyayika/ny-home',
    screenshotNote:
      'Interior screens: the Nyayika codebase running locally on its synthetic demo firm (“Verma & Associates (demo)”). No real client data.',
  },
  {
    slug: 'aaspaas',
    index: '02',
    name: 'AasPaas',
    devanagari: 'आसपास',
    domain: 'Hyperlocal commerce for the neighbourhood kirana',
    tag: 'Commerce',
    status: { label: 'Android beta', tone: 'beta' },
    oneLiner: 'The corner dukaan, with an operating system.',
    summary:
      'A two-sided system: a customer app to find nearby dukaans, order for pickup and scan to pay, and a shopkeeper app to run the counter: orders, stock, payments and the khata.',
    year: '2026',
    stack: ['React Native (Expo)', 'Node.js · Express', 'TypeScript', 'MongoDB', 'Razorpay'],
    // TODO: describe your exact role on AasPaas (e.g. 'Team build: API and shopkeeper app').
    role: 'Team build.',
    links: [{ label: 'Download the Android apps', url: 'https://aaspaas-download.onrender.com/' }],
    facts: [
      { k: 'Apps', v: 'Customer + Shopkeeper (Android)' },
      { k: 'Backend', v: 'Express · TypeScript · MongoDB' },
      { k: 'Payments', v: 'Razorpay UPI QR + webhooks' },
      { k: 'Sign-in', v: 'Phone + one-time code' },
    ],
    cover: 'aaspaas/dashboard-overview',
    screenshotNote:
      'Screens from the AasPaas project repository, captured on Android. Shop names, prices and totals are demo data.',
  },
  {
    slug: 'nagarvaani',
    index: '03',
    name: 'NagarVaani',
    devanagari: 'नगरवाणी',
    domain: 'Civic grievance and governance platform',
    tag: 'Civic-tech',
    status: { label: 'Public demo', tone: 'demo' },
    oneLiner: 'A grievance, traced from ward to office.',
    summary:
      'A grievance-management prototype: a citizen portal plus role-based dashboards for an executive office, district administration and departments, with SLA tracking, a knowledge graph and in-app calls between officials.',
    year: '2026',
    stack: ['React · Vite · TypeScript', 'Express', 'Supabase (PostgreSQL)', 'Socket.IO · WebRTC', 'Python (WhatsApp bot)'],
    // TODO: describe your exact role on NagarVaani.
    role: 'Team build (Code-Scavengers, IIIT Nagpur).',
    links: [
      { label: 'Live demo', url: 'https://ramansingh092005-arch.github.io/NagarVaani_Web/', note: 'sample data' },
      { label: 'GitHub', url: 'https://github.com/Palakdeep-Singh/NagarVaani_Web' },
    ],
    facts: [
      { k: 'Views', v: 'Citizen · Executive · District · Department' },
      { k: 'Backend', v: 'Express · Supabase · Socket.IO' },
      { k: 'Calls', v: 'WebRTC, peer-to-peer' },
      { k: 'Demo', v: 'Runs on sample data' },
    ],
    cover: 'nagarvaani/nv-overview',
    screenshotNote:
      'Screens from the public demo build, which runs entirely on sample data. Not an official government service.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

// Smaller work from the resume, shown as an index (not full case studies).
export type MinorWork = { name: string; tag: string; year: string; line: string; url?: string };
export const otherWork: MinorWork[] = [
  {
    name: 'CM Dashboard',
    tag: 'India Invents · Govt. of NCT of Delhi',
    year: '2025',
    line: 'Real-time analytics dashboard built for the Chief Minister’s Office, Delhi. All-India Rank 2 at India Invents, Bharat Mandapam.',
  },
  {
    name: 'SatQuery AI',
    tag: 'Smart India Hackathon 2026 · ISRO SIH26167',
    year: '2026',
    line: 'Natural-language querying over satellite remote-sensing data: an LLM + RAG pipeline grounded in vector retrieval over imagery metadata.',
  },
  {
    name: 'AEGIS 2.0',
    tag: 'GSoC 2026 proposal · Eclipse Foundation',
    year: '2026',
    line: 'Motorcycle crash detection and emergency response for the Software Defined Vehicle ecosystem; builds on AdvaBlue (SIH 2025 finalist).',
  },
  {
    name: 'PathFinder',
    tag: 'React · algorithms',
    year: '2025',
    line: 'BFS, DFS, Dijkstra, A* and Bellman-Ford animated on editable grids. Used by students in the DSA club.',
    url: 'https://github.com/ramansingh092005-arch/PathFinder-Graph-Algorithm-Visualiser',
  },
];
