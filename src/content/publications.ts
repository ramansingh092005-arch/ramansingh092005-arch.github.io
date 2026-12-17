// Research & publications.
//
// HOW TO ADD A PAPER: copy one object in `publications`, fill in the fields, set `status`,
// and add any links you have (doi, pdf, ieee, code). Fields left undefined are simply not shown.
// Push to `main` and the site rebuilds and redeploys on its own (see README).

export type PublicationStatus = 'published' | 'accepted' | 'under-review' | 'preprint';

export type Publication = {
  id: string;
  title: string;
  authors: string[]; // write your own name exactly as `site.name` to have it highlighted
  venue?: string; // e.g. 'IEEE Access' or 'Proc. IEEE ICXYZ 2026'
  year?: string;
  status: PublicationStatus;
  abstract?: string;
  highlights?: string[]; // short result lines, as reported in the paper
  topics: string[];
  doi?: string; // just the DOI, e.g. '10.1109/ACCESS.2026.1234567'
  links?: { label: string; url: string }[]; // PDF, IEEE Xplore, code, slides
  note?: string;
};

export const publications: Publication[] = [
  {
    id: 'packetllm',
    title: 'PacketLLM: A Confidence-Aware Hybrid BERT and Large Language Model Framework for Cross-Network Intrusion Detection',
    authors: ['Palakdeep', 'Utkarsh Singh', 'Vivek Singh', 'Yash Yadav', 'Ayush Prajapati'],
    status: 'under-review',
    venue: 'IEEE (under review) · IIIT Nagpur',
    year: '2026',
    abstract:
      'Intrusion detectors tend to learn the network they were trained on, not the attack. PacketLLM strips identity out of traffic before the model sees it: IP addresses become internal or external roles, ports become service names, and flow statistics become behaviour signals, so CSV training records and raw PCAP captures share one vocabulary. A security-pretrained SecRoBERTa classifies each window; confident cases take a fast path, while uncertain or anomalous ones go to Llama-3 grounded in MITRE ATT&CK. A three-signal self-supervised detector flags behaviourally novel traffic without attack labels.',
    highlights: [
      'Weighted F1 0.81 and AUC-ROC 0.89 on within-dataset validation',
      '41.3% BOTNET detection when trained on CSV flows and tested on raw PCAP from unseen networks (CTU-13, IoT-23)',
      '18% of traffic escalated to the LLM; the rest is classified without it',
    ],
    topics: ['Network security', 'Identity-free tokenisation', 'Confidence routing', 'Leave-one-dataset-out'],
    note: 'Shortlisted for the final round at NIT Nagpur. Links and DOI will be added on publication.',
  },
];

// Ongoing research directions (resume-backed). Shown beside the publication list.
export const researchThreads = [
  {
    title: 'Quantitative research',
    where: 'WorldQuant BRAIN · 2026 —',
    body: 'Designing and backtesting alpha signals for global equity markets in Python, evaluated in WorldQuant’s simulator under risk and turnover constraints.',
  },
  {
    title: 'LLMs grounded in real data',
    where: 'SatQuery AI · SIH 2026',
    body: 'Retrieval-augmented pipelines that turn natural-language questions into structured analysis over satellite imagery metadata, with source-linked answers.',
  },
  {
    title: 'Learning-based security',
    where: 'PacketLLM · IIIT Nagpur',
    body: 'Detectors that generalise across networks: identity-free packet tokenisation, and confidence-aware routing so a large model is consulted only when the small one is unsure.',
  },
];
