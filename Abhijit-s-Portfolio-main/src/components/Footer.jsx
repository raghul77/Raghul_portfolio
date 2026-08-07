import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#080A12] py-10 border-t border-white/10">
      {/* Animated Top Gradient Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-heading font-bold text-lg text-[#F5F7FA] block">
            RAGHUL T
          </span>
          <span className="font-mono text-xs text-[#9CA3AF]">
            ECE Undergraduate | Java Developer | AI/ML Enthusiast
          </span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/raghul77"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-[#111827] border border-white/10 text-[#9CA3AF] hover:text-[#00D9FF] transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-[#111827] border border-white/10 text-[#9CA3AF] hover:text-[#00D9FF] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:raghul77@gmail.com"
            className="p-2.5 rounded-full bg-[#111827] border border-white/10 text-[#9CA3AF] hover:text-[#FF6B35] transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Copyright */}
        <div className="font-mono text-xs text-[#9CA3AF] text-center sm:text-right">
          &copy; {new Date().getFullYear()} RAGHUL T. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
