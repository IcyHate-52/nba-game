"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  highlight?: boolean;
}

export function Card({ children, className = "", onClick, highlight }: CardProps) {
  return (
    <motion.div
      whileHover={onClick ? { y: -2, borderColor: "rgba(230, 57, 70, 0.4)" } : undefined}
      onClick={onClick}
      className={`bg-card rounded-xl border border-white/5 p-4 ${onClick ? "cursor-pointer" : ""} ${highlight ? "border-accent/50 ring-1 ring-accent/20" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
