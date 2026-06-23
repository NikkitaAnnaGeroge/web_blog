"use client";

import React, { useState } from "react";
import { Cpu, Send, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer id="newsletter" className="bg-slate-50 dark:bg-slate-950 border-t border-glass-border/40 mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-lg text-text-title">
                Aura<span className="text-brand-primary">Blog</span>
              </span>
            </div>
            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              Curating top-tier developer knowledge, UI/UX insights, and high-performance productivity habits. Build better, design deeper.
            </p>
          </div>

          {/* Useful Links */}
          <div className="grid grid-cols-2 gap-8 lg:justify-items-center">
            <div>
              <h3 className="text-xs font-bold tracking-wider text-text-title uppercase mb-4">Navigation</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-text-muted hover:text-brand-primary transition-colors">Home</a>
                </li>
                <li>
                  <a href="#posts" className="text-text-muted hover:text-brand-primary transition-colors">Articles</a>
                </li>
                <li>
                  <a href="#newsletter" className="text-text-muted hover:text-brand-primary transition-colors">Newsletter</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-wider text-text-title uppercase mb-4">Connect</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-brand-primary transition-colors">GitHub</a>
                </li>
                <li>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-brand-primary transition-colors">Twitter</a>
                </li>
                <li>
                  <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-brand-primary transition-colors">Dribbble</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-wider text-text-title uppercase">Subscribe to our newsletter</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Get notified of the latest posts on frontend architectures, design files, and developer focus tips. Zero spam.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-2.5 rounded-xl border border-glass-border/80 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-foreground transition-all"
              />
              <button
                type="submit"
                disabled={subscribed}
                className={`px-5 py-2.5 rounded-xl flex items-center justify-center font-medium text-sm text-white transition-all cursor-pointer ${
                  subscribed
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-brand-primary hover:bg-brand-primary/95 shadow-md shadow-brand-primary/10"
                }`}
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4 mr-1.5" /> Subscribed
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-1.5" /> Join
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-glass-border/40 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} AuraBlog. All rights reserved.</p>
          <p className="mt-4 md:mt-0">
            Handcrafted with Next.js &amp; Tailwind CSS v4.
          </p>
        </div>
      </div>
    </footer>
  );
}
