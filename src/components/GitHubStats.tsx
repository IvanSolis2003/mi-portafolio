interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  stargazers_count: number;
  fork: boolean;
}

async function fetchGitHubData() {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/IvanSolis2003", { next: { revalidate: 3600 } }),
      fetch("https://api.github.com/users/IvanSolis2003/repos?per_page=100", { next: { revalidate: 3600 } }),
    ]);

    if (!userRes.ok || !reposRes.ok) return null;

    const user: GitHubUser = await userRes.json();
    const repos: GitHubRepo[] = await reposRes.json();
    const totalStars = repos.filter((r) => !r.fork).reduce((acc, r) => acc + r.stargazers_count, 0);

    return { repos: user.public_repos, followers: user.followers, stars: totalStars };
  } catch {
    return null;
  }
}

export default async function GitHubStats() {
  const data = await fetchGitHubData();

  const stats = [
    { label: "Repositorios", value: data?.repos ?? "—", icon: "📁" },
    { label: "Seguidores", value: data?.followers ?? "—", icon: "👥" },
    { label: "Estrellas", value: data?.stars ?? "—", icon: "⭐" },
  ];

  return (
    <div className="mt-8 space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl border border-slate-200 dark:border-white/15 rounded-2xl p-4 text-center shadow-lg"
          >
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{s.value}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Contribution graph */}
      <div className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl border border-slate-200 dark:border-white/15 rounded-2xl p-6 shadow-lg overflow-hidden">
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mb-4">
          Actividad — últimos 12 meses
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://ghchart.rshah.org/3b82f6/IvanSolis2003"
          alt="GitHub contribution chart de Iván Solís"
          className="w-full dark:invert-0 opacity-90"
        />
        <div className="mt-3 text-right">
          <a
            href="https://github.com/IvanSolis2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-500 hover:text-blue-400 font-medium transition-colors"
          >
            Ver perfil en GitHub →
          </a>
        </div>
      </div>
    </div>
  );
}
