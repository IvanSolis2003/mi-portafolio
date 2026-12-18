"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface CardAnimatedProps {
  children: ReactNode;
  index?: number;
}

export default function CardAnimated({ children, index = 0 }: CardAnimatedProps) {
  const movimientoReducido = useReducedMotion();

  return (
    <motion.div
      initial={movimientoReducido ? false : { opacity: 0, y: 60, rotateX: 8, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      whileHover={movimientoReducido ? undefined : { y: -6, scale: 1.01 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={movimientoReducido ? { duration: 0 } : {
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformPerspective: 1000 }}
      className="h-full tarjeta-animada"
    >
      {children}
    </motion.div>
  );
}
