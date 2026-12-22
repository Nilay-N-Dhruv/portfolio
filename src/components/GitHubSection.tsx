import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw, Star } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type GitHubProfileData,
  type GitHubRepoData,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function GitHubSection() {
  const [profile, setProfile] = useState<GitHubProfileData>(PORTFOLIO_DATA.githubFallback.profile);
  const [repos, setRepos] = useState<GitHubRepoData[]>(PORTFOLIO_DATA.githubFallback.repos);
  const [loading, setLoading] = useState(true);
  const [sourceNote, setSourceNote] = useState<'live' | 'snapshot'>('live');

  const fetchGitHub = useCallback(async () => {
    setLoading(true);
    try {
      const username = PORTFOLIO_DATA.contact.githubUsername;
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`),
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API limit');
      const userData = (await userRes.json()) as GitHubProfileData;
      const repoData = (await reposRes.json()) as GitHubRepoData[];
      setProfile(userData);
      const nonFork = repoData.filter((r) => !r.fork).slice(0, 6);
      setRepos(nonFork.length ? nonFork : PORTFOLIO_DATA.githubFallback.repos);
      setSourceNote('live');
    } catch {
      setProfile(PORTFOLIO_DATA.githubFallback.profile);
      setRepos(PORTFOLIO_DATA.githubFallback.repos);
      setSourceNote('snapshot');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchGitHub();
  }, [fetchGitHub]);

  return (
    <section id="github" className="relative z-10 py-20 sm:py-24 bg-white">
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-[680px]">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase text-[#1A73E8] mb-3">
              <span className="w-6 h-[2px] rounded bg-[#1A73E8]" aria-hidden="true" />
              <span>Open Source</span>
            </div>
            <h2
              className="font-display font-bold tracking-[-0.02em] leading-[1.16] text-[#202124]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)' }}
            >
              LIVE GITHUB ACTIVITY
            </h2>
            <p className="mt-3.5 text-[#5F6368] text-[1.03rem] leading-relaxed">
              Public repositories and updates fetched directly from GitHub for @
              {PORTFOLIO_DATA.contact.githubUsername}.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void fetchGitHub()}
            disabled={loading}
            className="inline-flex items-center gap-2 btn-secondary-nd px-4 py-2 rounded-full font-heading text-xs font-semibold whitespace-nowrap self-start sm:self-end disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Refreshing...' : 'Refresh Feed'}</span>
          </button>
        </div>

        {/* Profile Bar */}
        <div className="glass-card p-5 sm:p-6 mb-6 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <SafeImage
              src={profile.avatar_url}
              alt={`${profile.login} GitHub avatar`}
              fallbackLabel={profile.login}
              className="w-14 h-14 rounded-2xl border border-[#DADCE0] object-cover bg-[#F1F3F4]"
            />
            <div>
              <div className="font-heading font-bold text-lg text-[#202124]">
                {profile.name || profile.login}
              </div>
              <div className="text-sm text-[#5F6368]">
                @{profile.login}
                <span className="mx-2 text-[#80868B]" aria-hidden="true">
                  ·
                </span>
                <span>{sourceNote === 'live' ? 'Live GitHub API' : 'Cached Snapshot'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-sm tabular-nums text-[#202124]">
            <span>
              <strong className="font-semibold">{profile.public_repos}</strong>{' '}
              <span className="text-[#5F6368]">Public Repos</span>
            </span>
            <span className="text-[#DADCE0]" aria-hidden="true">
              |
            </span>
            <span>
              <strong className="font-semibold">{profile.followers}</strong>{' '}
              <span className="text-[#5F6368]">Followers</span>
            </span>
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 btn-primary-nd px-4 py-2 rounded-full font-heading text-xs font-semibold whitespace-nowrap"
            >
              <span>View GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Repositories Grid */}
        {loading && repos.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-36 rounded-2xl skeleton-shimmer" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo) => (
              <article key={repo.id} className="glass-card p-5 flex flex-col gap-2.5">
                <h3 className="font-heading text-[1.04rem] font-bold text-[#202124] break-words">
                  {repo.name}
                </h3>
                <p className="text-sm text-[#5F6368] leading-relaxed flex-1">
                  {repo.description || 'Public repository on GitHub.'}
                </p>
                <div className="flex items-center justify-between gap-2 pt-2 font-mono-tech text-xs text-[#5F6368]">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-[#202124]">{repo.language || 'Code'}</span>
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Star className="w-3 h-3" />
                        {repo.stargazers_count}
                      </span>
                    )}
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 btn-ghost-nd px-3.5 py-1.5 rounded-full font-heading text-xs font-semibold whitespace-nowrap"
                  >
                    <span>Repository</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
