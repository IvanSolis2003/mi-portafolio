"use client";

import { useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";

const calendarTheme = {
  light: ["#e2e8f0", "#bfdbfe", "#60a5fa", "#3b82f6", "#1d4ed8"],
  dark: ["#1e293b", "#1e3a8a", "#2563eb", "#3b82f6", "#60a5fa"],
};

export default function GithubActivity({ username = "IvanSolis2003" }: { username?: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const colorScheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  return (
    <div className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 overflow-x-auto">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Contribuciones del último año
        </h3>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-10 text-xs font-medium text-blue-600 dark:text-blue-400 hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] transition-all"
        >
          Ver perfil →
        </a>
      </div>

      <div className="text-slate-700 dark:text-slate-300 min-h-[140px]">
        <GitHubCalendar
          username={username}
          colorScheme={colorScheme}
          theme={calendarTheme}
          fontSize={12}
          blockSize={11}
          blockMargin={4}
          errorMessage="No se pudo cargar la actividad de GitHub. Revisa el perfil directamente."
        />
      </div>
    </div>
  );
}
