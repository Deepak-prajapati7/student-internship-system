"use client";

import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { motion } from "framer-motion";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main className="relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          key={location.key}
          className="min-h-screen pt-20"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}