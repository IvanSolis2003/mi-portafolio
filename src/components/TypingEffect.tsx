"use client";

import { useState, useEffect } from "react";

const TITLES = [
    "Analista Programador",
    "Full Stack Developer",
    "Backend Developer",
];

export default function TypingEffect() {
    const [titleIndex, setTitleIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    const currentTitle = TITLES[titleIndex];

    useEffect(() => {
        const timeout = setTimeout(
            () => {
                if (!deleting) {
                    if (charIndex < currentTitle.length) {
                        setCharIndex((i) => i + 1);
                    } else {
                        setTimeout(() => setDeleting(true), 2000);
                    }
                } else {
                    if (charIndex > 0) {
                        setCharIndex((i) => i - 1);
                    } else {
                        setDeleting(false);
                        setTitleIndex((i) => (i + 1) % TITLES.length);
                    }
                }
            },
            deleting ? 40 : 80
        );
        return () => clearTimeout(timeout);
    }, [charIndex, deleting, currentTitle.length, titleIndex]);

    return (
        <span className="text-blue-400">
            {currentTitle.slice(0, charIndex)}
            <span className="animate-pulse text-blue-300">|</span>
        </span>
    );
}
