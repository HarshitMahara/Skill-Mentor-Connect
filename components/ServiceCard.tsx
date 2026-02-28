"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  delay?: number;
}

export default function ServiceCard({
  title,
  description,
  Icon,
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{
        y: -8,
        boxShadow: "0 20px 40px -15px rgba(11, 19, 43, 0.15)",
      }}
      className="bg-white p-8 sm:p-10 flex flex-col items-start gap-4 rounded-2xl transition-all duration-500 ease-out"
    >
      <div className="p-4 bg-surface rounded-xl text-accent">
        <Icon size={28} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold font-heading text-primary leading-tight">
        {title}
      </h3>
      <p className="text-primary/70 leading-relaxed text-sm lg:text-base">
        {description}
      </p>
    </motion.div>
  );
}
