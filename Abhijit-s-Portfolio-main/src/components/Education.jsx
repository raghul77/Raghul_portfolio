import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, School } from 'lucide-react';

const EDUCATION_DATA = [
  {
    institution: 'V.S.B. ENGINEERING COLLEGE, KARUR',
    degree: 'B.E. Electronics and Communication Engineering',
    scoreLabel: 'GPA',
    score: '7.6 / 10',
    icon: GraduationCap,
    color: '#00D9FF',
    details:
      'Electronics and Communication Engineering undergraduate skilled in programming, embedded systems, power management, and emerging technologies.',
  },
  {
    institution: 'SHRI GANGA HR. SEC. SCHOOL',
    degree: 'Higher Secondary Certificate (HSC)',
    scoreLabel: 'PERCENTAGE',
    score: '79%',
    icon: School,
    color: '#FF6B35',
    details:
      'Higher secondary education with core specialization in Physics, Chemistry, Mathematics, and Computer Science.',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative bg-[#080A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#00D9FF] tracking-widest uppercase mb-2">
            <GraduationCap size={14} />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F5F7FA]">
            EDUCATION
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D9FF] to-[#F7C948] mt-4 rounded-full" />
        </div>

        {/* Timeline Grid */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          {/* Vertical Connecting Line */}
          <div className="absolute top-4 bottom-4 left-6 sm:left-8 w-0.5 bg-gradient-to-b from-[#00D9FF] via-[#FF6B35] to-transparent hidden sm:block" />

          {EDUCATION_DATA.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="relative pl-0 sm:pl-16 group"
              >
                {/* Timeline Circle Node */}
                <div
                  className="absolute left-4 top-6 w-8 h-8 rounded-full bg-[#111827] border-2 flex items-center justify-center -translate-x-1/2 z-10 hidden sm:flex transition-transform group-hover:scale-125"
                  style={{ borderColor: item.color }}
                >
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                </div>

                {/* Content Card */}
                <div className="rounded-2xl bg-[#111827] border border-white/10 p-6 sm:p-8 shadow-xl hover:border-white/20 transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <IconComp size={20} style={{ color: item.color }} />
                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F5F7FA]">
                          {item.institution}
                        </h3>
                      </div>
                      <h4 className="font-sans font-semibold text-base text-[#9CA3AF] pl-7">
                        {item.degree}
                      </h4>
                    </div>

                    <div className="px-4 py-2 rounded-xl bg-[#080A12] border border-white/10 text-right">
                      <span className="font-mono text-[10px] text-[#9CA3AF] block uppercase">
                        {item.scoreLabel}
                      </span>
                      <span className="font-heading font-bold text-lg" style={{ color: item.color }}>
                        {item.score}
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-sm text-[#9CA3AF] leading-relaxed pt-3 border-t border-white/5">
                    {item.details}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
