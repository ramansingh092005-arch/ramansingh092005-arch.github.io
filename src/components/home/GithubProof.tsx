'use client';

import { useEffect, useState } from 'react';
import { FadeIn, RevealText } from '@/components/ui/Reveal';
import { ThemeZone } from '@/components/ui/Interactive';

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
};

const USERNAME = 'ramansingh092005-arch';

function dateLabel(value: string) {
  const date = new Date(value);
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date);
}

export function GithubProof() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [profileResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`, { headers, signal: controller.signal }),
          fetch(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=6&type=owner`, { headers, signal: controller.signal }),
        ]);
        if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub API unavailable');
        const [profile, repositoryList] = await Promise.all([profileResponse.json(), reposResponse.json()]);
        setUser(profile);
        setRepos(repositoryList.filter((repo: GithubRepo) => !repo.name.includes('.github.io')).slice(0, 4));
      } catch (error) {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  return (
    <ThemeZone theme="default" id="github" aria-labelledby="github-title" className="px-gutter relative scroll-mt-[var(--nav-h)] py-[16vh]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-8">
        <div className="col-span-12 md:col-span-3">
          <p className="t-label opacity-55"><span className="bracket">03</span> Open source &amp; activity</p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <RevealText id="github-title" as="h2" className="t-h1 max-w-[14ch]" text="The work is / *in the open.*" />
          <p className="t-lede mt-8 max-w-[48ch] opacity-75">A live window into the repositories, experiments and engineering work behind the products.</p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-4">
        <FadeIn className="col-span-12 rounded-2xl border hairline p-5 md:col-span-4 md:p-7">
          <div className="flex items-center justify-between">
            <span className="t-label opacity-55">GitHub profile</span>
            <span className="t-label text-emerald-400">{loading ? 'SYNCING' : failed ? 'PROFILE LINK' : 'LIVE SNAPSHOT'}</span>
          </div>
          <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer" className="mt-8 block text-2xl tracking-tight hover:underline">{USERNAME}</a>
          <div className="mt-8 grid grid-cols-3 gap-2 border-t hairline pt-5">
            <div><p className="t-label opacity-45">Repos</p><p className="mt-2 text-3xl tabular-nums">{user?.public_repos ?? '—'}</p></div>
            <div><p className="t-label opacity-45">Followers</p><p className="mt-2 text-3xl tabular-nums">{user?.followers ?? '—'}</p></div>
            <div><p className="t-label opacity-45">Following</p><p className="mt-2 text-3xl tabular-nums">{user?.following ?? '—'}</p></div>
          </div>
          <p className="t-label mt-7 opacity-45">Public profile data · GitHub API</p>
        </FadeIn>

        <FadeIn delay={0.08} className="col-span-12 rounded-2xl border hairline p-5 md:col-span-8 md:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="t-label opacity-55">Contribution map</span>
            <span className="t-label opacity-45">GitHub · past year</span>
          </div>
          <div className="mt-8 overflow-hidden">
            <img
              src={`https://ghchart.rshah.org/7c6cff/${USERNAME}`}
              alt={`GitHub contribution graph for ${USERNAME}`}
              loading="lazy"
              className="h-auto w-full opacity-90"
            />
          </div>
          <p className="t-label mt-5 opacity-45">Consistency matters less than meaningful work shipped.</p>
        </FadeIn>
      </div>

      <div className="mt-5 border-t hairline">
        <div className="flex flex-wrap items-center justify-between gap-3 py-5">
          <p className="t-label opacity-55">Recently pushed repositories</p>
          <a href={`https://github.com/${USERNAME}?tab=repositories`} target="_blank" rel="noreferrer" className="t-label link-draw">All repositories ↗</a>
        </div>
        {loading && <p className="t-body py-8 opacity-50">Fetching public repository activity…</p>}
        {failed && <p className="t-body py-8 opacity-60">Live repository data is temporarily unavailable. The GitHub profile remains available above.</p>}
        {!loading && !failed && repos.map((repo, index) => (
          <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="group grid grid-cols-12 gap-3 border-t hairline py-5 transition-colors hover:bg-[color-mix(in_oklab,var(--page-fg)_3%,transparent)]">
            <span className="t-label col-span-1 pt-1 opacity-40">0{index + 1}</span>
            <div className="col-span-11 md:col-span-6">
              <h3 className="text-xl tracking-tight group-hover:underline">{repo.name}</h3>
              <p className="t-body mt-2 max-w-[54ch] text-sm opacity-60">{repo.description || 'No description added yet.'}</p>
            </div>
            <div className="t-label col-span-11 col-start-2 flex flex-wrap items-center gap-x-5 gap-y-2 opacity-50 md:col-span-5 md:col-start-auto md:justify-end">
              {repo.language && <span>{repo.language}</span>}
              <span>★ {repo.stargazers_count}</span>
              <span>⑂ {repo.forks_count}</span>
              <span>Updated {dateLabel(repo.pushed_at)}</span>
            </div>
          </a>
        ))}
      </div>
    </ThemeZone>
  );
}
