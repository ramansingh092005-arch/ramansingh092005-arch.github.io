# Utkarsh Singh: portfolio

Static Next.js site, deployed to GitHub Pages at <https://ramansingh092005-arch.github.io>.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npm start          # serve out/ locally
npm run typecheck && npm run lint
```

Pushing to `main` builds and deploys automatically ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)). No environment variables or secrets are needed.

## Where things live

| What | File |
| --- | --- |
| Name, email, social links, coding ratings | `src/content/site.ts` |
| Projects (summary, role, stack, links, facts) | `src/content/projects.ts` |
| Papers and research threads | `src/content/publications.ts` |
| Experience, recognition, education | `src/content/record.ts` |
| Architecture diagrams (nodes, flows) | `src/content/architecture.ts` |
| Case study pages | `src/components/case/Case*.tsx` |
| Colours, type scale, themes | `src/app/globals.css` |

Search for `TODO` in `src/content/` to find details that still need your input (LinkedIn URL, profile links for the coding ratings, your exact role on team projects, the PacketLLM author list).

## Adding a paper

Open `src/content/publications.ts` and add an entry to `publications`:

```ts
{
  id: 'my-paper',                        // unique, lowercase
  title: 'Full paper title',
  authors: ['A. Author', 'Utkarsh Singh', 'B. Author'],  // paper order; your name is highlighted
  venue: 'Proc. IEEE ICXYZ 2027',
  year: '2027',
  status: 'published',                   // 'published' | 'accepted' | 'under-review' | 'preprint'
  abstract: 'Two or three sentences.',
  highlights: ['Main result, as reported in the paper'],
  topics: ['Network security'],
  doi: '10.1109/XXXX.2027.1234567',      // just the DOI; it becomes a link
  links: [
    { label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/…' },
    { label: 'PDF', url: '/papers/my-paper.pdf' },
  ],
}
```

To host a PDF yourself, put it in `public/papers/` and link it as `/papers/<file>.pdf`. When a paper moves from review to publication, change `status`, set `venue`, and add the `doi`. Commit and push; the site redeploys.

## Images

Source screenshots are in `assets-src/<project>/`. After adding or replacing one, run `npm run images`; this writes WebP files to `public/work/` and updates `src/content/images.json`. Refer to an image by `project/name` (for example `nyayika/ny-home`).

Open Graph cards are `public/og.png` and `public/og-<project>.png` (1200×630).
