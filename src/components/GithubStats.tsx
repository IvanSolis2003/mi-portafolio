"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const STATS_BASE =
  process.env.NEXT_PUBLIC_GH_STATS_BASE || "https://github-readme-stats.vercel.app";

export default function GithubStats({ username = "IvanSolis2003" }: { username?: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [statsError, setStatsError] = useState(false);
  const [langsError, setLangsError] = useState(false);

  useEffect(() => setMounted(true), []);

  const ghTheme = mounted && resolvedTheme === "light" ? "default" : "github_dark";
  const common = `hide_border=true&bg_color=00000000&title_color=3b82f6&icon_color=3b82f6&count_private=true&theme=${ghTheme}`;

  const cardClass =
    "w-full rounded-none rounded-r-xl border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-2";

  const Fallback = ({ label }: { label: string }) => (
    <a
      href={`https://github.com/${username}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardClass} flex flex-col items-center justify-center gap-1 min-h-[150px] text-center p-6 hover:border-blue-400/50 transition-colors`}
    >
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      <span className="text-xs text-slate-500 dark:text-slate-400">
        No disponible ahora · ver en GitHub →
      </span>
    </a>
  );

  if (!mounted) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-[150px] rounded-none rounded-r-xl bg-slate-100 dark:bg-white/5 animate-pulse" />
        <div className="h-[150px] rounded-none rounded-r-xl bg-slate-100 dark:bg-white/5 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {statsError ? (
        <Fallback label="Estadísticas de GitHub" />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={`${STATS_BASE}/api?username=${username}&show_icons=true&include_all_commits=true&${common}`}
          alt="Estadísticas de GitHub"
          loading="lazy"
          onError={() => setStatsError(true)}
          className={cardClass}
        />
      )}

      {langsError ? (
        <Fallback label="Lenguajes más usados" />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={`${STATS_BASE}/api/top-langs/?username=${username}&layout=compact&${common}`}
          alt="Lenguajes más usados"
          loading="lazy"
          onError={() => setLangsError(true)}
          className={cardClass}
        />
      )}
    </div>
  );
}
