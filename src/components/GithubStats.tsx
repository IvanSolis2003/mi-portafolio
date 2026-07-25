"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function GithubStats({ username = "IvanSolis2003" }: { username?: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const ghTheme = mounted && resolvedTheme === "light" ? "default" : "github_dark";
  const common = `hide_border=true&bg_color=00000000&title_color=3b82f6&icon_color=3b82f6&theme=${ghTheme}`;

  if (!mounted) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-[195px] rounded-none rounded-r-xl bg-slate-100 dark:bg-white/5 animate-pulse" />
        <div className="h-[195px] rounded-none rounded-r-xl bg-slate-100 dark:bg-white/5 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&include_all_commits=true&${common}`}
        alt="Estadísticas de GitHub"
        loading="lazy"
        className="w-full rounded-none rounded-r-xl border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-2"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&${common}`}
        alt="Lenguajes más usados"
        loading="lazy"
        className="w-full rounded-none rounded-r-xl border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-2"
      />
    </div>
  );
}
