import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, ChevronDown, Terminal, Cpu, Sparkles } from 'lucide-react';

const ROLES = [
  'JAVA DEVELOPER',
  'AI/ML ENTHUSIAST',
  'SOFTWARE DEVELOPER',
  'ECE ENGINEERING STUDENT',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Subtle tech background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#111827] via-[#080A12] to-[#080A12] -z-10" />

      {/* Futuristic Code/Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Top Tagline Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111827] border border-[#00D9FF]/30 text-[#00D9FF] font-mono text-xs mb-8 shadow-lg shadow-[#00D9FF]/5"
        >
          <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-ping" />
          <span>ECE UNDERGRADUATE &bull; V.S.B. ENGINEERING COLLEGE, KARUR</span>
        </motion.div>

        {/* Main Name Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-bold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#F5F7FA] mb-4"
        >
          RAGHUL T
        </motion.h1>

        {/* Subtitle / Animated Typing Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="h-12 flex items-center justify-center gap-2 mb-8 font-mono text-xl sm:text-2xl font-bold"
        >
          <span className="text-[#9CA3AF]">&gt;</span>
          <span className="bg-gradient-to-r from-[#FF6B35] via-[#F7C948] to-[#00D9FF] bg-clip-text text-transparent">
            {displayText}
          </span>
          <span className="w-2 h-6 bg-[#00D9FF] animate-pulse inline-block" />
        </motion.div>

        {/* Professional Summary based on Resume */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-2xl mx-auto font-sans text-base sm:text-lg text-[#9CA3AF] leading-relaxed mb-10"
        >
          Electronics and Communication Engineering undergraduate skilled in <strong className="text-[#F5F7FA]">Java</strong>, <strong className="text-[#F5F7FA]">SQL</strong>, <strong className="text-[#F5F7FA]">Machine Learning</strong>, and embedded systems. Driven by strong analytical problem-solving, discipline, and leadership as a state-level sports participant.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-4 mb-12"
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="group px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#F7C948] text-[#080A12] font-heading font-bold text-sm tracking-wider shadow-lg shadow-[#FF6B35]/25 hover:shadow-[#FF6B35]/40 hover:scale-105 transition-all flex items-center gap-2"
          >
            <span>VIEW PROJECTS</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="px-7 py-3.5 rounded-xl bg-[#111827] border border-white/10 hover:border-[#00D9FF]/50 text-[#F5F7FA] hover:text-[#00D9FF] font-heading font-semibold text-sm tracking-wider shadow-md hover:scale-105 transition-all flex items-center gap-2"
          >
            <Mail size={18} />
            <span>CONTACT ME</span>
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex justify-center items-center gap-6"
        >
          <a
            href="https://github.com/raghul77"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#111827] border border-white/10 text-[#9CA3AF] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 hover:scale-110 transition-all shadow-md"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[#111827] border border-white/10 text-[#9CA3AF] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 hover:scale-110 transition-all shadow-md"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:raghul77@gmail.com"
            className="p-3 rounded-full bg-[#111827] border border-white/10 text-[#9CA3AF] hover:text-[#FF6B35] hover:border-[#FF6B35]/40 hover:scale-110 transition-all shadow-md"
            aria-label="Email Direct"
          >
            <Mail size={20} />
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
          onClick={() => scrollToSection('about')}
        >
          <ChevronDown size={28} className="text-[#00D9FF]" />
        </motion.div>
      </div>
    </section>
  );
}
