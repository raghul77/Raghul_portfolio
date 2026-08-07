import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, Sparkles } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative rounded-2xl bg-[#111827] border border-white/10 p-6 flex flex-col justify-between hover:border-[#00D9FF]/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#00D9FF]/10 overflow-hidden"
    >
      {/* Background Hover Accent */}
      <div className="absolute -right-20 -bottom-20 w-48 h-48 bg-[#00D9FF]/5 rounded-full blur-2xl group-hover:bg-[#00D9FF]/15 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Top Header & Index */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-mono text-xs text-[#FF6B35] font-bold tracking-wider">
            {project.index || `0${index + 1}`}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#080A12] border border-white/10 text-[11px] font-mono text-[#00D9FF]">
            {project.category}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="font-heading font-bold text-xl text-[#F5F7FA] mb-3 group-hover:text-[#00D9FF] transition-colors leading-snug">
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="font-sans text-sm text-[#9CA3AF] leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className="px-2.5 py-1 rounded-md bg-[#080A12] border border-white/5 font-mono text-[11px] text-[#9CA3AF]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Action Buttons */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/10">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2 px-3 rounded-lg bg-[#080A12] border border-white/10 hover:border-[#FF6B35]/50 text-[#F5F7FA] hover:text-[#FF6B35] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all"
          >
            <Github size={14} />
            <span>VIEW CODE</span>
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-[#FF6B35] to-[#F7C948] text-[#080A12] font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-[#FF6B35]/30 hover:scale-105 transition-all"
          >
            <span>LIVE DEMO</span>
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
}
