"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardAnimatedProps {
  children: ReactNode;
  index?: number;
}

export default function CardAnimated({ children, index = 0 }: CardAnimatedProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 8, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      whileHover={{ y: -6, scale: 1.01 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformPerspective: 1000 }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}
