"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps extends React.ComponentPropsWithoutRef<typeof motion.div> {
  hoverEffect?: boolean;
}

export const Card = ({ className, children, hoverEffect = true, ...props }: CardProps) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -8, transition: { duration: 0.3 } } : {}}
      className={cn(
        "bg-white rounded-3xl overflow-hidden border border-soft-cream/50 shadow-luxury hover:shadow-luxury-hover transition-shadow duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
