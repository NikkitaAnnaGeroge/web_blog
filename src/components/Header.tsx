"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "@/app/theme-provider";
import { Sun, Moon, Cpu } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass shadow-lg border-b border-glass-border/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-md shadow-brand-primary/20 transform group-hover:rotate-6 transition-transform duration-300">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-text-title">
                Aura<span className="text-brand-primary">Blog</span>
              </span>
              <span className="block text-[10px] tracking-widest text-text-muted uppercase font-semibold">
                Code &bull; Design &bull; Focus
              </span>
            </div>
          </Link>

          {/* Navigation & Controls */}
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-sm font-medium text-text-muted hover:text-brand-primary transition-colors"
              >
                Home
              </Link>
              <a
                href="#posts"
                className="text-sm font-medium text-text-muted hover:text-brand-primary transition-colors"
              >
                Articles
              </a>
              <a
                href="#newsletter"
                className="text-sm font-medium text-text-muted hover:text-brand-primary transition-colors"
              >
                Newsletter
              </a>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              {/* Keyboard Shortcut Hint */}
              <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50">
                <span className="text-[10px] font-mono text-text-muted uppercase">Press</span>
                <kbd className="px-1 text-[10px] font-mono font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded shadow-xs text-text-title">
                  /
                </kbd>
                <span className="text-[10px] font-mono text-text-muted uppercase">to Search</span>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2.5 rounded-xl border border-glass-border hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all duration-200 text-text-muted hover:text-text-title cursor-pointer"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5 transition-transform duration-300 hover:rotate-12" />
                ) : (
                  <Sun className="w-5 h-5 transition-transform duration-300 hover:rotate-45" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
