"use client";

import "./Button.css";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Button({ children, variant = "primary", onClick }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        y: -3,
      }}
      whileTap={{
        scale: 0.96,
      }}
      className={`premium-button ${variant}`}
      onClick={onClick}
    >
      <span className="button-text">{children}</span>

      <ArrowRight size={18} className="button-arrow" />

      <span className="button-shine"></span>
    </motion.button>
  );
}
