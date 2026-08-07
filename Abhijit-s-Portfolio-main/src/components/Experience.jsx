import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Terminal, Code2 } from 'lucide-react';

const RESPONSIBILITIES = [
  'Contributed to Java application development using Object-Oriented Programming (OOP) principles.',
  'Participated in code reviews, troubleshooting, software testing, and application performance improvements.',
  'Gained hands-on experience across the complete Software Development Lifecycle (SDLC).',
  'Utilized Git version control for repository management, branching, and team collaboration.',
  'Applied structured problem-solving techniques to resolve software bugs in a professional environment.',
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FF6B35] tracking-widest uppercase mb-2">
            <Briefcase size={14} />
            <span>WORK EXPERIENCE</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F5F7FA]">
            INTERNSHIP & EXPERIENCE
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#00D9FF] mt-4 rounded-full" />
        </div>

        {/* Experience Card Timeline */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl bg-[#080A12] border border-white/10 p-8 shadow-2xl overflow-hidden hover:border-[#FF6B35]/40 transition-all group"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B35]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FF6B35]/20 transition-all duration-500" />

            {/* Role & Company Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6 pb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#00D9FF] mb-1">
                  <Terminal size={14} />
                  <span>INTERNSHIP ROLE</span>
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#F5F7FA]">
                  JAVA INTERN
                </h3>
                <h4 className="font-heading font-semibold text-lg text-[#FF6B35] mt-0.5">
                  GROWTH AI TECH
                </h4>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111827] border border-white/10 text-xs font-mono text-[#F7C948]">
                <Calendar size={14} />
                <span>JAVA & SOFTWARE DEVELOPMENT</span>
              </div>
            </div>

            {/* Responsibilities List */}
            <div className="space-y-4 mb-8">
              {RESPONSIBILITIES.map((resp, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#FF6B35] shrink-0 mt-0.5" />
                  <span className="font-sans text-sm text-[#9CA3AF] leading-relaxed">
                    {resp}
                  </span>
                </div>
              ))}
            </div>

            {/* Applied Tech Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-white/10">
              <span className="font-mono text-xs text-[#9CA3AF] mr-2">TECH / SKILLS:</span>
              <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#00D9FF]">
                Java
              </span>
              <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#00D9FF]">
                OOP
              </span>
              <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#00D9FF]">
                Software Testing
              </span>
              <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#00D9FF]">
                SDLC
              </span>
              <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#00D9FF]">
                Git & Version Control
              </span>
              <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#00D9FF]">
                Problem Solving
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
