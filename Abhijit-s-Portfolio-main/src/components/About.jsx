import React from 'react';
import { motion } from 'framer-motion';
import { User, Cpu, Code, Trophy, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import photoImg from '../assets/raghul-photo.png';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#080A12]">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#FF6B35]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#00D9FF] tracking-widest uppercase mb-2">
            <User size={14} />
            <span>WHO I AM</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F5F7FA]">
            ABOUT ME
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#00D9FF] mt-4 rounded-full" />
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT COLUMN: Uploaded Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-sm">
              {/* Outer Glowing Animated Border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] via-[#F7C948] to-[#00D9FF] rounded-2xl blur-md opacity-50 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse" />

              {/* Glassmorphism Photo Container */}
              <div className="relative rounded-2xl overflow-hidden bg-[#111827]/90 border border-white/10 p-3 shadow-2xl backdrop-blur-xl group-hover:scale-[1.02] transition-all duration-300">
                <div className="relative overflow-hidden rounded-xl aspect-[3/4] bg-[#080A12]">
                  <img
                    src={photoImg}
                    alt="RAGHUL T - ECE Undergraduate & Software Developer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A12] via-transparent to-transparent opacity-60" />

                  {/* Photo Card Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-[#080A12]/80 backdrop-blur-md border border-white/10 text-center">
                    <span className="font-heading font-bold text-sm text-[#F5F7FA] block">
                      RAGHUL T
                    </span>
                    <span className="font-mono text-[11px] text-[#00D9FF] block">
                      ECE Undergraduate &bull; Java &bull; AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Professional Profile & Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="space-y-4 font-sans text-[#9CA3AF] text-base leading-relaxed">
              <p>
                I am <strong className="text-[#F5F7FA]">RAGHUL T</strong>, an Electronics and Communication Engineering undergraduate at <strong className="text-[#F5F7FA]">V.S.B. Engineering College, Karur</strong> (GPA: 7.6 / 10). I blend core engineering principles with modern software development, artificial intelligence, and machine learning.
              </p>
              <p>
                My technical foundations span <strong className="text-[#00D9FF]">Java Application Development</strong>, <strong className="text-[#00D9FF]">SQL Database Systems</strong>, <strong className="text-[#00D9FF]">Machine Learning Algorithms</strong>, and <strong className="text-[#FF6B35]">Embedded Systems Architecture</strong>. I thrive on translating complex real-world requirements into clean, scalable software solutions.
              </p>
              <p>
                Beyond academics and engineering, my background as a <strong className="text-[#F7C948]">State-Level Handball Player</strong> and <strong className="text-[#F7C948]">400m Athletics State Medalist</strong> has cultivated strong teamwork, discipline, resilience, time management, and proactive leadership under pressure.
              </p>
            </div>

            {/* Keyword Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#111827] border border-white/10 hover:border-[#FF6B35]/40 transition-all">
                <Code className="text-[#FF6B35] mb-2" size={24} />
                <h4 className="font-heading font-semibold text-sm text-[#F5F7FA] mb-1">
                  Software & AI
                </h4>
                <p className="font-mono text-xs text-[#9CA3AF]">
                  Java, Python, SQL, ML Fundamentals
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111827] border border-white/10 hover:border-[#00D9FF]/40 transition-all">
                <Cpu className="text-[#00D9FF] mb-2" size={24} />
                <h4 className="font-heading font-semibold text-sm text-[#F5F7FA] mb-1">
                  Core ECE
                </h4>
                <p className="font-mono text-xs text-[#9CA3AF]">
                  Embedded Systems, Power Architecture
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#111827] border border-white/10 hover:border-[#F7C948]/40 transition-all">
                <Trophy className="text-[#F7C948] mb-2" size={24} />
                <h4 className="font-heading font-semibold text-sm text-[#F5F7FA] mb-1">
                  Sports Mindset
                </h4>
                <p className="font-mono text-xs text-[#9CA3AF]">
                  State Medalist, Team Leadership
                </p>
              </div>
            </div>

            {/* Location & Institution Tags */}
            <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-[#9CA3AF]">
              <div className="flex items-center gap-1.5">
                <MapPin size={14} className="text-[#FF6B35]" />
                <span>Tiruppur, Tamil Nadu</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap size={14} className="text-[#00D9FF]" />
                <span>V.S.B Engineering College, Karur</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
