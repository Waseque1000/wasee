"use client";

import { motion } from "framer-motion";
import { Home, FolderGit2, Briefcase, Wrench, User } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <motion.nav 
      className="floating-nav"
      initial={{ y: -50, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.6 }}
    >
      <Link href="#" className="nav-icon"><Home size={20} /></Link>
      <Link href="#projects" className="nav-icon"><FolderGit2 size={20} /></Link>
      <Link href="#experience" className="nav-icon"><Briefcase size={20} /></Link>
      <Link href="#tools" className="nav-icon"><Wrench size={20} /></Link>
      <Link href="#about" className="nav-icon"><User size={20} /></Link>
      <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)', margin: '0 0.5rem' }}></div>
      <ThemeToggle />
    </motion.nav>
  );
}
