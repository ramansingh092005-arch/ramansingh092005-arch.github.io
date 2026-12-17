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
    title: 'PacketLLM: A Confidence-Aware Hybrid BERT and LLM Framework for Cross-Network Intrusion Detection',
    authors: ['Utkarsh Singh', 'et al.'], // TODO: full author list in paper order
    status: 'under-review',
    venue: 'IEEE (under review)',
    year: '2026',
    abstract:
      'A two-stage intrusion detector. A fine-tuned SecRoBERTa model classifies network traffic; a confidence-aware router escalates only the ambiguous cases to Llama-3 for a second opinion, keeping the expensive model off the hot path while targeting cross-network generalisation.',
    highlights: ['Weighted F1 0.81', 'AUC-ROC 0.89', '41.3% BOTNET detection, cross-network'],
    topics: ['Network security', 'NLP for packets', 'LLM routing'],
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
    body: 'Confidence-aware routing between a small fine-tuned classifier and a large model, so the large model is only consulted when it changes the answer.',
  },
];
