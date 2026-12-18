"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";

const NAV_LINKS = [
    { label: "Sobre mí", href: "/#sobre-mi" },
    { label: "Proyectos", href: "/proyectos" },
    { label: "Habilidades", href: "/#habilidades" },
    { label: "GitHub", href: "/#github" },
    { label: "Experiencia", href: "/#experiencia" },
    { label: "Contacto", href: "/#contacto" },
];

function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
    if (!mounted) return <div className="w-11 h-11" />;
    return (
        <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-11 h-11 inline-flex items-center justify-center rounded-none text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
            aria-label={theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
        >
            {theme === "dark" ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
            ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
            )}
        </button>
    );
}

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const botonMenu = useRef<HTMLButtonElement>(null);

    return (
        <nav
            aria-label="Navegación principal"
            className="navegacion-portafolio fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/10"
            onKeyDown={(e) => {
                if (e.key === "Escape" && menuOpen) {
                    setMenuOpen(false);
                    botonMenu.current?.focus();
                }
            }}
        >
            <a href="#contenido-principal" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-10 focus:bg-white dark:focus:bg-slate-900 focus:text-slate-900 dark:focus:text-white focus:px-4 focus:py-3">
                Saltar al contenido principal
            </a>
            <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
                <Link href="/" className="inline-flex items-center min-h-10 text-slate-900 dark:text-white font-extrabold text-lg tracking-tight hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    Iván Solís
                </Link>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-1">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="inline-flex items-center min-h-10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-slate-100 dark:hover:bg-white/10"
                        >
                            {link.label}
                        </a>
                    ))}
                    <ThemeToggle />
                </div>

                <div className="lg:hidden flex items-center gap-2">
                    <ThemeToggle />
                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        ref={botonMenu}
                        aria-expanded={menuOpen}
                        aria-controls="menu-movil"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="min-w-11 min-h-11 inline-flex items-center justify-center text-slate-700 dark:text-white p-2 rounded-none hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                            {menuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div id="menu-movil" className="lg:hidden">
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 overflow-hidden"
                        >
                            <div className="px-5 sm:px-8 py-4 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
                                {NAV_LINKS.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="block text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-4 py-3 rounded-lg text-sm font-medium transition-all hover:bg-slate-100 dark:hover:bg-white/10"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
